import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADMIN_PASSCODE,
  DEFAULT_WEB_AD_SETTINGS,
  addUniqueId,
  buildSandboxedAdSrcDoc,
  computeLikeUpdate,
  createMovieFromInput,
  decodeDataVttUrl,
  extractVastMedia,
  filterMovies,
  findActiveCue,
  formatTime,
  getLocalizedSynopsis,
  getLocalizedTitle,
  hasSubtitleTrack,
  isValidHttpUrl,
  parseDurationToSeconds,
  parseSubtitles,
  shouldShowRewardedAd,
  toggleIdInList,
  validateNewMovie,
  validateWebAdSettings,
  verifyAdminPasscode,
} from './cinemaLogic';
import type { Movie } from '../types';

const sampleMovie: Movie = {
  id: 'm1',
  title: 'The Hollow Ward',
  titleAr: 'الجناح الأجوف',
  synopsis: 'A dark hospital corridor story.',
  synopsisAr: 'قصة ممر مستشفى مظلم.',
  duration: '12:30',
  durationSeconds: 750,
  year: 2026,
  director: 'Kareem Nassar',
  posterUrl: '/poster.jpg',
  trailerUrl: 'https://example.com/trailer.mp4',
  fullMovieUrl: 'https://example.com/movie.mp4',
  subtitleUrl: 'data:text/vtt;charset=utf-8,WEBVTT%0A%0A00%3A00%3A01.000%20--%3E%2000%3A00%3A04.000%0AHello',
  likesCount: 10,
  createdAt: 1,
};

test('verifyAdminPasscode enforces exact navas19002 passcode', () => {
  assert.equal(verifyAdminPasscode(ADMIN_PASSCODE), true);
  assert.equal(verifyAdminPasscode('  navas19002  '), true);
  assert.equal(verifyAdminPasscode('123456'), false);
  assert.equal(verifyAdminPasscode(''), false);
});

test('localized title and synopsis fall back cleanly', () => {
  assert.equal(getLocalizedTitle(sampleMovie, 'en'), 'The Hollow Ward');
  assert.equal(getLocalizedTitle(sampleMovie, 'ar'), 'الجناح الأجوف');
  assert.equal(getLocalizedSynopsis(sampleMovie, 'ar'), 'قصة ممر مستشفى مظلم.');
  const enOnly = { ...sampleMovie, titleAr: undefined, synopsisAr: undefined };
  assert.equal(getLocalizedTitle(enOnly, 'ar'), 'The Hollow Ward');
  assert.equal(getLocalizedSynopsis(enOnly, 'ar'), 'A dark hospital corridor story.');
});

test('favorites toggle and unique unlock id list management', () => {
  assert.deepEqual(toggleIdInList([], 'm1'), ['m1']);
  assert.deepEqual(toggleIdInList(['m1', 'm2'], 'm1'), ['m2']);
  assert.deepEqual(addUniqueId(['m1'], 'm1'), ['m1']);
  assert.deepEqual(addUniqueId(['m1'], 'm2'), ['m1', 'm2']);
});

test('computeLikeUpdate increments, decrements, and never drops below zero', () => {
  const first = computeLikeUpdate([sampleMovie], [], 'm1');
  assert.equal(first.isNowLiked, true);
  assert.equal(first.movies[0].likesCount, 11);
  assert.deepEqual(first.likedIds, ['m1']);

  const second = computeLikeUpdate(first.movies, first.likedIds, 'm1');
  assert.equal(second.isNowLiked, false);
  assert.equal(second.movies[0].likesCount, 10);
  assert.deepEqual(second.likedIds, []);

  const zeroMovie = { ...sampleMovie, likesCount: 0 };
  const clamped = computeLikeUpdate([zeroMovie], ['m1'], 'm1');
  assert.equal(clamped.movies[0].likesCount, 0);
});

test('parseDurationToSeconds and formatTime handle valid and invalid inputs', () => {
  assert.equal(parseDurationToSeconds('12:30'), 750);
  assert.equal(parseDurationToSeconds('00:45'), 45);
  assert.equal(parseDurationToSeconds('bad'), 0);
  assert.equal(parseDurationToSeconds('12:75'), 0);
  assert.equal(formatTime(750), '12:30');
  assert.equal(formatTime(-5), '00:00');
  assert.equal(formatTime(NaN), '00:00');
});

test('validateNewMovie catches missing fields, invalid duration, and bad URLs', () => {
  const bad = validateNewMovie({
    title: '',
    synopsis: '',
    duration: '99:99',
    posterUrl: 'ftp://bad.com/a.jpg',
    trailerUrl: 'not-a-url',
    fullMovieUrl: '',
    subtitleUrl: 'javascript:alert(1)',
  });
  assert.equal(bad.valid, false);
  assert.equal(bad.errors.title, 'required');
  assert.equal(bad.errors.synopsis, 'required');
  assert.equal(bad.errors.duration, 'duration');
  assert.equal(bad.errors.posterUrl, 'url');
  assert.equal(bad.errors.trailerUrl, 'url');
  assert.equal(bad.errors.fullMovieUrl, 'required');
  assert.equal(bad.errors.subtitleUrl, 'url');

  const ok = validateNewMovie({
    title: 'Night Tape',
    synopsis: 'A found footage short.',
    duration: '08:15',
    posterUrl: '/src/assets/images/test.jpg',
    trailerUrl: 'https://example.com/t.mp4',
    fullMovieUrl: 'https://example.com/f.mp4',
    subtitleUrl: '',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});

  const created = createMovieFromInput({
    title: 'Night Tape',
    synopsis: 'A found footage short.',
    duration: '08:15',
    posterUrl: '/src/assets/images/test.jpg',
    trailerUrl: 'https://example.com/t.mp4',
    fullMovieUrl: 'https://example.com/f.mp4',
  });
  assert.equal(created.durationSeconds, 495);
  assert.equal(created.likesCount, 0);
  assert.equal(hasSubtitleTrack(created), false);
});

test('validateWebAdSettings allows empty defaults, valid VAST URL, and rejects unsafe URLs', () => {
  assert.equal(validateWebAdSettings(DEFAULT_WEB_AD_SETTINGS).valid, true);
  assert.equal(isValidHttpUrl('https://ads.example.com/vast.xml'), true);
  assert.equal(isValidHttpUrl('javascript:alert(1)'), false);

  assert.equal(
    validateWebAdSettings({
      adMode: 'vast',
      vastTagUrl: 'https://ads.example.com/vast.xml',
      adScriptCode: '',
      bannerEnabled: true,
      bannerAdCode: '<a href="https://example.com">Ad</a>',
    }).valid,
    true
  );

  const bad = validateWebAdSettings({
    adMode: 'vast',
    vastTagUrl: 'javascript:alert(1)',
    adScriptCode: '',
    bannerEnabled: false,
    bannerAdCode: '',
  });
  assert.equal(bad.valid, false);
  assert.equal(bad.vastUrlError, true);
});

test('shouldShowRewardedAd honors enabled flag and unlocked status', () => {
  assert.equal(shouldShowRewardedAd({ enabled: true }, false), true);
  assert.equal(shouldShowRewardedAd({ enabled: true }, true), false);
  assert.equal(shouldShowRewardedAd({ enabled: false }, false), false);
});

test('extractVastMedia parses CDATA MP4 and ClickThrough safely', () => {
  const xml = `
    <VAST version="3.0">
      <Ad><InLine><Creatives><Creative><Linear>
        <VideoClicks>
          <ClickThrough><![CDATA[https://sponsor.example.com/offer]]></ClickThrough>
        </VideoClicks>
        <MediaFiles>
          <MediaFile type="video/mp4"><![CDATA[https://cdn.example.com/ad.mp4]]></MediaFile>
        </MediaFiles>
      </Linear></Creative></Creatives></InLine></Ad>
    </VAST>
  `;
  const parsed = extractVastMedia(xml);
  assert.equal(parsed.mediaUrl, 'https://cdn.example.com/ad.mp4');
  assert.equal(parsed.clickThroughUrl, 'https://sponsor.example.com/offer');

  const malicious = `
    <VAST><MediaFiles><MediaFile>javascript:alert(1)</MediaFile></MediaFiles>
    <ClickThrough>javascript:alert(2)</ClickThrough></VAST>
  `;
  const blocked = extractVastMedia(malicious);
  assert.equal(blocked.mediaUrl, null);
  assert.equal(blocked.clickThroughUrl, null);

  const doc = buildSandboxedAdSrcDoc('<div>Sponsor</div>');
  assert.ok(doc.includes('<div>Sponsor</div>'));
});

test('filterMovies respects search query and favorites filter', () => {
  const m2: Movie = { ...sampleMovie, id: 'm2', title: 'Ash Forest', titleAr: 'غابة الرماد', director: 'Mina' };
  assert.equal(filterMovies([sampleMovie, m2], '', true, ['m2']).length, 1);
  assert.equal(filterMovies([sampleMovie, m2], 'غابة', false, []).length, 1);
  assert.equal(filterMovies([sampleMovie, m2], 'mina', false, [])[0].id, 'm2');
});

test('subtitle decoder, parser, and active cue matcher work cleanly for VTT and SRT', () => {
  assert.equal(hasSubtitleTrack(sampleMovie), true);
  const decoded = decodeDataVttUrl(sampleMovie.subtitleUrl!);
  assert.ok(decoded && decoded.includes('Hello'));
  const cues = parseSubtitles(decoded!);
  assert.equal(cues.length, 1);
  assert.equal(findActiveCue(cues, 2.5), 'Hello');
  assert.equal(findActiveCue(cues, 5.0), null);

  const srtDataUrl =
    'data:text/plain;charset=utf-8,' +
    encodeURIComponent('1\n00:00:02,000 --> 00:00:05,500\nDo not open the door.');
  const decodedSrt = decodeDataVttUrl(srtDataUrl);
  assert.ok(decodedSrt);
  const srtCues = parseSubtitles(decodedSrt!);
  assert.equal(srtCues.length, 1);
  assert.equal(findActiveCue(srtCues, 3.0), 'Do not open the door.');
});
