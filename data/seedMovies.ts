import type { Movie } from '../types';

const HOLLOW_WARD_VTT =
  'data:text/vtt;charset=utf-8,' +
  encodeURIComponent(`WEBVTT

00:00:00.500 --> 00:00:04.500
Wing C was sealed in 1998. Nobody answers the call bell anymore.

00:00:05.000 --> 00:00:09.500
Every night at 03:17, the red corridor light turns back on.

00:00:10.000 --> 00:00:15.000
If you see a silhouette standing near Room 404, do not turn around.
`);

const MIDNIGHT_FREQUENCY_VTT =
  'data:text/vtt;charset=utf-8,' +
  encodeURIComponent(`WEBVTT

00:00:00.500 --> 00:00:05.000
[Static crackling] ...the broadcast shouldn't be live after midnight.

00:00:05.500 --> 00:00:10.500
Wait. That living room on Channel 0... that's my apartment.

00:00:11.000 --> 00:00:15.500
Don't look behind the curtain.
`);

export const SEED_MOVIES: Movie[] = [
  {
    id: 'hollow-ward',
    title: 'The Hollow Ward',
    titleAr: 'الجناح الأجوف',
    synopsis:
      'A night-shift archivist enters the sealed brutalist wing of St. Jude Infirmary to recover lost audio tapes, only to find the red emergency corridor lighting still flickering for something that refuses to leave.',
    synopsisAr:
      'يدخل موظف أرشيف في نوبة ليلية إلى الجناح المغلق من مستشفى مهجور لاستعادة أشرطة صوتية مفقودة، ليكتشف أن أضواء الطوارئ الحمراء ما زالت تومض لشيء يرفض المغادرة.',
    duration: '14:20',
    durationSeconds: 860,
    year: 2026,
    director: 'Kareem Nassar',
    posterUrl: '/src/assets/images/poster_hollow_ward_1798579376580.jpg',
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    fullMovieUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    subtitleUrl: HOLLOW_WARD_VTT,
    likesCount: 418,
    createdAt: 1766000000000,
  },
  {
    id: 'midnight-frequency',
    title: 'Midnight Frequency',
    titleAr: 'تردد منتصف الليل',
    synopsis:
      'When an analog television begins broadcasting static during a midnight storm, a lone tenant realizes the flickering signal is showing her own apartment from seconds in the future.',
    synopsisAr:
      'عندما يبدأ جهاز تلفزيون قديم ببث تشويش غريب أثناء عاصفة منتصف الليل، تدرك ساكنة الشقة أن الإشارة تعرض غرفة معيشتها قبل حدوثها بثوانٍ معدودة.',
    duration: '11:45',
    durationSeconds: 705,
    year: 2026,
    director: 'Elena Vance',
    posterUrl: '/src/assets/images/poster_midnight_frequency_1798579378271.jpg',
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    fullMovieUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    subtitleUrl: MIDNIGHT_FREQUENCY_VTT,
    likesCount: 309,
    createdAt: 1765900000000,
  },
  {
    id: 'below-the-floorboards',
    title: 'Below the Floorboards',
    titleAr: 'تحت ألواح الخشب',
    synopsis:
      'Inheriting a remote farmhouse after a sudden disappearance, two brothers pry open a nailed cellar trapdoor glowing softly crimson beneath the rotting timber.',
    synopsisAr:
      'بعد اختفاء غامض، يرث شقيقان مزرعة معزولة ويفتحان باب قبو خشبي مسمّر تنبعث من أعماقه إضاءة حمراء خافتة تحت الألواح المتآكلة.',
    duration: '16:10',
    durationSeconds: 970,
    year: 2025,
    director: 'Tariq Haddad',
    posterUrl: '/src/assets/images/poster_below_floorboard_1798579377922.jpg',
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    fullMovieUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    likesCount: 274,
    createdAt: 1765800000000,
  },
  {
    id: 'veil-of-ash',
    title: 'Veil of Ash',
    titleAr: 'حجاب الرماد',
    synopsis:
      'Lost inside a fog-choked pine forest where ash drifts upward from the soil, a photographer discovers a cracked antique mirror that reflects a blood-red moon—and someone else wearing his coat.',
    synopsisAr:
      'يضلّ مصور طريقه في غابة صنوبر كثيفة الضباب يتصاعد فيها الرماد من الأرض، فيعثر على مرآة أثرية متصدعة تعكس قمراً أحمر وشخصاً آخر يرتدي معطفه.',
    duration: '09:50',
    durationSeconds: 590,
    year: 2026,
    director: 'Mina Solberg',
    posterUrl: '/src/assets/images/poster_veil_of_ash_1798579378344.jpg',
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4',
    fullMovieUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    likesCount: 512,
    createdAt: 1765700000000,
  },
  {
    id: 'last-shift',
    title: 'Last Shift at Line 4',
    titleAr: 'النوبة الأخيرة في الخط 4',
    synopsis:
      'The final underground train stopped running at two in the morning. At 3:08, a lone station guard watches headlights emerge silently from the red-lit tunnel mist.',
    synopsisAr:
      'توقف آخر قطار أنفاق عند الثانية فجراً، لكن عند الثالثة وثماني دقائق يراقب حارس المحطة الوحيد أضواء قطار تقترب بصمت من نفق غارق في الضباب الأحمر.',
    duration: '12:30',
    durationSeconds: 750,
    year: 2025,
    director: 'Omar Al-Khatib',
    posterUrl: '/src/assets/images/poster_last_shift_1798579378416.jpg',
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    fullMovieUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    likesCount: 196,
    createdAt: 1765600000000,
  },
  {
    id: 'the-red-corridor',
    title: 'The Red Corridor',
    titleAr: 'الممر الأحمر',
    synopsis:
      'Hired to photograph the interior of a condemned gothic hotel before demolition, a freelancer finds that the hallway carpet grows longer every time a door opens behind her.',
    synopsisAr:
      'تُكلّف مصورة بتوثيق فندق قوطي مهجور قبل هدمه، لتكتشف أن ممر السجاد القرمزي يزداد طولاً في كل مرة يُفتح فيها باب خلف ظهرها.',
    duration: '18:05',
    durationSeconds: 1085,
    year: 2026,
    director: 'Lucas Meyer',
    posterUrl: '/src/assets/images/poster_red_corridor_1798579379449.jpg',
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    fullMovieUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    likesCount: 387,
    createdAt: 1765500000000,
  },
];
