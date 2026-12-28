import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const helper = fileURLToPath(new URL('./sync-release-lockfiles.ps1', import.meta.url));

test('release tags the build commit on a non-default branch and refuses a conflicting tag', {
  skip: process.platform !== 'win32' && 'The release script uses Windows PowerShell',
}, () => {
  const fixture = mkdtempSync(join(tmpdir(), 'tvc-release-tag-test-'));
  const cwd = join(fixture, 'work');
  const run = (command, args, success = true) => {
    const result = spawnSync(command, args, {
      cwd, encoding: 'utf8', env: { ...process.env, GIT_ALLOW_PROTOCOL: 'file' },
    });
    assert.ifError(result.error);
    assert.equal(result.status === 0, success, result.stdout + result.stderr);
    return result.stdout.trim();
  };
  const git = (...args) => run('git', args);
  const release = success => run('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', '../run.ps1'], success);
  try {
    for (const dir of ['scripts', 'src/lib/components/layout', 'src-tauri/target/release/bundle/nsis', '../.tauri']) {
      mkdirSync(join(cwd, dir), { recursive: true });
    }
    const write = (path, value) => writeFileSync(join(cwd, path), value);
    write('scripts/release.ps1', readFileSync(new URL('./release.ps1', import.meta.url)));
    write('scripts/sync-release-lockfiles.ps1', 'param($ProjectRoot)');
    write('package.json', '{"version": "1.0.0"}');
    write('src-tauri/tauri.conf.json', '{"version": "1.0.0"}');
    write('src-tauri/Cargo.toml', '[package]\nversion = "1.0.0"\n');
    write('src/lib/components/layout/Sidebar.svelte', '<p>v1.0.0</p>');
    write('CHANGELOG.md', '## [1.0.1] - Unreleased\n');
    write('.gitignore', 'src-tauri/target/\n');
    write('../.tauri/tvc-pwd.key', 'fixture');
    write('../run.ps1', `
      $env:USERPROFILE = $PSScriptRoot
      $env:TEMP = $PSScriptRoot
      function Read-Host { 'y' }
      function node { $global:LASTEXITCODE = 0 }
      function cargo { $global:LASTEXITCODE = 0 }
      function npm {
        git rev-parse HEAD | Set-Content ../built.txt -Encoding ascii
        Set-Content src-tauri/target/release/bundle/nsis/TVC_1.0.1_x64-setup.exe.sig 'signature'
      }
      function gh {
        if ($args[1] -eq 'view' -and $args[2] -eq '--json') {
          '{"tagName":"v1.0.0","publishedAt":"2026-11-15T11:47:59Z","name":"v1.0.0"}'
        }
        if ($args[1] -eq 'create') { Set-Content ../published.txt ($args -join ' ') -Encoding ascii }
        $global:LASTEXITCODE = 0
      }
      & ./scripts/release.ps1 -Version 1.0.1 -Notes 'Fixture notes'
    `);
    git('init', '--bare', '-b', 'main', '../origin.git');
    git('init', '-b', 'main');
    git('config', 'user.name', 'Fixture');
    git('config', 'user.email', 'fixture@example.com');
    git('config', 'commit.gpgSign', 'false');
    git('remote', 'add', 'origin', '../origin.git');
    git('add', '-A');
    git('commit', '-m', 'Base');
    git('push', 'origin', 'main', 'main:refs/tags/v1.0.1');
    git('switch', '-c', 'feature');
    git('push', '-u', 'origin', 'feature');
    const remoteTag = () => git('--git-dir=../origin.git', 'rev-parse', 'refs/tags/v1.0.1');
    const published = () => readFileSync(join(fixture, 'published.txt'), 'utf8');

    const previousDate = new Date('2026-11-15T11:47:59Z').toLocaleDateString('de-DE', {
      day: '2-digit', month: '2-digit', year: 'numeric',
    });
    assert.ok(release(false).includes(`(published: ${previousDate})`), 'Display the previous release date before tagging');
    assert.equal(remoteTag(), git('rev-parse', 'main'));
    assert.throws(published, { code: 'ENOENT' });
    git('--git-dir=../origin.git', 'tag', '-d', 'v1.0.1');
    release(true);
    const built = readFileSync(join(fixture, 'built.txt'), 'utf8').trim();
    assert.equal(remoteTag(), built);
    assert.equal(built, git('rev-parse', 'feature~1'), 'Exclude the post-release changelog commit');
    assert.match(published(), /--verify-tag\b/);
    assert.ok(published().includes(`--target ${built}`));
  } finally {
    assert.ok(resolve(fixture).startsWith(resolve(tmpdir()) + sep));
    rmSync(fixture, { recursive: true, force: true });
  }
});

test('release lock files recover an interrupted version bump and stay synchronized', {
  skip: process.platform !== 'win32' && 'The release script uses Windows PowerShell',
}, () => {
  const fixture = mkdtempSync(join(tmpdir(), 'tvc-release-lock-test-'));
  const run = (command, args) => {
    const result = spawnSync(command, args, { cwd: fixture, encoding: 'utf8' });
    assert.ifError(result.error);
    assert.equal(result.status, 0, result.stdout + result.stderr);
    return result.stdout;
  };
  const read = path => readFileSync(join(fixture, path), 'utf8');
  const write = (path, value) => writeFileSync(join(fixture, path), value);
  const sync = () => run('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', helper, '-ProjectRoot', fixture]);
  try {
    mkdirSync(join(fixture, 'src-tauri', 'src'), { recursive: true });
    mkdirSync(join(fixture, 'dependency', 'src'), { recursive: true });
    write('src-tauri/src/lib.rs', '');
    write('dependency/src/lib.rs', '');
    write('dependency/Cargo.toml', '[package]\nname = "fixture-dependency"\nversion = "1.2.3"\nedition = "2021"\n');
    const manifest = version => `[package]\nname = "release-lockfile-fixture"\nversion = "${version}"\nedition = "2021"\n[dependencies]\nfixture-dependency = { path = "../dependency" }\n`;
    write('src-tauri/Cargo.toml', manifest('0.14.5'));
    run('cargo', ['generate-lockfile', '--offline', '--manifest-path', 'src-tauri/Cargo.toml']);
    const originalCargoLock = read('src-tauri/Cargo.lock');
    const packageJson = { name: 'release-lockfile-fixture', version: '0.14.6', private: true,
      scripts: { version: 'node -e "process.exit(42)"' } };
    const packageLock = { name: packageJson.name, version: '0.14.5', lockfileVersion: 3,
      requires: true, packages: { '': { name: packageJson.name, version: '0.14.5' } } };
    write('package-lock.json', JSON.stringify(packageLock, null, 2) + '\n');

    // Recover a previous bump, then exercise the next release's bump through the same helper.
    for (const version of ['0.14.6', '0.14.7']) {
      packageJson.version = version;
      write('package.json', JSON.stringify(packageJson, null, 2) + '\n');
      write('src-tauri/Cargo.toml', manifest(version));
      sync();
      const expectedCargoLock = originalCargoLock.replace(
        'name = "release-lockfile-fixture"\nversion = "0.14.5"',
        `name = "release-lockfile-fixture"\nversion = "${version}"`,
      );
      assert.equal(read('src-tauri/Cargo.lock'), expectedCargoLock, 'Only the workspace package version should change');
      assert.deepEqual(JSON.parse(read('package.json')), packageJson, 'No lifecycle scripts or manifest changes');
      assert.deepEqual(JSON.parse(read('package-lock.json')), {
        ...packageLock, version, packages: { '': { name: packageJson.name, version } },
      });
      run('cargo', ['metadata', '--locked', '--offline', '--format-version', '1', '--manifest-path', 'src-tauri/Cargo.toml']);
    }
    const locks = [read('src-tauri/Cargo.lock'), read('package-lock.json')];
    sync();
    assert.deepEqual([read('src-tauri/Cargo.lock'), read('package-lock.json')], locks, 'Retrying should be idempotent');
    assert.equal(read('src-tauri/Cargo.toml'), manifest('0.14.7'));
  } finally {
    assert.ok(resolve(fixture).startsWith(resolve(tmpdir()) + sep));
    rmSync(fixture, { recursive: true, force: true });
  }
});
