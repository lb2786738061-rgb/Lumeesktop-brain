import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source = readFileSync(new URL('../../platform/windows/dock/dock_sources.cpp', import.meta.url), 'utf8');

test('Dock running area resolves hosted UWP apps beyond Windows Settings', () => {
  assert.match(source, /std::wstring HostedApplication\(HWND frame, DWORD hostPid\)/);
  assert.match(source, /WindowsSettingsAppId/);
  assert.match(source, /Windows\.UI\.Core\.CoreWindow/);
  assert.match(source, /SameFileName\(image, L"RuntimeBroker\.exe"\)/);
  assert.match(source, /byAppId\[appId\] = search\.best/);
  assert.match(source, /const auto image = hosted \? HostedApplication\(window, pid\) : process;/);
  assert.doesNotMatch(source, /HostedSettings/);
});

test('Dock running area keeps title-less, UNC and extended-path programs', () => {
  const taskbarWindow = source.slice(source.indexOf('bool TaskbarWindow'), source.indexOf('using Microsoft::WRL::ComPtr;'));
  assert.doesNotMatch(taskbarWindow, /GetWindowTextLengthW\(window\)/);
  assert.match(taskbarWindow, /WS_EX_TOOLWINDOW/);
  assert.match(taskbarWindow, /WS_EX_NOACTIVATE/);
  assert.match(taskbarWindow, /DWMWA_CLOAKED/);
  assert.match(source, /NormalizeRunningPath\(OrganizerUtf8\(image\)\)/);
  assert.ok(source.includes('UNC'));
  assert.match(source, /segments\.size\(\) < 3/);
  assert.match(source, /GetProcessImageFileNameW/);
});
