/* ═════════════════════════════════════════════════════════════════════
   محرك تطبيق مداومة جسور — الخلية والمحراب الأندلسي
   ملف المداوم المرن، الأذكار التفاعلية بالنقرات، البومودورو، والتكافل
   ═════════════════════════════════════════════════════════════════════ */

// ── 1. محرك المؤثرات الصوتية الأندلسية (Web Audio API Synthesizer) ──
class AndalusAudioEngine {
  constructor() {
    this.ctx = null;
    this._clickTransientBuffer = null;
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  _getClickTransientBuffer() {
    if (!this.ctx) return null;
    if (this._clickTransientBuffer && this._clickTransientBuffer.sampleRate === this.ctx.sampleRate) {
      return this._clickTransientBuffer;
    }
    const dur = 0.012;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    this._clickTransientBuffer = buf;
    return buf;
  }

  playCeramicClick() {
    try {
      this.initContext();
      const now = this.ctx.currentTime;

      // 1) نبضة لمس ميكانيكية فائقة القصر والنعومة
      const buf = this._getClickTransientBuffer();
      if (buf) {
        const noiseSrc = this.ctx.createBufferSource();
        noiseSrc.buffer = buf;

        const bandFilter = this.ctx.createBiquadFilter();
        bandFilter.type = 'bandpass';
        bandFilter.frequency.setValueAtTime(2250, now);
        bandFilter.Q.setValueAtTime(2.4, now);

        const noiseGain = this.ctx.createGain();
        noiseGain.gain.setValueAtTime(0.0001, now);
        noiseGain.gain.linearRampToValueAtTime(0.075, now + 0.001);
        noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);

        noiseSrc.connect(bandFilter);
        bandFilter.connect(noiseGain);
        noiseGain.connect(this.ctx.destination);
        noiseSrc.start(now);
        noiseSrc.stop(now + 0.014);
      }

      // 2) جسم نقر دافئ ناعم بموجة جيبية نقية
      const osc = this.ctx.createOscillator();
      const lowFilter = this.ctx.createBiquadFilter();
      const bodyGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.02);

      lowFilter.type = 'lowpass';
      lowFilter.frequency.setValueAtTime(1350, now);

      bodyGain.gain.setValueAtTime(0.0001, now);
      bodyGain.gain.linearRampToValueAtTime(0.11, now + 0.0015);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);

      osc.connect(lowFilter);
      lowFilter.connect(bodyGain);
      bodyGain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.028);
    } catch (e) {}
  }

  playWarningAlert() {
    try {
      this.initContext();
      const now = this.ctx.currentTime;
      const notes = [587.33, 739.99];
      notes.forEach((freq, idx) => {
        const start = now + idx * 0.11;
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1800, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.12, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(start);
        osc.stop(start + 0.24);
      });
    } catch (e) {}
  }

  playWaterDrop() {
    try {
      this.initContext();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(450, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.09);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    } catch (e) {}
  }

  playSuccessChime() {
    try {
      this.initContext();
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.25, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.4);
      });
    } catch (e) {}
  }
}

const audio = new AndalusAudioEngine();

// ── 2. أذكار الصباح والمساء الصحيحة مع عدد التكرار الدقيق ──
const AuthenticAdhkar = {
  morning: [
    {
      title: 'آية الكرسي',
      text: '﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'من قالها حين يصبح أُجير من الجن حتى يمسي.'
    },
    {
      title: 'الإخلاص والمعوذتان',
      text: 'سورة الإخلاص، وسورة الفلق، وسورة الناس (قراءة السور الثلاث كاملة).',
      countLabel: '3 مرات',
      targetCount: 3,
      virtue: 'تكفيك من كل شيء.'
    },
    {
      title: 'سيد الاستغفار',
      text: '«اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ».',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'من قالها موقناً بها حين يصبح فمات من يومه دخل الجنة.'
    },
    {
      title: 'استفتاح الصباح والحمد لله',
      text: '«أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ».',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'دعاء جامع ببركة اليوم وحفظه.'
    },
    {
      title: 'إقرار التوحيد والشهادة',
      text: '«اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلاَئِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لاَ إِلَهَ إِلاَّ أَنْتَ وَحْدَكَ لاَ شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ».',
      countLabel: '4 مرات',
      targetCount: 4,
      virtue: 'من قالها حين يصبح أعتقه الله من النار.'
    },
    {
      title: 'شكر نعمة اليوم',
      text: '«اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لاَ شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ».',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'من قالها حين يصبح فقد أدى شكر يومه.'
    },
    {
      title: 'العافية في الدين والدنيا والأهل',
      text: '«اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي».',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'لم يكن النبي ﷺ يدعهن حين يصبح وحين يمسي.'
    },
    {
      title: 'العافية في السمع والبصر',
      text: '«اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لاَ إِلَهَ إِلاَّ أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لاَ إِلَهَ إِلاَّ أَنْتَ».',
      countLabel: '3 مرات',
      targetCount: 3,
      virtue: 'حفظ الحواس والبدن من المكاره.'
    },
    {
      title: 'الحفظ التام باسم الله',
      text: '«بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ».',
      countLabel: '3 مرات',
      targetCount: 3,
      virtue: 'لم يضره شيء حتى يمسي.'
    },
    {
      title: 'الرضا بالله والإسلام والرسول',
      text: '«رَضِيتُ بِاللَّهِ رَبّاً، وَبِالإِسْلاَمِ دِيناً، وَبِمُحَمَّدٍ ﷺ نَبِيّاً».',
      countLabel: '3 مرات',
      targetCount: 3,
      virtue: 'كان حقاً على الله أن يرضيه يوم القيامة.'
    },
    {
      title: 'الاستغاثة بالله وإصلاح الشأن',
      text: '«يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ».',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'تفويض الأمر كله للحي القيوم.'
    },
    {
      title: 'الفطرة وكلمة الإخلاص',
      text: '«أَصْبَحْنَا عَلَى فِطْرَةِ الإِسْلاَمِ، وَعَلَى كَلِمَةِ الإِخْلاَصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشْرِكِينَ».',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'تجديد عهد التوحيد والاستقامة.'
    },
    {
      title: 'التسبيح العظيم المضاعف',
      text: '«سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ».',
      countLabel: '3 مرات',
      targetCount: 3,
      virtue: 'تزن ساعات طويلة من الذكر والعبادة.'
    },
    {
      title: 'كفاية الهموم',
      text: '«حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ».',
      countLabel: '7 مرات',
      targetCount: 7,
      virtue: 'كفاه الله ما أهمه من أمر الدنيا والآخرة.'
    },
    {
      title: 'التسبيح والتهليل والتوبة',
      text: '«سُبْحَانَ اللَّهِ وَبِحَمْدِهِ» (100 مرة) • «لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ» (100 مرة أو 10 مرات) • «أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ» (100 مرة).',
      countLabel: '100 مرة',
      targetCount: 100,
      virtue: 'حطت خطاياه وإن كانت مثل زبد البحر.'
    },
    {
      title: 'الصلاة على النبي ﷺ',
      text: '«اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ».',
      countLabel: '10 مرات',
      targetCount: 10,
      virtue: 'أدركته شفاعة النبي ﷺ يوم القيامة.'
    }
  ],
  evening: [
    {
      title: 'آية الكرسي',
      text: '﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'من قالها حين يمسي أُجير من الجن حتى يصبح.'
    },
    {
      title: 'الإخلاص والمعوذتان',
      text: 'سورة الإخلاص، وسورة الفلق، وسورة الناس (قراءة السور الثلاث كاملة).',
      countLabel: '3 مرات',
      targetCount: 3,
      virtue: 'تكفيك من كل شيء.'
    },
    {
      title: 'سيد الاستغفار',
      text: '«اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ».',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'من قالها موقناً بها حين يمسي فمات من ليلته دخل الجنة.'
    },
    {
      title: 'استفتاح المساء والحمد لله',
      text: '«أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ».',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'دعاء جامع ببركة الليلة وحفظها.'
    },
    {
      title: 'العياذ بكلمات الله التامات',
      text: '«أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ».',
      countLabel: '3 مرات',
      targetCount: 3,
      virtue: 'لم تضره حمة (سم أو لدغة) في تلك الليلة.'
    },
    {
      title: 'إقرار التوحيد والشهادة',
      text: '«اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلاَئِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لاَ إِلَهَ إِلاَّ أَنْتَ وَحْدَكَ لاَ شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ».',
      countLabel: '4 مرات',
      targetCount: 4,
      virtue: 'من قالها حين يمسي أعتقه الله من النار.'
    },
    {
      title: 'شكر نعمة المساء',
      text: '«اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لاَ شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ».',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'من قالها حين يمسي فقد أدى شكر ليلته.'
    },
    {
      title: 'العافية في الدين والدنيا والأهل',
      text: '«اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي».',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'حفظ شامل وستر من كل الجهات.'
    },
    {
      title: 'الحفظ التام باسم الله',
      text: '«بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ».',
      countLabel: '3 مرات',
      targetCount: 3,
      virtue: 'لم يضره شيء حتى يصبح.'
    },
    {
      title: 'الرضا بالله والإسلام والرسول',
      text: '«رَضِيتُ بِاللَّهِ رَبّاً، وَبِالإِسْلاَمِ دِيناً، وَبِمُحَمَّدٍ ﷺ نَبِيّاً».',
      countLabel: '3 مرات',
      targetCount: 3,
      virtue: 'كان حقاً على الله أن يرضيه يوم القيامة.'
    },
    {
      title: 'الاستغاثة بالله وإصلاح الشأن',
      text: '«يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ».',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'دعاء النبي ﷺ لابنته فاطمة رضي الله عنها.'
    },
    {
      title: 'الفطرة وكلمة الإخلاص',
      text: '«أَمْسَيْنَا عَلَى فِطْرَةِ الإِسْلاَمِ، وَعَلَى كَلِمَةِ الإِخْلاَصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشْرِكِينَ».',
      countLabel: 'مرة واحدة',
      targetCount: 1,
      virtue: 'الثبات على ملة الإسلام الخالصة.'
    },
    {
      title: 'كفاية الهموم',
      text: '«حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ».',
      countLabel: '7 مرات',
      targetCount: 7,
      virtue: 'كفاه الله ما أهمه من أمر الدنيا والآخرة.'
    },
    {
      title: 'التسبيح والتهليل والتوبة',
      text: '«سُبْحَانَ اللَّهِ وَبِحَمْدِهِ» (100 مرة) • «لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ» (100 مرة أو 10 مرات) • «أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ» (100 مرة).',
      countLabel: '100 مرة',
      targetCount: 100,
      virtue: 'أعظم الأعمال أجراً يوم القيامة.'
    },
    {
      title: 'الصلاة على النبي ﷺ',
      text: '«اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ».',
      countLabel: '10 مرات',
      targetCount: 10,
      virtue: 'أدركته شفاعة النبي ﷺ يوم القيامة.'
    }
  ]
};

// ── 3. إدارة حالة التطبيق وملف المداوم الشخصي ──
const DutyState = {
  activeScreen: 'screen-cockpit',
  dutyActive: false,
  dutyStartTime: null,
  dutyTimerInterval: null,
  dutyElapsedSeconds: 0,
  
  // الملف الشخصي المبسط للمداوم
  userProfile: {
    fullName: ''
  },

  // تقدم الأذكار التفاعلية بالنقر
  dhikrCounts: {},

  // البومودورو
  pomodoroMinutes: 25,
  pomodoroSeconds: 0,
  pomodoroRunning: false,
  pomodoroInterval: null,
  currentBook: '',

  // المسبحة العامة
  tasbihCount: 0,

  // قائمة التكافل (متزامنة سحابياً عبر Firestore)
  takafulRequests: [],

  // كبسولات المداومة (تتزامن سحابياً عبر Firestore)
  capsules: [],

  // سجل الملاحظات والمواقف السريعة
  quickNotes: []
};

// ── 3. إدارة تثبيت التطبيق المستقل (PWA Installation) ──
let deferredPwaPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPwaPrompt = e;
  const banner = document.getElementById('pwaInstallBanner');
  if (banner) banner.style.display = 'flex';
});

window.addEventListener('appinstalled', () => {
  deferredPwaPrompt = null;
  const banner = document.getElementById('pwaInstallBanner');
  if (banner) banner.style.display = 'none';
  showToast('🎉 مبروك! تم تثبيت تطبيق مداومة جسور بنجاح');
});

function triggerPwaInstall() {
  if (deferredPwaPrompt) {
    deferredPwaPrompt.prompt();
    deferredPwaPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        showToast('🎉 تم قبول التثبيت بنجاح!');
      }
      deferredPwaPrompt = null;
      const banner = document.getElementById('pwaInstallBanner');
      if (banner) banner.style.display = 'none';
    });
  } else {
    openModal();
    const title = document.getElementById('modalShiftTitle');
    const body = document.getElementById('modalShiftBody');
    if (title) title.textContent = '📲 طريقة تثبيت التطبيق على هاتفك';
    if (body) {
      body.innerHTML = `
        <div style="text-align: right; font-size: 0.88rem; color: var(--ink-primary); line-height: 1.6;">
          <p style="margin-bottom: 10px; color: var(--lapis-deep); font-weight: bold;">
            لتثبيت التطبيق على شاشة هاتفك الرئيسية:
          </p>
          <div style="background: var(--surface-soft); border: 1px solid rgba(15, 123, 150, 0.3); padding: 10px 12px; border-radius: 10px; margin-bottom: 8px;">
            <strong style="color: var(--lapis-deep);">🤖 لهواتف أندرويد (Chrome):</strong><br>
            1. اضغط على زر القائمة (النقاط الثلاث <strong>⋮</strong>) في أعلى يمين المتصفح.<br>
            2. اختر <strong style="color: var(--gold-deep);">«تثبيت التطبيق» (Install app)</strong> أو <strong style="color: var(--gold-deep);">«إضافة إلى الشاشة الرئيسية»</strong>.<br>
            3. <em>ملاحظة لهواتف شاومي/ريدمي/أوبو:</em> تأكد من أن إذن "اختصارات الشاشة الرئيسية" مفعّل لمتصفح Chrome في إعدادات التطبيقات بالهاتف.
          </div>
          <div style="background: var(--surface-soft); border: 1px solid rgba(19, 122, 91, 0.3); padding: 10px 12px; border-radius: 10px; margin-bottom: 12px;">
            <strong style="color: var(--emerald-deep);">🍏 لهواتف آيفون (Safari):</strong><br>
            1. اضغط على زر المشاركة <strong>⎋</strong> أسفل الشاشة.<br>
            2. اختر <strong style="color: var(--gold-deep);">«إضافة إلى الصفحة الرئيسية» (Sur l'écran d'accueil)</strong>.
          </div>
          <button onclick="closeModal()" class="focus-btn focus-btn-primary" style="width: 100%;">
            حسناً، فهمت ذلك 👍
          </button>
        </div>
      `;
    }
  }
}

// ── 4. تهيئة التطبيق عند اكتمال التحميل ──
document.addEventListener('DOMContentLoaded', () => {
  loadCapsules();
  loadDutyScheduleCache();
  loadDutyConfirmations();
  loadTakafulRequests();
  loadDailyTasksLocal();
  loadMajalisLocal();
  loadEducationItemsLocal();
  loadQuickNotes();
  loadUserProfile();
  setupNavigation();
  setupClickGlowAndSounds();
  renderFullAdhkar();
  renderDutyHomeHub();
  renderDailyTasks();
  renderMajalisHub();
  renderEducationHub();
  renderTakafulList();
  renderCapsules();
  initDutyScheduleSync();
  initDutyConfirmationsSync();
  initDailyTasksCloudSync();
  initMajalisCloudSync();
  initEducationCloudSync();
  initCapsulesCloudSync();
  initTakafulCloudSync();
  renderQuickNotes();
  initProtocolChecklists();
  initDailyAdabNotifications();

  setTimeout(() => {
    evaluateShiftEndingReminder();
    checkAndTriggerDailyAdabNotification();
  }, 1800);

  setInterval(() => {
    if (!dutyScheduleEditMode) {
      renderDutyHomeHub();
    }
    evaluateShiftEndingReminder();
    checkAndTriggerDailyAdabNotification();
  }, 60000);

  setInterval(() => {
    updateMajalisCountdownTick();
  }, 1000);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      evaluateShiftEndingReminder();
      checkAndTriggerDailyAdabNotification();
    }
  });

  if ('serviceWorker' in navigator) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let swRefreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !swRefreshing) {
        swRefreshing = true;
        window.location.reload();
      }
    });
    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event && event.data && event.data.type === 'OPEN_DUTY_TASKS_REMINDER') {
        switchScreen('screen-cockpit');
        setTimeout(() => {
          const card = document.getElementById('dutyTasksHubCard');
          if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    });
    navigator.serviceWorker.register('./sw.js?v=42').then((reg) => {
      if (reg && reg.update) reg.update().catch(() => {});
    }).catch(() => {});
  }
});

function scrollToHomeSection(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;
  audio.playCeramicClick();
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function setupNavigation() {
  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetScreen = btn.getAttribute('data-screen');
      switchScreen(targetScreen);
    });
  });
}

function switchScreen(screenId) {
  audio.playCeramicClick();
  const normalizedScreen = screenId === 'screen-takaful' ? 'screen-cockpit' : screenId;
  DutyState.activeScreen = normalizedScreen;

  document.querySelectorAll('.view-screen').forEach(scr => {
    scr.classList.remove('active');
  });
  const activeScr = document.getElementById(normalizedScreen);
  if (activeScr) {
    activeScr.classList.add('active');
  }

  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    if (btn.getAttribute('data-screen') === normalizedScreen) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  if (normalizedScreen === 'screen-library') {
    const booksPane = document.getElementById('lib-panel-books');
    if (booksPane) booksPane.classList.add('active');
    if (typeof initJosourLibrary === 'function') {
      initJosourLibrary();
    }
  } else if (normalizedScreen === 'screen-adhkar') {
    const activeIbadah = document.querySelector('.ibadah-subpanel.active');
    if ((!activeIbadah || activeIbadah.id === 'ibadah-panel-mushaf') && typeof initMushafWarsh === 'function') {
      initMushafWarsh();
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchIbadahTab(tabId) {
  audio.playCeramicClick();
  document.querySelectorAll('.ibadah-mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-ibadahtab') === tabId);
  });
  document.querySelectorAll('.ibadah-subpanel').forEach((pane) => {
    pane.classList.toggle('active', pane.id === tabId);
  });
  if (tabId === 'ibadah-panel-mushaf' && typeof initMushafWarsh === 'function') {
    initMushafWarsh();
  }
}

function setupClickGlowAndSounds() {
  document.addEventListener('click', (e) => {
    const clickable = e.target.closest('.tap-glow, button, .sound-pill, .quick-portal-link');
    if (clickable) {
      audio.playCeramicClick();
      clickable.classList.add('glow-active');
      setTimeout(() => {
        clickable.classList.remove('glow-active');
      }, 250);
    }
  });
}

// ── 5. الملف الشخصي للمداوم وحفظ الاسم الكريم ──
function loadUserProfile() {
  const saved = localStorage.getItem('joussour_duty_user_profile_v2');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed.fullName === 'string') {
        DutyState.userProfile.fullName = parsed.fullName;
      }
    } catch (e) {}
  }

  const nameInput = document.getElementById('profileFullNameInput');
  if (nameInput && DutyState.userProfile.fullName) {
    nameInput.value = DutyState.userProfile.fullName;
  }

  updateProfileBadgeUI();
}

function saveUserProfile() {
  const nameInput = document.getElementById('profileFullNameInput');
  const fullName = nameInput ? nameInput.value.trim() : '';
  if (!fullName) {
    showToast('⚠️ يرجى كتابة اسمك الكريم لتثبيت ملفك');
    return;
  }

  DutyState.userProfile = { fullName: fullName };
  localStorage.setItem('joussour_duty_user_profile_v2', JSON.stringify(DutyState.userProfile));

  updateProfileBadgeUI();
  if (typeof renderDutyHomeHub === 'function') renderDutyHomeHub();
  audio.playSuccessChime();
  showToast(`✨ مرحباً بك يا ${fullName}! تم حفظ اسمك بنجاح.`);
  switchScreen('screen-cockpit');
}

function updateProfileBadgeUI() {
  const badgeNameEl = document.getElementById('topProfileNameDisplay');
  const badgeShiftEl = document.getElementById('topProfileShiftDisplay');

  const name = DutyState.userProfile.fullName || 'أخي المداوم، أختي المداومة';
  if (badgeNameEl) badgeNameEl.textContent = name;
  if (badgeShiftEl) badgeShiftEl.textContent = 'مقر نادي جسور • كلية العلوم الإسلامية 🕌';
}

// ── 7. قمرة المداومة الحية والمؤقت ──
function toggleDutyState() {
  const btn = document.getElementById('startDutyToggleBtn');
  const btnText = document.getElementById('startDutyBtnText');
  const statusVal = document.getElementById('dutyStatusVal');

  if (!DutyState.dutyActive) {
    DutyState.dutyActive = true;
    DutyState.dutyStartTime = new Date();
    btn.classList.add('duty-running');
    btnText.textContent = 'المداومة جارية • إنهاء المناوبة';
    if (statusVal) {
      statusVal.textContent = 'قيد المداومة 🟢';
      statusVal.style.color = 'var(--foliage-mint)';
    }

    DutyState.dutyTimerInterval = setInterval(updateDutyTimer, 1000);
    audio.playSuccessChime();
    showToast('🟢 بدأت المداومة على بركة الله، نسأل الله لك التوفيق والأجر');
  } else {
    DutyState.dutyActive = false;
    clearInterval(DutyState.dutyTimerInterval);
    btn.classList.remove('duty-running');
    btnText.textContent = 'ابدأ المداومة ✨';
    if (statusVal) {
      statusVal.textContent = 'غير نشطة ⚪';
      statusVal.style.color = 'var(--sun-gold-bright)';
    }
    audio.playCeramicClick();
    openReportReminderModal();
  }
}

function updateDutyTimer() {
  DutyState.dutyElapsedSeconds++;
  const hours = Math.floor(DutyState.dutyElapsedSeconds / 3600);
  const minutes = Math.floor((DutyState.dutyElapsedSeconds % 3600) / 60);
  const seconds = DutyState.dutyElapsedSeconds % 60;
  const timeStr = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  const timerEl = document.getElementById('dutyLiveTimeEl');
  if (timerEl) timerEl.textContent = timeStr;
}

function pad(num) {
  return num < 10 ? '0' + num : num;
}

// ── 8. مؤقت بومودورو الأندلسي وإشعار الخلوة المعرفية ──
function togglePomodoro() {
  const toggleBtn = document.getElementById('pomodoroToggleBtn');
  if (!DutyState.pomodoroRunning) {
    DutyState.pomodoroRunning = true;
    toggleBtn.textContent = 'إيقاف مؤقت ⏸️';
    DutyState.pomodoroInterval = setInterval(runPomodoroTick, 1000);
    audio.playCeramicClick();
  } else {
    DutyState.pomodoroRunning = false;
    toggleBtn.textContent = 'استئناف 📖';
    clearInterval(DutyState.pomodoroInterval);
  }
}

function resetPomodoro() {
  DutyState.pomodoroRunning = false;
  clearInterval(DutyState.pomodoroInterval);
  DutyState.pomodoroMinutes = 25;
  DutyState.pomodoroSeconds = 0;
  updatePomodoroDisplay();
  const toggleBtn = document.getElementById('pomodoroToggleBtn');
  if (toggleBtn) toggleBtn.textContent = 'ابدأ الجلسة ⏱️';
}

function runPomodoroTick() {
  if (DutyState.pomodoroSeconds === 0) {
    if (DutyState.pomodoroMinutes === 0) {
      clearInterval(DutyState.pomodoroInterval);
      DutyState.pomodoroRunning = false;
      audio.playSuccessChime();
      showToast('🎉 ما شاء الله! أتممت جلسة مدارسة مباركة بنجاح، خذ استراحة قصيرة.');
      resetPomodoro();
      return;
    }
    DutyState.pomodoroMinutes--;
    DutyState.pomodoroSeconds = 59;
  } else {
    DutyState.pomodoroSeconds--;
  }
  updatePomodoroDisplay();
}

function updatePomodoroDisplay() {
  const digitsEl = document.getElementById('pomodoroDigits');
  if (digitsEl) {
    digitsEl.textContent = `${pad(DutyState.pomodoroMinutes)}:${pad(DutyState.pomodoroSeconds)}`;
  }
}

function broadcastFocusNotification() {
  // دالة موحدة تُستدعى بواسطة broadcastFocusNotificationAsync
  broadcastFocusNotificationAsync();
}

// ── ربط البث المباشر بمجموعة تيليجرام (نُشَطَاء جُسُور |7|) ──
const JOSSOUR_TELEGRAM = {
  botToken: '8631448157:AAGLQf8tMqltXPdCmRw3fTY6m5NBELlwLqE',
  groupId: '-1002534160494',
  appUrl: 'https://mirazed001-rgb.github.io/josour-mudaowama/'
};

async function sendTelegramGroupNotification(messageHtml) {
  try {
    const url = `https://api.telegram.org/bot${JOSSOUR_TELEGRAM.botToken}/sendMessage`;
    const payload = {
      chat_id: JOSSOUR_TELEGRAM.groupId,
      text: messageHtml,
      parse_mode: 'HTML',
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: '📲 فتح تطبيق المداومة',
              url: JOSSOUR_TELEGRAM.appUrl
            }
          ]
        ]
      }
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    return data && data.ok === true;
  } catch (err) {
    console.error('Error sending Telegram notification:', err);
    return false;
  }
}

async function broadcastFocusNotificationAsync() {
  const bookInput = document.getElementById('bookTitleInput');
  const rawBook = bookInput ? bookInput.value.trim() : '';
  if (!rawBook) {
    showToast('📖 يرجى كتابة اسم الكتاب الذي تدرسه أولاً');
    if (bookInput) bookInput.focus();
    return;
  }

  const bookName = rawBook;
  const userName = (DutyState.userProfile && DutyState.userProfile.fullName && DutyState.userProfile.fullName.trim())
    ? DutyState.userProfile.fullName.trim()
    : 'أحد الرفاق المداومين';

  const notifyBtn = document.getElementById('focusNotifyBtn');
  if (notifyBtn) {
    notifyBtn.disabled = true;
    notifyBtn.style.opacity = '0.7';
    notifyBtn.textContent = 'جاري الإرسال... ⏳';
  }

  audio.playSuccessChime();
  showToast('📖 جاري إرسال إشعار الخلوة المعرفية إلى نشطاء جسور 8...');

  const tgMessage = `📖 <b>إشعار الخلوة المعرفية</b> 🤫\n\n` +
    `👤 <b>المداوم(ة):</b> ${escapeHtml(userName)}\n` +
    `📚 أدرس الآن كتاب: <b>«${escapeHtml(bookName)}»</b>، فالرجاء الالتزام بالهدوء.\n\n` +
    `🌿 <i>«من سلك طريقاً يلتمس فيه علماً سهّل الله له به طريقاً إلى الجنة»</i>`;

  const success = await sendTelegramGroupNotification(tgMessage);

  if (notifyBtn) {
    setTimeout(() => {
      notifyBtn.disabled = false;
      notifyBtn.style.opacity = '1';
      notifyBtn.textContent = 'إشعار الخلوة المعرفية 📢';
    }, 3500);
  }

  if (success) {
    showToast(`✨ تم إرسال إشعار الخلوة المعرفية لمجموعة «نُشَطَاء جُسُور |8|» بنجاح 📢`);
  } else {
    showToast(`📖 تعذر الإرسال لتيليجرام، يرجى التحقق من اتصال الإنترنت`);
  }
}

// ── 9. أصوات الهدوء للقراءة والتركيز (ملفات صوتية مباشرة بدون مرئيات) ──
const ASMR_AUDIO_TRACKS = {
  fire: {
    src: './asmr_fire.mp3?v=6',
    title: '🔥 صوت نار الحطب الدافئ',
    toast: '🔥 تشغيل صوت نار الحطب للقراءة والتركيز'
  },
  trees: {
    src: './asmr_trees.mp3?v=6',
    title: '🌳 صوت الشجر والنسيم العليل',
    toast: '🌳 تشغيل صوت الشجر والنسيم للقراءة والتركيز'
  }
};
let currentAsmrSound = null;

function setAsmrVolume(val) {
  const audioEl = document.getElementById('asmrAudioEl');
  const slider = document.getElementById('asmrVolumeSlider');
  const numeric = Math.max(0, Math.min(100, Number(val)));
  if (audioEl) {
    audioEl.volume = numeric / 100;
  }
  if (slider && String(slider.value) !== String(numeric)) {
    slider.value = numeric;
  }
}

function toggleAmbientSound(soundType) {
  const track = ASMR_AUDIO_TRACKS[soundType];
  if (!track) return;

  if (currentAsmrSound === soundType) {
    stopAmbientSound();
    return;
  }

  currentAsmrSound = soundType;
  document.querySelectorAll('.asmr-pill').forEach(p => {
    if (p.getAttribute('data-sound') === soundType) {
      p.classList.add('active');
    } else {
      p.classList.remove('active');
    }
  });

  const audioBar = document.getElementById('asmrAudioBar');
  const audioEl = document.getElementById('asmrAudioEl');
  const nowPlaying = document.getElementById('asmrNowPlaying');
  const slider = document.getElementById('asmrVolumeSlider');

  if (nowPlaying) {
    nowPlaying.textContent = track.title;
  }
  if (audioBar) {
    audioBar.style.display = 'block';
  }
  if (audioEl) {
    audioEl.pause();
    audioEl.src = track.src;
    audioEl.loop = true;
    const vol = slider ? Number(slider.value) : 75;
    audioEl.volume = Math.max(0, Math.min(1, vol / 100));
    audioEl.load();
    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err) => {
        console.warn('ASMR audio play blocked:', err);
      });
    }
  }

  showToast(track.toast);
}

function stopAmbientSound() {
  currentAsmrSound = null;
  document.querySelectorAll('.asmr-pill').forEach(p => p.classList.remove('active'));
  const audioBar = document.getElementById('asmrAudioBar');
  const audioEl = document.getElementById('asmrAudioEl');
  if (audioEl) {
    audioEl.pause();
    audioEl.currentTime = 0;
  }
  if (audioBar) {
    audioBar.style.display = 'none';
  }
  showToast('🔇 تم إيقاف صوت السكينة');
}

// ── 10. لوحة الملاحظات والمواقف السريعة ──
function loadQuickNotes() {
  const saved = localStorage.getItem('joussour_duty_quick_notes_v1');
  if (saved) {
    try {
      DutyState.quickNotes = JSON.parse(saved);
    } catch (e) {
      DutyState.quickNotes = [];
    }
  }
}

function saveQuickNotesToStorage() {
  localStorage.setItem('joussour_duty_quick_notes_v1', JSON.stringify(DutyState.quickNotes));
}

function renderQuickNotes() {
  const section = document.getElementById('savedQuickNotesSection');
  const container = document.getElementById('savedQuickNotesContainer');
  if (!section || !container) return;

  if (!DutyState.quickNotes || DutyState.quickNotes.length === 0) {
    section.style.display = 'none';
    container.innerHTML = '';
    return;
  }

  section.style.display = 'block';
  container.innerHTML = '';

  DutyState.quickNotes.forEach(note => {
    const item = document.createElement('div');
    item.className = 'quick-note-item tap-glow';
    item.innerHTML = `
      <div class="quick-note-text">
        <span class="quick-note-time">[${note.time}]</span>
        ${escapeHtml(note.text)}
      </div>
      <div style="display: flex; gap: 4px; align-items: center; flex-shrink: 0;">
        <button onclick="copyQuickNote('${escapeHtml(note.text).replace(/'/g, "\\'")}')" class="quick-note-btn" title="نسخ الملاحظة">
          نسخ 📋
        </button>
        <button onclick="deleteQuickNote(${note.id})" class="capsule-delete-btn" title="حذف الملاحظة">
          🗑️
        </button>
      </div>
    `;
    container.appendChild(item);
  });
}

function saveQuickNote() {
  const noteInput = document.getElementById('dutyQuickNoteInput');
  const text = noteInput.value.trim();
  if (!text) {
    showToast('⚠️ يرجى كتابة ملاحظتك أولاً');
    return;
  }

  const now = new Date();
  const timeStr = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');

  DutyState.quickNotes.unshift({
    id: Date.now(),
    text: text,
    time: timeStr
  });

  saveQuickNotesToStorage();
  renderQuickNotes();
  noteInput.value = '';
  audio.playSuccessChime();
  showToast('📝 حُفظت الملاحظة في سجلك اليومي بنجاح، وتظهر أدناه!');
}

function deleteQuickNote(id) {
  DutyState.quickNotes = DutyState.quickNotes.filter(n => n.id !== id);
  saveQuickNotesToStorage();
  renderQuickNotes();
  audio.playCeramicClick();
  showToast('🗑️ تم حذف الملاحظة من السجل.');
}

function copyQuickNote(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      audio.playCeramicClick();
      showToast('📋 تم نسخ الملاحظة بنجاح، يمكنك لصقها في التقرير');
    }).catch(() => {
      fallbackCopy(text);
    });
  } else {
    fallbackCopy(text);
  }
}

function copyAllQuickNotes() {
  if (!DutyState.quickNotes || DutyState.quickNotes.length === 0) return;
  const fullText = DutyState.quickNotes.map((n, i) => `${i + 1}. [${n.time}] ${n.text}`).join('\n');
  copyQuickNote(fullText);
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  audio.playCeramicClick();
  showToast('📋 تم نسخ الملاحظة للحافظة');
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function startVoiceRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showToast('⚠️ خاصية تحويل الصوت إلى نص غير مدعومة في متصفحك الحالي، يمكنك الكتابة يدوياً');
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'ar-SA';
  recognition.continuous = false;
  recognition.interimResults = false;

  showToast('🎙️ استمع إليك الآن... تفضل بالحديث');

  recognition.onresult = (event) => {
    const speechResult = event.results[0][0].transcript;
    const noteInput = document.getElementById('dutyQuickNoteInput');
    if (noteInput) {
      noteInput.value = (noteInput.value ? noteInput.value + ' ' : '') + speechResult;
    }
    audio.playSuccessChime();
    showToast('✅ تم تحويل صوتك إلى نص عربي بنجاح');
  };

  recognition.onerror = () => {
    showToast('⚠️ تعذر التقاط الصوت بدقة، يرجى المحاولة ثانية');
  };

  recognition.start();
}

// ── تهيئة Firebase المشتركة (مشروع josour-moidat) ──
const CAPSULES_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCWdABh8Ho-J5hjF-1AqnAY2gU37vj3HX4",
  authDomain: "josour-moidat.firebaseapp.com",
  projectId: "josour-moidat",
  storageBucket: "josour-moidat.firebasestorage.app",
  messagingSenderId: "197055937924",
  appId: "1:197055937924:web:1521af748b33b8d99531d1"
};
let sharedFirestoreDb = null;

function getSharedFirestoreDb() {
  if (sharedFirestoreDb) return sharedFirestoreDb;
  if (typeof firebase === 'undefined' || !firebase.firestore) return null;
  try {
    const hasDefaultApp = Array.isArray(firebase.apps)
      && firebase.apps.some((a) => a && a.name === '[DEFAULT]');
    if (!hasDefaultApp) {
      firebase.initializeApp(CAPSULES_FIREBASE_CONFIG);
    }
    sharedFirestoreDb = firebase.app('[DEFAULT]').firestore();
    return sharedFirestoreDb;
  } catch (err) {
    console.error('Firebase init error:', err);
    return null;
  }
}

// ── 11. جدول المداومة الحي + تأكيد المداوم التالي + طلبات البدائل المرتبطة بالجدول وتيليجرام ──
const DUTY_SCHEDULE_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAYdprBxSxDf_2mUve4EY7t5jDgo_2_Lb4",
  authDomain: "josour-djard.firebaseapp.com",
  projectId: "josour-djard",
  storageBucket: "josour-djard.firebasestorage.app",
  messagingSenderId: "830517852419",
  appId: "1:830517852419:web:80eb5c821346aedc63d136"
};

const DEFAULT_WEEKLY_SCHEDULE = [
  { day: 'السبت', morning: { primary: 'أكرم رزقي', username: 'A_rezgui', assistant: 'هديل' }, evening: { primary: 'إسراء جزيري', username: 'Israadjeziri', assistant: 'أكرم' } },
  { day: 'الأحد', morning: { primary: 'آية', username: 'Ayazaidi', assistant: '---' }, evening: { primary: 'عضو مداوم', username: '', assistant: '---' } },
  { day: 'الإثنين', morning: { primary: 'أكرم', username: 'A_rezgui', assistant: 'سلسبيل' }, evening: { primary: 'إكرام', username: 'ikramezerigui', assistant: '---' } },
  { day: 'الثلاثاء', morning: { primary: 'عضو مداوم', username: '', assistant: '---' }, evening: { primary: 'عضو مداوم', username: '', assistant: '---' } },
  { day: 'الأربعاء', morning: { primary: '', username: '', assistant: '---' }, evening: { primary: 'هديل جباري', username: 'Djbhdl', assistant: '---' } },
  { day: 'الخميس', morning: { primary: 'مريم راشدي', username: 'Mrq6020', assistant: '---' }, evening: { primary: 'مريم راشدي', username: 'Mrq6020', assistant: '---' } }
];

const MAX_SHIFT_MEMBERS = 4;

function normalizeShiftMembers(rawSlot) {
  if (rawSlot && Array.isArray(rawSlot.members)) {
    return rawSlot.members
      .map((m) => ({
        name: String((m && m.name) || '').trim(),
        username: String((m && m.username) || '').trim().replace(/^@/, '')
      }))
      .filter((m) => (m.name && m.name !== '---') || m.username)
      .slice(0, MAX_SHIFT_MEMBERS);
  }

  const list = [];
  const pName = String((rawSlot && rawSlot.primary) || '').trim();
  const pUser = String((rawSlot && rawSlot.username) || '').trim().replace(/^@/, '');
  if ((pName && pName !== '---') || pUser) {
    list.push({
      name: pName === '---' ? '' : pName,
      username: pUser
    });
  }

  const aRaw = String((rawSlot && rawSlot.assistant) || '').trim();
  if (aRaw && aRaw !== '---') {
    const parts = aRaw.split(/[،,\/\+&]+/).map((s) => s.trim()).filter(Boolean);
    parts.forEach((part) => {
      if (!part || part === '---') return;
      if (pName && part === pName && list.length === 1) return;
      if (list.length < MAX_SHIFT_MEMBERS) {
        list.push({ name: part, username: '' });
      }
    });
  }

  return list.slice(0, MAX_SHIFT_MEMBERS);
}

function serializeShiftMembers(membersList) {
  const cleaned = (Array.isArray(membersList) ? membersList : [])
    .map((m) => ({
      name: String((m && m.name) || '').trim(),
      username: String((m && m.username) || '').trim().replace(/^@/, '')
    }))
    .filter((m) => (m.name && m.name !== '---') || m.username)
    .slice(0, MAX_SHIFT_MEMBERS);

  const primary = cleaned[0] ? cleaned[0].name : '';
  const username = cleaned[0] ? cleaned[0].username : '';
  const restNames = cleaned
    .slice(1)
    .map((m) => m.name)
    .filter((n) => n && n !== '---');
  const assistant = restNames.length ? restNames.join('، ') : '---';

  return {
    primary,
    username,
    assistant,
    members: cleaned
  };
}

const DUTY_ARABIC_DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const DUTY_SCHEDULE_CACHE_KEY = 'joussour_weekly_schedule_cache_v1';
const DUTY_CONFIRMATIONS_LOCAL_KEY = 'joussour_duty_confirmations_v1';
const TAKAFUL_LOCAL_KEY = 'joussour_takaful_requests_v2';

let scheduleFirestoreDb = null;
let dutyScheduleUnsub = null;
let dutyConfirmationsUnsub = null;
let takafulUnsub = null;
let isSubmittingTakaful = false;
let isConfirmingDutyShift = false;

let weeklyDutySchedule = JSON.parse(JSON.stringify(DEFAULT_WEEKLY_SCHEDULE));
let dutyConfirmationsMap = {};
let dutySelectedDayIndex = Math.max(0, DEFAULT_WEEKLY_SCHEDULE.findIndex(d => d.day === DUTY_ARABIC_DAYS[new Date().getDay()]));
let dutyShowAllDays = false;
let dutyScheduleEditMode = false;
let pendingExcuseShiftContext = null;

function getScheduleFirestoreDb() {
  if (scheduleFirestoreDb) return scheduleFirestoreDb;
  if (typeof firebase === 'undefined' || !firebase.firestore) return null;
  try {
    let secApp = Array.isArray(firebase.apps)
      ? firebase.apps.find((a) => a && a.name === 'josourScheduleApp')
      : null;
    if (!secApp) {
      secApp = firebase.initializeApp(DUTY_SCHEDULE_FIREBASE_CONFIG, 'josourScheduleApp');
    }
    scheduleFirestoreDb = secApp.firestore();
    return scheduleFirestoreDb;
  } catch (err) {
    console.warn('Schedule Firebase init warning:', err);
    return null;
  }
}

function formatDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDisplayDateShort(dateObj) {
  const d = String(dateObj.getDate()).padStart(2, '0');
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const y = dateObj.getFullYear();
  return `${d}/${m}/${y}`;
}

function buildShiftDocId(dateObj, shiftKey) {
  return `${formatDateKey(dateObj)}_${shiftKey}`;
}

function getNextDateForShift(dayName, shiftKey, now = new Date()) {
  const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const targetDayNum = DUTY_ARABIC_DAYS.indexOf(dayName);
  if (targetDayNum < 0) return base;
  let diff = targetDayNum - base.getDay();
  if (diff < 0) diff += 7;
  const endMins = shiftKey === 'morning' ? (12 * 60 + 45) : (15 * 60 + 30);
  const nowMins = now.getHours() * 60 + now.getMinutes();
  if (diff === 0 && nowMins >= endMins) {
    diff = 7;
  }
  base.setDate(base.getDate() + diff);
  return base;
}

function getDutyShiftSlotInfo(dayName, shiftKey) {
  const dayEntry = (weeklyDutySchedule || []).find((d) => d.day === dayName);
  const raw = dayEntry && dayEntry[shiftKey] ? dayEntry[shiftKey] : {};
  const members = normalizeShiftMembers(raw);
  const namedMembers = members.filter((m) => m.name && m.name !== '---');
  const primary = (namedMembers[0] && namedMembers[0].name) || (members[0] && members[0].name) || '';
  const username = (members[0] && members[0].username) || '';
  const otherMembers = members.slice(1);
  const otherNames = otherMembers.map((m) => m.name).filter((n) => n && n !== '---');
  const assistant = otherNames.length ? otherNames.join('، ') : '---';
  const allMembersLabel = namedMembers.map((m) => m.name).join('، ') || 'غير معيّن بعد';

  return {
    primary: primary || 'غير معيّن بعد',
    hasNamedMember: namedMembers.length > 0,
    username,
    assistant,
    members,
    otherMembers,
    allMembersLabel,
    timeRange: shiftKey === 'morning' ? '08:30 – 12:45' : '12:30 – 15:30',
    shiftArabic: shiftKey === 'morning' ? 'الفترة الصباحية' : 'الفترة المسائية'
  };
}

function resolveEffectiveShiftState(slotObj) {
  if (!slotObj) return null;
  const conf = dutyConfirmationsMap[slotObj.shiftDocId] || null;
  let activeMember = slotObj.primary;
  if (conf && conf.status === 'covered' && conf.coveredBy) {
    activeMember = conf.coveredBy;
  }
  return {
    ...slotObj,
    confirmation: conf,
    effectiveMember: activeMember
  };
}

function computeCurrentAndNextShift(now = new Date()) {
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const todayName = DUTY_ARABIC_DAYS[now.getDay()];
  const todayHasSchedule = (weeklyDutySchedule || []).some((d) => d.day === todayName);

  let currentSlot = null;
  if (todayHasSchedule) {
    if (nowMins >= (8 * 60 + 30) && nowMins < (12 * 60 + 45)) {
      const dateObj = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const info = getDutyShiftSlotInfo(todayName, 'morning');
      currentSlot = {
        shiftDocId: buildShiftDocId(dateObj, 'morning'),
        dateObj,
        dayName: todayName,
        shiftKey: 'morning',
        isToday: true,
        ...info
      };
    } else if (nowMins >= (12 * 60 + 45) && nowMins < (15 * 60 + 30)) {
      const dateObj = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const info = getDutyShiftSlotInfo(todayName, 'evening');
      currentSlot = {
        shiftDocId: buildShiftDocId(dateObj, 'evening'),
        dateObj,
        dayName: todayName,
        shiftKey: 'evening',
        isToday: true,
        ...info
      };
    }
  }

  let nextSlot = null;
  for (let offset = 0; offset <= 7 && !nextSlot; offset++) {
    const candidateDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    const dName = DUTY_ARABIC_DAYS[candidateDate.getDay()];
    const hasDay = (weeklyDutySchedule || []).some((d) => d.day === dName);
    if (!hasDay) continue;

    for (const shiftKey of ['morning', 'evening']) {
      const startActiveMins = shiftKey === 'morning' ? (8 * 60 + 30) : (12 * 60 + 45);
      if (offset === 0 && nowMins >= startActiveMins) continue;
      const info = getDutyShiftSlotInfo(dName, shiftKey);
      nextSlot = {
        shiftDocId: buildShiftDocId(candidateDate, shiftKey),
        dateObj: candidateDate,
        dayName: dName,
        shiftKey,
        isToday: offset === 0,
        isTomorrow: offset === 1,
        ...info
      };
      break;
    }
  }

  return {
    now,
    todayName,
    nowMins,
    current: resolveEffectiveShiftState(currentSlot),
    next: resolveEffectiveShiftState(nextSlot)
  };
}

function loadDutyScheduleCache() {
  try {
    const raw = localStorage.getItem(DUTY_SCHEDULE_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        weeklyDutySchedule = parsed;
      }
    }
  } catch (e) {}
}

function saveDutyScheduleCache() {
  try {
    localStorage.setItem(DUTY_SCHEDULE_CACHE_KEY, JSON.stringify(weeklyDutySchedule));
  } catch (e) {}
}

function loadDutyConfirmations() {
  try {
    const raw = localStorage.getItem(DUTY_CONFIRMATIONS_LOCAL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        dutyConfirmationsMap = parsed;
      }
    }
  } catch (e) {}
}

function saveDutyConfirmations() {
  try {
    localStorage.setItem(DUTY_CONFIRMATIONS_LOCAL_KEY, JSON.stringify(dutyConfirmationsMap || {}));
  } catch (e) {}
}

function updateDutyScheduleSyncBadge(state) {
  const badge = document.getElementById('dutyScheduleSyncBadge');
  if (!badge) return;
  badge.classList.remove('synced', 'offline');
  if (state === 'synced') {
    badge.classList.add('synced');
    badge.textContent = '☁️ جدول حي متزامن';
  } else if (state === 'offline') {
    badge.classList.add('offline');
    badge.textContent = '📴 جدول محلي';
  } else {
    badge.textContent = '☁️ جاري المزامنة...';
  }
}

function initDutyScheduleSync() {
  const sdb = getScheduleFirestoreDb();
  if (!sdb) {
    updateDutyScheduleSyncBadge('offline');
    renderDutyHomeHub();
    return;
  }
  updateDutyScheduleSyncBadge('syncing');
  if (dutyScheduleUnsub) dutyScheduleUnsub();
  try {
    dutyScheduleUnsub = sdb
      .collection('duty_schedules')
      .doc('current_schedule')
      .onSnapshot((doc) => {
        if (doc.exists && doc.data() && Array.isArray(doc.data().schedule) && doc.data().schedule.length) {
          weeklyDutySchedule = doc.data().schedule;
          saveDutyScheduleCache();
        }
        updateDutyScheduleSyncBadge('synced');
        if (!dutyScheduleEditMode) {
          renderDutyHomeHub();
        }
      }, (err) => {
        console.warn('Schedule Firestore snapshot warning:', err);
        updateDutyScheduleSyncBadge('offline');
        renderDutyHomeHub();
      });
  } catch (err) {
    console.warn('Schedule Firestore listener setup warning:', err);
    updateDutyScheduleSyncBadge('offline');
  }
}

function initDutyConfirmationsSync() {
  const db = getSharedFirestoreDb();
  if (!db) {
    renderDutyHomeHub();
    return;
  }
  if (dutyConfirmationsUnsub) dutyConfirmationsUnsub();
  try {
    dutyConfirmationsUnsub = db
      .collection('duty_confirmations')
      .onSnapshot((snapshot) => {
        const nextMap = {};
        snapshot.forEach((doc) => {
          nextMap[doc.id] = { id: doc.id, ...(doc.data() || {}) };
        });
        dutyConfirmationsMap = nextMap;
        saveDutyConfirmations();
        renderDutyHomeHub();
      }, (err) => {
        console.warn('Duty confirmations snapshot warning:', err);
      });
  } catch (err) {
    console.warn('Duty confirmations listener warning:', err);
  }
}

function getShiftStatusBadgeHtml(conf) {
  if (!conf || !conf.status) {
    return '<span class="duty-status-pill is-pending">لم يُؤكّد بعد</span>';
  }
  if (conf.status === 'confirmed') {
    return '<span class="duty-status-pill is-confirmed">تم تأكيد المداومة ✅</span>';
  }
  if (conf.status === 'covered') {
    return `<span class="duty-status-pill is-covered">بديل: ${escapeHtml(conf.coveredBy || 'تم التغطية')}</span>`;
  }
  if (conf.status === 'excused') {
    return '<span class="duty-status-pill is-excused">يعتذر • يطلب بديلاً</span>';
  }
  return '<span class="duty-status-pill is-pending">لم يُؤكّد بعد</span>';
}

function renderDutyHomeHub() {
  const state = computeCurrentAndNextShift(new Date());
  const clockMetaEl = document.getElementById('dutyTodayClockMeta');
  if (clockMetaEl) {
    const timeStr = `${String(state.now.getHours()).padStart(2, '0')}:${String(state.now.getMinutes()).padStart(2, '0')}`;
    clockMetaEl.innerHTML = `
      <span>اليوم: <strong>${escapeHtml(state.todayName)} ${formatDisplayDateShort(state.now)}</strong></span>
      <span>الساعة الآن: <strong>${timeStr}</strong></span>
    `;
  }

  // 1. بطاقة المداوم الآن
  const nowPill = document.getElementById('dutyNowStatusPill');
  const nowName = document.getElementById('dutyNowMemberName');
  const nowTime = document.getElementById('dutyNowShiftTime');
  if (nowPill && nowName && nowTime) {
    if (state.current) {
      const c = state.current;
      const isCovered = c.confirmation && c.confirmation.status === 'covered' && c.confirmation.coveredBy;
      const isExcused = c.confirmation && c.confirmation.status === 'excused';
      if (isExcused) {
        nowPill.className = 'duty-status-pill is-excused';
        nowPill.textContent = 'يحتاج بديلاً الآن';
      } else {
        nowPill.className = 'duty-status-pill is-live';
        nowPill.textContent = 'مداوم في المقر الآن';
      }
      nowName.textContent = c.effectiveMember;
      let metaLine = `${c.shiftArabic} (${c.timeRange})`;
      const nowOthers = (c.otherMembers || []).map((m) => m.name).filter((nm) => nm && nm !== '---');
      if (isCovered) {
        metaLine += ` • بدلاً عن ${c.primary}`;
      } else if (nowOthers.length) {
        metaLine += ` • مع: ${nowOthers.join('، ')}`;
      } else if (c.assistant && c.assistant !== '---') {
        metaLine += ` • المساعد: ${c.assistant}`;
      }
      nowTime.textContent = metaLine;
    } else {
      nowPill.className = 'duty-status-pill is-off';
      nowPill.textContent = state.todayName === 'الجمعة' ? 'عطلة الجمعة' : 'خارج وقت المداومة';
      nowName.textContent = 'لا توجد مناوبة جارية حالياً';
      nowTime.textContent = state.todayName === 'الجمعة'
        ? 'تُستأنف المداومة يوم السبت 08:30 صباحاً'
        : (state.nowMins < (8 * 60 + 30) ? 'تبدأ الفترة الصباحية عند 08:30' : 'أوقات المداومة الرسمية: 08:30 – 15:30');
    }
  }

  // 2. بطاقة المداوم التالي + خيار التأكيد وطلب البديل
  const nextPill = document.getElementById('dutyNextStatusPill');
  const nextName = document.getElementById('dutyNextMemberName');
  const nextTime = document.getElementById('dutyNextShiftTime');
  const nextStatusText = document.getElementById('dutyNextConfirmStatusText');
  const confirmBtn = document.getElementById('dutyConfirmNextBtn');
  const excuseBtn = document.getElementById('dutyExcuseNextBtn');
  const subActionEl = document.getElementById('dutyNextConfirmSubAction');

  if (state.next && nextPill && nextName && nextTime) {
    const n = state.next;
    const conf = n.confirmation;
    const relDay = n.isToday ? 'اليوم' : (n.isTomorrow ? 'غداً' : n.dayName);
    const shortDate = formatDisplayDateShort(n.dateObj);
    const nextOthers = (n.otherMembers || []).map((m) => m.name).filter((nm) => nm && nm !== '---');
    const nextExtra = (!(conf && conf.status === 'covered') && nextOthers.length)
      ? ` • مع: ${nextOthers.join('، ')}`
      : '';
    nextName.textContent = n.effectiveMember;
    nextTime.textContent = `${relDay} (${shortDate}) • ${n.shiftArabic} (${n.timeRange})${nextExtra}`;

    if (conf && conf.status === 'confirmed') {
      nextPill.className = 'duty-status-pill is-confirmed';
      nextPill.textContent = 'مؤكّد الحضور ✅';
      if (nextStatusText) nextStatusText.textContent = `أكّد (${conf.confirmedBy || n.primary}) مداومته وأُرسل لتيليجرام ✅`;
      if (confirmBtn) {
        confirmBtn.classList.add('is-done');
        confirmBtn.textContent = '✅ تم التأكيد وإرسال الإشعار';
      }
      if (excuseBtn) excuseBtn.textContent = '📝 طرأ عذر؟ طلب بديل';
      if (subActionEl) {
        subActionEl.style.display = 'flex';
        subActionEl.innerHTML = `
          <span>هل أرسلت التأكيد بالخطأ؟</span>
          <button type="button" class="duty-unconfirm-link tap-glow" onclick="unconfirmDutyShift('${escapeHtml(n.shiftDocId)}')">إلغاء التأكيد</button>
        `;
      }
    } else if (conf && conf.status === 'covered') {
      nextPill.className = 'duty-status-pill is-covered';
      nextPill.textContent = 'تم تأمين البديل 🤝';
      if (nextStatusText) nextStatusText.textContent = `يتولى ${conf.coveredBy} تغطية الموعد بدلاً عن ${n.primary}`;
      if (confirmBtn) {
        confirmBtn.classList.remove('is-done');
        confirmBtn.textContent = '✅ تأكيد حضور البديل';
      }
      if (excuseBtn) excuseBtn.textContent = '📝 طلب بديل آخر';
      if (subActionEl) subActionEl.style.display = 'none';
    } else if (conf && conf.status === 'excused') {
      nextPill.className = 'duty-status-pill is-excused';
      nextPill.textContent = 'معتذر • بانتظار بديل';
      if (nextStatusText) nextStatusText.textContent = `اعتذر ${n.primary} (${conf.excuseReason || 'ظرف طارئ'}) — بانتظار بديل`;
      if (confirmBtn) {
        confirmBtn.classList.remove('is-done');
        confirmBtn.textContent = '✅ تأكيد المداومة (تيليجرام)';
      }
      if (excuseBtn) excuseBtn.textContent = '📢 أُرسل طلب البديل لتيليجرام';
      if (subActionEl) subActionEl.style.display = 'none';
    } else {
      nextPill.className = 'duty-status-pill is-pending';
      nextPill.textContent = 'ليس بعد ⏳';
      if (nextStatusText) nextStatusText.textContent = 'ليس بعد — بانتظار تأكيد المداوم التالي ⏳';
      if (confirmBtn) {
        confirmBtn.classList.remove('is-done');
        confirmBtn.textContent = '✅ تأكيد المداومة (تيليجرام)';
      }
      if (excuseBtn) excuseBtn.textContent = '📝 لديّ عذر — طلب بديل';
      if (subActionEl) subActionEl.style.display = 'none';
    }
  }

  // 3. عرض تبويبات الأيام وجدول المداومة الأسبوعي
  renderDutyScheduleSection(state);
}

function selectDutyDayTab(idx) {
  dutySelectedDayIndex = Math.max(0, Math.min((weeklyDutySchedule || []).length - 1, idx));
  dutyShowAllDays = false;
  const toggleBtn = document.getElementById('dutyToggleAllDaysBtn');
  if (toggleBtn) {
    toggleBtn.classList.remove('active');
    toggleBtn.textContent = 'عرض كل الأسبوع';
  }
  renderDutyHomeHub();
}

function toggleDutyShowAllDays() {
  dutyShowAllDays = !dutyShowAllDays;
  const toggleBtn = document.getElementById('dutyToggleAllDaysBtn');
  if (toggleBtn) {
    toggleBtn.classList.toggle('active', dutyShowAllDays);
    toggleBtn.textContent = dutyShowAllDays ? 'عرض يوم واحد' : 'عرض كل الأسبوع';
  }
  renderDutyHomeHub();
}

function toggleDutyScheduleEditMode() {
  dutyScheduleEditMode = !dutyScheduleEditMode;
  const editBtn = document.getElementById('dutyEditScheduleBtn');
  const saveBtn = document.getElementById('dutySaveScheduleBtn');
  if (editBtn) {
    editBtn.classList.toggle('active', dutyScheduleEditMode);
    editBtn.textContent = dutyScheduleEditMode ? '✕ إلغاء' : '✏️ تعديل';
  }
  if (saveBtn) {
    saveBtn.style.display = dutyScheduleEditMode ? 'block' : 'none';
  }
  renderDutyHomeHub();
}

function buildDutyEditMemberRowHtml(dayIdx, shiftKey, memberIndex, nameVal, userVal, showRemove) {
  return `
    <div class="duty-edit-member-row" data-member-row>
      <span class="duty-edit-member-num">${memberIndex + 1}</span>
      <input type="text" class="duty-edit-member-name" value="${escapeHtml(nameVal || '')}" placeholder="المداوم ${memberIndex + 1}">
      <input type="text" class="duty-edit-member-username" dir="ltr" value="${escapeHtml(userVal || '')}" placeholder="تيليجرام بدون @">
      <button type="button" class="duty-edit-remove-btn" onclick="removeDutyShiftMemberRow(this, ${dayIdx}, '${shiftKey}')" title="حذف الخانة" style="display: ${showRemove ? 'inline-flex' : 'none'};">✕</button>
    </div>
  `;
}

function refreshDutyShiftMemberControls(dayIdx, shiftKey) {
  const box = document.getElementById(`dutyEditMembersBox_${dayIdx}_${shiftKey}`);
  if (!box) return;
  const rows = Array.from(box.querySelectorAll('.duty-edit-member-row'));
  rows.forEach((row, idx) => {
    const numEl = row.querySelector('.duty-edit-member-num');
    const nameInput = row.querySelector('.duty-edit-member-name');
    const rmBtn = row.querySelector('.duty-edit-remove-btn');
    if (numEl) numEl.textContent = String(idx + 1);
    if (nameInput) nameInput.placeholder = `المداوم ${idx + 1}`;
    if (rmBtn) rmBtn.style.display = idx > 0 && rows.length > 1 ? 'inline-flex' : 'none';
  });

  const addBtn = document.getElementById(`dutyAddMemberBtn_${dayIdx}_${shiftKey}`);
  if (addBtn) {
    addBtn.style.display = rows.length >= MAX_SHIFT_MEMBERS ? 'none' : 'inline-flex';
    addBtn.textContent = `＋ إضافة مداوم (${rows.length}/${MAX_SHIFT_MEMBERS})`;
  }
}

function addDutyShiftMemberRow(dayIdx, shiftKey) {
  const box = document.getElementById(`dutyEditMembersBox_${dayIdx}_${shiftKey}`);
  if (!box) return;
  const rows = box.querySelectorAll('.duty-edit-member-row');
  if (rows.length >= MAX_SHIFT_MEMBERS) return;

  box.insertAdjacentHTML(
    'beforeend',
    buildDutyEditMemberRowHtml(dayIdx, shiftKey, rows.length, '', '', true)
  );
  refreshDutyShiftMemberControls(dayIdx, shiftKey);
  audio.playCeramicClick();

  const updatedRows = box.querySelectorAll('.duty-edit-member-row');
  const lastRow = updatedRows[updatedRows.length - 1];
  const lastNameInput = lastRow ? lastRow.querySelector('.duty-edit-member-name') : null;
  if (lastNameInput) lastNameInput.focus();
}

function removeDutyShiftMemberRow(btnEl, dayIdx, shiftKey) {
  const box = document.getElementById(`dutyEditMembersBox_${dayIdx}_${shiftKey}`);
  if (!box || !btnEl) return;
  const rows = box.querySelectorAll('.duty-edit-member-row');
  if (rows.length <= 1) return;
  const targetRow = btnEl.closest('[data-member-row]');
  if (targetRow) targetRow.remove();
  refreshDutyShiftMemberControls(dayIdx, shiftKey);
  audio.playCeramicClick();
}

function renderDutyScheduleSection(liveState) {
  const tabsEl = document.getElementById('dutyDayTabs');
  const contentEl = document.getElementById('dutyScheduleContent');
  if (!tabsEl || !contentEl) return;

  const list = weeklyDutySchedule || [];
  if (dutySelectedDayIndex < 0 || dutySelectedDayIndex >= list.length) {
    dutySelectedDayIndex = 0;
  }

  tabsEl.style.display = dutyShowAllDays || dutyScheduleEditMode ? 'none' : 'flex';
  tabsEl.innerHTML = list.map((item, idx) => {
    const isToday = item.day === liveState.todayName;
    const isActive = idx === dutySelectedDayIndex;
    return `
      <button type="button"
        class="duty-day-pill tap-glow ${isToday ? 'is-today' : ''} ${isActive ? 'active' : ''}"
        onclick="selectDutyDayTab(${idx})">
        <span>${escapeHtml(item.day)}</span>
        ${isToday ? '<span class="duty-day-dot">اليوم</span>' : ''}
      </button>
    `;
  }).join('');

  const itemsToRender = (dutyShowAllDays || dutyScheduleEditMode)
    ? list.map((item, idx) => ({ item, idx }))
    : [{ item: list[dutySelectedDayIndex], idx: dutySelectedDayIndex }];

  contentEl.innerHTML = itemsToRender.map(({ item, idx }) => {
    if (!item) return '';
    const isToday = item.day === liveState.todayName;

    const shiftRowsHtml = ['morning', 'evening'].map((shiftKey) => {
      const slotInfo = getDutyShiftSlotInfo(item.day, shiftKey);
      const targetDate = getNextDateForShift(item.day, shiftKey, liveState.now);
      const shiftDocId = buildShiftDocId(targetDate, shiftKey);
      const dateShort = formatDisplayDateShort(targetDate);
      const shiftFullLabel = `${item.day} (${dateShort}) — ${slotInfo.shiftArabic} (${slotInfo.timeRange})`;
      const conf = dutyConfirmationsMap[shiftDocId] || null;
      const isLiveNow = Boolean(liveState.current && liveState.current.shiftDocId === shiftDocId);
      const rawSlot = item[shiftKey] || {};

      if (dutyScheduleEditMode) {
        const existingMembers = normalizeShiftMembers(rawSlot);
        const initialRows = existingMembers.length >= 2
          ? existingMembers.slice(0, MAX_SHIFT_MEMBERS)
          : [
              ...existingMembers,
              ...Array.from({ length: Math.max(0, 2 - existingMembers.length) }, () => ({ name: '', username: '' }))
            ];
        const rowsHtml = initialRows
          .map((m, mIdx) =>
            buildDutyEditMemberRowHtml(
              idx,
              shiftKey,
              mIdx,
              m.name,
              m.username,
              mIdx > 0 && initialRows.length > 1
            )
          )
          .join('');

        return `
          <div class="duty-shift-row">
            <div class="duty-shift-row-top">
              <span class="duty-shift-title">${shiftKey === 'morning' ? '☀️ الفترة الصباحية' : '🌙 الفترة المسائية'}</span>
              <span class="duty-shift-time">${slotInfo.timeRange}</span>
            </div>
            <div id="dutyEditMembersBox_${idx}_${shiftKey}" class="duty-edit-members-box">
              ${rowsHtml}
            </div>
            <div class="duty-edit-members-footer">
              <button type="button" id="dutyAddMemberBtn_${idx}_${shiftKey}" class="duty-add-member-btn tap-glow" onclick="addDutyShiftMemberRow(${idx}, '${shiftKey}')" style="display: ${initialRows.length >= MAX_SHIFT_MEMBERS ? 'none' : 'inline-flex'};">
                ＋ إضافة مداوم (${initialRows.length}/${MAX_SHIFT_MEMBERS})
              </button>
            </div>
          </div>
        `;
      }

      const displayMembers = (conf && conf.status === 'covered' && conf.coveredBy)
        ? [
            { name: `${conf.coveredBy} (بديل عن ${slotInfo.primary})`, username: '' },
            ...slotInfo.members.slice(1)
          ]
        : slotInfo.members;

      const membersListHtml = displayMembers.length === 0
        ? `<div class="duty-shift-member-item is-empty"><span class="duty-shift-member-name">👤 غير معيّن بعد</span></div>`
        : displayMembers
            .map((m, mIdx) => {
              const handle = String((m && m.username) || '').trim().replace(/^@/, '');
              return `
                <div class="duty-shift-member-item ${mIdx === 0 ? 'is-primary' : 'is-co'}">
                  <span class="duty-shift-member-name">
                    <span class="duty-member-order-dot">${mIdx + 1}</span>
                    <span>${escapeHtml((m && m.name) || 'مداوم')}</span>
                  </span>
                  ${handle ? `<a href="https://t.me/${encodeURIComponent(handle)}" target="_blank" class="duty-tg-chip">@${escapeHtml(handle)}</a>` : ''}
                </div>
              `;
            })
            .join('');

      return `
        <div class="duty-shift-row ${isLiveNow ? 'is-current-live' : ''}">
          <div class="duty-shift-row-top">
            <span class="duty-shift-title">${shiftKey === 'morning' ? '☀️ الفترة الصباحية' : '🌙 الفترة المسائية'}${isLiveNow ? ' • الآن' : ''}</span>
            <span class="duty-shift-time">${slotInfo.timeRange} • ${dateShort}</span>
          </div>
          <div class="duty-shift-members-list">
            ${membersListHtml}
          </div>
          <div class="duty-row-actions">
            ${getShiftStatusBadgeHtml(conf)}
            <div class="duty-row-btns">
              <button type="button" class="duty-row-btn is-confirm tap-glow" onclick="confirmDutyShiftByMeta('${escapeHtml(shiftDocId)}', '${escapeHtml(item.day)}', '${shiftKey}', '${escapeHtml(slotInfo.primary)}', '${escapeHtml(shiftFullLabel)}')">
                ${conf && conf.status === 'confirmed' ? '✓ مؤكّد' : 'تأكيد'}
              </button>
              <button type="button" class="duty-row-btn is-excuse tap-glow" onclick="openExcuseForShift('${escapeHtml(shiftDocId)}', '${escapeHtml(shiftFullLabel)}', '${escapeHtml(item.day)}', '${escapeHtml(slotInfo.primary)}')">
                طلب بديل
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="duty-day-block ${isToday ? 'is-today' : ''}">
        <div class="duty-day-block-head">
          <span>${escapeHtml(item.day)}</span>
          ${isToday ? '<span class="duty-status-pill is-live">جدول اليوم</span>' : ''}
        </div>
        ${shiftRowsHtml}
      </div>
    `;
  }).join('');
}

let isSavingDutySchedule = false;

function formatWeeklyScheduleTelegramMessage(scheduleList, updatedBy) {
  const formatShiftLine = (shiftObj) => {
    const list = normalizeShiftMembers(shiftObj || {});
    if (!list.length) return 'غير معيّن';
    return list
      .map((m) => {
        const nameTxt = escapeHtml(m.name || 'مداوم');
        return m.username ? `${nameTxt} (@${escapeHtml(m.username)})` : nameTxt;
      })
      .join(' • ');
  };

  const lines = (scheduleList || []).map((item) => {
    const dayTitle = escapeHtml(item.day || '');
    const mLine = formatShiftLine(item.morning);
    const eLine = formatShiftLine(item.evening);

    return (
      `📌 <b>${dayTitle}:</b>\n` +
      `   ☀️ <b>الصباحي (08:30–12:45):</b> ${mLine}\n` +
      `   🌙 <b>المسائي (12:30–15:30):</b> ${eLine}`
    );
  });

  return (
    `🗓️ <b>تحديث جدول المداومة الأسبوعي المعتمد</b> 🏛️\n` +
    `✍️ <b>بإشعار:</b> ${escapeHtml(updatedBy || 'مشرف المداومة')}\n\n` +
    lines.join('\n\n') +
    `\n\n🌿 <i>يرجى من الجميع الالتزام بالمناوبات وتأكيد الحضور عبر تطبيق مداومة جسور.</i>`
  );
}

async function saveDutyScheduleToCloud() {
  if (isSavingDutySchedule) return;
  const contentEl = document.getElementById('dutyScheduleContent');
  if (!contentEl) return;

  isSavingDutySchedule = true;
  let cloudSaved = false;

  try {
    weeklyDutySchedule.forEach((item, idx) => {
      ['morning', 'evening'].forEach((shiftKey) => {
        const box = contentEl.querySelector(`#dutyEditMembersBox_${idx}_${shiftKey}`);
        if (!box) return;
        const rows = Array.from(box.querySelectorAll('.duty-edit-member-row'));
        const collected = rows.map((row) => {
          const nameInput = row.querySelector('.duty-edit-member-name');
          const userInput = row.querySelector('.duty-edit-member-username');
          return {
            name: nameInput ? nameInput.value.trim() : '',
            username: userInput ? userInput.value.trim().replace(/^@/, '') : ''
          };
        });
        item[shiftKey] = serializeShiftMembers(collected);
      });
    });

    saveDutyScheduleCache();
    const sdb = getScheduleFirestoreDb();
    const updatedBy = (DutyState.userProfile && DutyState.userProfile.fullName && DutyState.userProfile.fullName.trim())
      ? DutyState.userProfile.fullName.trim()
      : 'مشرف المداومة';

    if (sdb) {
      try {
        await sdb.collection('duty_schedules').doc('current_schedule').set({
          schedule: weeklyDutySchedule,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
          updatedBy
        });
        updateDutyScheduleSyncBadge('synced');
        cloudSaved = true;
      } catch (err) {
        console.warn('Save schedule to cloud warning:', err);
        updateDutyScheduleSyncBadge('offline');
      }
    }

    audio.playSuccessChime();
    showToast(cloudSaved
      ? '💾 حُفظ جدول المداومة في السحابة، وجاري إرساله تلقائياً إلى «نشطاء جسور 8»...'
      : '💾 حُفظ الجدول محلياً، وجاري إرساله تلقائياً إلى «نشطاء جسور 8»...');

    const tgMessage = formatWeeklyScheduleTelegramMessage(weeklyDutySchedule, updatedBy);
    const tgOk = await sendTelegramGroupNotification(tgMessage);
    if (tgOk) {
      showToast('✅ تم حفظ جدول المداومة السحابي وإرساله إلى قناة «نُشَطَاء جُسُور |8|» بنجاح 📢');
    } else if (cloudSaved) {
      showToast('💾 تم حفظ الجدول في السحابة (تعذر الاتصال بتيليجرام حالياً).');
    } else {
      showToast('💾 تم حفظ جدول المداومة محلياً بنجاح.');
    }

    if (dutyScheduleEditMode) {
      toggleDutyScheduleEditMode();
    } else {
      renderDutyHomeHub();
    }
  } finally {
    isSavingDutySchedule = false;
  }
}

function getNextShiftPayload() {
  const state = computeCurrentAndNextShift(new Date());
  if (!state.next) return null;
  const n = state.next;
  const dateShort = formatDisplayDateShort(n.dateObj);
  return {
    shiftDocId: n.shiftDocId,
    dayName: n.dayName,
    shiftKey: n.shiftKey,
    scheduledMember: n.primary,
    shiftLabel: `${n.dayName} (${dateShort}) — ${n.shiftArabic} (${n.timeRange})`,
    confirmation: n.confirmation
  };
}

async function confirmNextDutyShift() {
  const target = getNextShiftPayload();
  if (!target) {
    showToast('⚠️ لم يتم تحديد الموعد القادم في الجدول بعد.');
    return;
  }
  await confirmDutyShiftByMeta(
    target.shiftDocId,
    target.dayName,
    target.shiftKey,
    target.scheduledMember,
    target.shiftLabel
  );
}

async function confirmDutyShiftByMeta(shiftDocId, dayName, shiftKey, scheduledMember, shiftLabel) {
  if (isConfirmingDutyShift || !shiftDocId) return;
  const existing = dutyConfirmationsMap[shiftDocId];
  if (existing && existing.status === 'confirmed') {
    showToast(`✅ مداومة «${scheduledMember}» في (${shiftLabel}) مؤكدة مسبقاً بالفعل.`);
    return;
  }

  const profileName = (DutyState.userProfile && DutyState.userProfile.fullName && DutyState.userProfile.fullName.trim())
    ? DutyState.userProfile.fullName.trim()
    : '';
  const confirmedBy = (scheduledMember && scheduledMember !== 'غير معيّن بعد' && scheduledMember !== 'عضو مداوم')
    ? (profileName && profileName !== scheduledMember ? `${scheduledMember} (بإشعار: ${profileName})` : scheduledMember)
    : (profileName || scheduledMember || 'المداوم المكلف');

  const payload = {
    shiftDocId,
    dateKey: shiftDocId.split('_')[0] || '',
    dayName,
    shiftKey,
    shiftLabel,
    scheduledMember,
    confirmedBy,
    status: 'confirmed',
    confirmedAtMs: Date.now(),
    updatedAtMs: Date.now()
  };

  isConfirmingDutyShift = true;
  dutyConfirmationsMap[shiftDocId] = { id: shiftDocId, ...payload };
  saveDutyConfirmations();
  renderDutyHomeHub();

  try {
    const db = getSharedFirestoreDb();
    if (db) {
      await db.collection('duty_confirmations').doc(shiftDocId).set({
        ...payload,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    }

    audio.playSuccessChime();
    showToast('✅ تم تأكيد المداومة وجاري إرسال الإشعار التلقائي إلى «نشطاء جسور 8»...');

    const tgMessage = `✅ <b>تأكيد حضور المداومة القادمة</b> 🏛️\n\n` +
      `👤 <b>المداوم(ة):</b> ${escapeHtml(confirmedBy)}\n` +
      `🗓️ <b>الموعد:</b> ${escapeHtml(shiftLabel)}\n` +
      `📌 <b>الحالة:</b> تم تأكيد المداومة والحضور في الموعد المحدد بإذن الله.\n\n` +
      `🌿 <i>بارك الله في انضباطكم وحرصكم على أمانة مقر نادي جسور.</i>`;

    const tgOk = await sendTelegramGroupNotification(tgMessage);
    if (tgOk) {
      showToast('✅ تم تأكيد المداومة وإبلاغ قناة «نُشَطَاء جُسُور |8|» بنجاح 📢');
    } else {
      showToast('✅ حُفظ تأكيد المداومة في التطبيق (تعذر الاتصال ببوت تيليجرام حالياً)');
    }
  } catch (err) {
    console.error('Confirm duty shift error:', err);
    showToast('✅ تم تأكيد المداومة محلياً.');
  } finally {
    isConfirmingDutyShift = false;
  }
}

async function unconfirmDutyShift(shiftDocId) {
  if (!shiftDocId) return;
  delete dutyConfirmationsMap[shiftDocId];
  saveDutyConfirmations();
  renderDutyHomeHub();
  const db = getSharedFirestoreDb();
  if (db) {
    try {
      await db.collection('duty_confirmations').doc(shiftDocId).delete();
    } catch (e) {}
  }
  audio.playCeramicClick();
  showToast('🔄 أُزيل تأكيد هذه المناوبة بنجاح.');
}

function openExcuseForNextShift() {
  const target = getNextShiftPayload();
  if (!target) {
    openNewTakafulModal();
    return;
  }
  openExcuseForShift(target.shiftDocId, target.shiftLabel, target.dayName, target.scheduledMember);
}

function openExcuseForShift(shiftDocId, shiftLabel, dayName, scheduledMember) {
  openNewTakafulModal({
    shiftDocId,
    shiftLabel,
    dayName,
    memberName: scheduledMember
  });
}

function updateTakafulSyncBadge(state) {
  const badge = document.getElementById('takafulSyncBadge');
  if (!badge) return;
  badge.classList.remove('synced', 'offline');
  if (state === 'synced') {
    badge.classList.add('synced');
    badge.textContent = '☁️ متزامن مع الجميع ✅';
  } else if (state === 'offline') {
    badge.classList.add('offline');
    badge.textContent = '📴 وضع محلي مؤقت';
  } else {
    badge.textContent = '☁️ جاري الاتصال...';
  }
}

function loadTakafulRequests() {
  const saved = localStorage.getItem(TAKAFUL_LOCAL_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        DutyState.takafulRequests = parsed;
      }
    } catch (e) {
      console.error(e);
    }
  }
}

function saveTakafulRequests() {
  localStorage.setItem(TAKAFUL_LOCAL_KEY, JSON.stringify(DutyState.takafulRequests || []));
}

function initTakafulCloudSync() {
  const db = getSharedFirestoreDb();
  if (!db) {
    updateTakafulSyncBadge('offline');
    return;
  }
  updateTakafulSyncBadge('syncing');
  if (takafulUnsub) takafulUnsub();
  takafulUnsub = db
    .collection('takaful_requests')
    .orderBy('createdAtMs', 'desc')
    .limit(40)
    .onSnapshot((snapshot) => {
      const cloudList = [];
      snapshot.forEach((doc) => {
        const d = doc.data() || {};
        cloudList.push({
          id: doc.id,
          shiftDocId: d.shiftDocId || '',
          name: d.name || 'أحد الرفاق المداومين',
          shift: d.shift || 'مداومة قادمة',
          day: d.day || 'مناوبة المقر',
          reason: d.reason || 'ظرف طارئ',
          claimed: Boolean(d.claimed),
          claimedBy: d.claimedBy || null,
          createdAtMs: Number(d.createdAtMs) || 0
        });
      });
      DutyState.takafulRequests = cloudList;
      saveTakafulRequests();
      renderTakafulList();
      updateTakafulSyncBadge('synced');
    }, (err) => {
      console.error('Firestore substitute snapshot error:', err);
      updateTakafulSyncBadge('offline');
    });
}

function renderTakafulList() {
  const container = document.getElementById('takafulListContainer');
  if (!container) return;
  container.innerHTML = '';

  if (!DutyState.takafulRequests || DutyState.takafulRequests.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; color: var(--ink-muted); font-size: 0.85rem; padding: 16px; background: var(--surface-soft); border: 1px dashed rgba(15, 123, 150, 0.35); border-radius: 14px;">
        لا توجد أي طلبات بدائل بانتظار التغطية حالياً، الجميع ملتزمون بمناوباتهم ولله الحمد. 🌿
      </div>
    `;
    return;
  }

  DutyState.takafulRequests.forEach((req, idx) => {
    const safeName = escapeHtml(req.name || 'أحد الرفاق المداومين');
    const safeDay = escapeHtml(req.day && req.day !== 'مداومة التكافل' ? req.day : 'مناوبة المقر');
    const safeShift = escapeHtml(req.shift || 'مداومة قادمة');
    const safeReason = escapeHtml(req.reason || 'ظرف طارئ');
    const safeClaimedBy = escapeHtml(req.claimedBy || 'أحد الرفاق الكرام');

    const card = document.createElement('div');
    card.className = 'takaful-card tap-glow';
    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <span style="font-family: var(--font-traditional); font-size: 1.2rem; font-weight: 700; color: var(--lapis-deep);">
          المداوم(ة): ${safeName}
        </span>
        <div style="display: flex; gap: 6px; align-items: center;">
          <span class="card-badge" style="background: #fef3c7; color: var(--gold-deep); border-color: var(--gold-antique);">
            ${safeDay}
          </span>
          <button type="button" onclick="deleteTakafulRequest(${idx})" class="takaful-delete-btn" title="حذف هذا الطلب">
            🗑️
          </button>
        </div>
      </div>
      <p style="font-size: 0.83rem; color: var(--ink-secondary); font-weight: 700; margin-bottom: 6px;">⏰ ${safeShift}</p>
      <p style="font-size: 0.86rem; color: var(--ink-primary); background: var(--surface-soft); border: 1px solid rgba(197, 143, 50, 0.3); padding: 8px 12px; border-radius: 12px; margin-bottom: 12px;">
        سبب العذر: ${safeReason}
      </p>
      ${req.claimed ? `
        <div style="text-align: center; color: var(--emerald-deep); font-weight: 800; font-size: 0.92rem; padding: 10px; background: var(--emerald-soft); border: 1px solid var(--emerald-garden); border-radius: 12px;">
          ✅ تم تأمين البديل: ${safeClaimedBy} (جزاه الله خيراً)
        </div>
      ` : `
        <button type="button" onclick="claimTakaful(${idx})" class="takaful-claim-btn tap-glow">
          أنا لها — أتطوّع كبديل لهذه المناوبة 🤝
        </button>
      `}
    `;
    container.appendChild(card);
  });
}

async function deleteTakafulRequest(idx) {
  const target = DutyState.takafulRequests[idx];
  if (!target) return;

  const db = getSharedFirestoreDb();
  if (target.shiftDocId && dutyConfirmationsMap[target.shiftDocId] && dutyConfirmationsMap[target.shiftDocId].status === 'excused') {
    delete dutyConfirmationsMap[target.shiftDocId];
    saveDutyConfirmations();
    renderDutyHomeHub();
    if (db) {
      db.collection('duty_confirmations').doc(target.shiftDocId).delete().catch(() => {});
    }
  }

  if (db && target.id && typeof target.id === 'string') {
    try {
      await db.collection('takaful_requests').doc(target.id).delete();
      audio.playCeramicClick();
      showToast('🗑️ تم حذف طلب البديل للجميع بنجاح.');
      return;
    } catch (err) {
      console.error('Firestore substitute delete error:', err);
      updateTakafulSyncBadge('offline');
    }
  }

  DutyState.takafulRequests.splice(idx, 1);
  saveTakafulRequests();
  audio.playCeramicClick();
  renderTakafulList();
  showToast('🗑️ تم حذف طلب البديل بنجاح.');
}

async function claimTakaful(idx) {
  const req = DutyState.takafulRequests[idx];
  if (!req || req.claimed) return;

  const claimedBy = (DutyState.userProfile && DutyState.userProfile.fullName && DutyState.userProfile.fullName.trim())
    ? DutyState.userProfile.fullName.trim()
    : 'أحد الرفاق الكرام';
  const claimedAtMs = Date.now();
  const db = getSharedFirestoreDb();

  if (req.shiftDocId) {
    const existing = dutyConfirmationsMap[req.shiftDocId] || { shiftDocId: req.shiftDocId };
    dutyConfirmationsMap[req.shiftDocId] = {
      ...existing,
      status: 'covered',
      coveredBy: claimedBy,
      coveredAtMs: claimedAtMs,
      updatedAtMs: claimedAtMs
    };
    saveDutyConfirmations();
    renderDutyHomeHub();
  }

  if (db && req.id && typeof req.id === 'string') {
    try {
      await db.collection('takaful_requests').doc(req.id).update({
        claimed: true,
        claimedBy: claimedBy,
        claimedAtMs: claimedAtMs
      });
      if (req.shiftDocId) {
        await db.collection('duty_confirmations').doc(req.shiftDocId).set({
          shiftDocId: req.shiftDocId,
          status: 'covered',
          coveredBy: claimedBy,
          coveredAtMs: claimedAtMs,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
      }
      updateTakafulSyncBadge('synced');
    } catch (err) {
      console.error('Firestore substitute claim error:', err);
      updateTakafulSyncBadge('offline');
      req.claimed = true;
      req.claimedBy = claimedBy;
      saveTakafulRequests();
      renderTakafulList();
    }
  } else {
    req.claimed = true;
    req.claimedBy = claimedBy;
    saveTakafulRequests();
    renderTakafulList();
  }

  audio.playSuccessChime();
  showToast(`🌟 جزاك الله خيراً! سجّلت كبديل لمناوبة ${req.name}، وأُرسل إشعار لرفاق المجموعة.`);

  const tgMessage = `🤝 <b>بشارة تأمين البديل | تمت تغطية المناوبة</b> 🕌\n\n` +
    `✅ تطوّع الأخ/الأخت: <b>${escapeHtml(claimedBy)}</b> لتغطية مناوبة الأخ/الأخت: <b>${escapeHtml(req.name)}</b> (${escapeHtml(req.shift)}).\n\n` +
    `🌿 <i>جزاه الله خيراً وجعل هذا الإيثار في ميزان حسناته ونفع به إخوانه ورواد النادي.</i>`;

  sendTelegramGroupNotification(tgMessage);
}

function openNewTakafulModal(ctx = null) {
  pendingExcuseShiftContext = ctx && ctx.shiftDocId ? ctx : null;
  const title = document.getElementById('modalShiftTitle');
  const body = document.getElementById('modalShiftBody');
  const prefillShift = ctx && ctx.shiftLabel ? escapeHtml(ctx.shiftLabel) : '';
  const profileName = (DutyState.userProfile && DutyState.userProfile.fullName && DutyState.userProfile.fullName.trim())
    ? DutyState.userProfile.fullName.trim()
    : '';
  const prefillMember = escapeHtml((ctx && ctx.memberName && ctx.memberName !== 'غير معيّن بعد') ? ctx.memberName : profileName);

  title.textContent = 'الاعتذار وطلب بديل للمداومة';
  body.innerHTML = `
    <label for="takafulMemberInput" style="display: block; font-size: 0.82rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 5px;">
      اسم المداوم(ة) المعتذر(ة):
    </label>
    <input type="text" id="takafulMemberInput" class="book-title-input" value="${prefillMember}" placeholder="اكتب الاسم الكريم...">
    <label for="takafulShiftInput" style="display: block; font-size: 0.82rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 5px;">
      الموعد أو الفترة المطلوب تغطيتها:
    </label>
    <input type="text" id="takafulShiftInput" class="book-title-input" value="${prefillShift}" placeholder="مثال: الأحد صباحاً / الخميس مساءً...">
    <label for="takafulReasonInput" style="display: block; font-size: 0.82rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 5px;">
      بيان سبب العذر باختصار:
    </label>
    <textarea id="takafulReasonInput" rows="3" class="book-title-input" placeholder="مثال: ظرف دراسي، امتحان، سفر، موعد طبي..."></textarea>
    <button type="button" onclick="submitTakafulRequest(); closeModal();" class="takaful-claim-btn" style="margin-top: 6px;">
      إرسال طلب البديل في التطبيق والتيليجرام 📢
    </button>
  `;
  openModal();
  const reasonEl = document.getElementById('takafulReasonInput');
  if (ctx && reasonEl) setTimeout(() => reasonEl.focus(), 60);
}

async function submitTakafulRequest() {
  if (isSubmittingTakaful) return;
  const memberInput = document.getElementById('takafulMemberInput');
  const shiftInput = document.getElementById('takafulShiftInput');
  const reasonInput = document.getElementById('takafulReasonInput');
  const ctx = pendingExcuseShiftContext;
  pendingExcuseShiftContext = null;

  const shiftText = (shiftInput && shiftInput.value.trim()) ? shiftInput.value.trim() : 'مداومة قادمة';
  const reason = (reasonInput && reasonInput.value.trim()) ? reasonInput.value.trim() : 'عذر طارئ';
  const profileName = (DutyState.userProfile && DutyState.userProfile.fullName && DutyState.userProfile.fullName.trim())
    ? DutyState.userProfile.fullName.trim()
    : '';
  const userName = (memberInput && memberInput.value.trim())
    ? memberInput.value.trim()
    : (profileName || 'أحد الرفاق المداومين');
  const dayLabel = (ctx && ctx.dayName) ? ctx.dayName : 'مناوبة المقر';
  const shiftDocId = (ctx && ctx.shiftDocId) ? ctx.shiftDocId : '';
  const createdAtMs = Date.now();

  isSubmittingTakaful = true;
  const db = getSharedFirestoreDb();

  if (shiftDocId) {
    dutyConfirmationsMap[shiftDocId] = {
      id: shiftDocId,
      shiftDocId,
      dayName: dayLabel,
      shiftLabel: shiftText,
      scheduledMember: userName,
      excuseReason: reason,
      status: 'excused',
      updatedAtMs: createdAtMs
    };
    saveDutyConfirmations();
    renderDutyHomeHub();
  }

  try {
    if (db) {
      await db.collection('takaful_requests').add({
        shiftDocId: shiftDocId,
        name: userName,
        shift: shiftText,
        day: dayLabel,
        reason: reason,
        claimed: false,
        claimedBy: null,
        createdAtMs: createdAtMs,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      if (shiftDocId) {
        await db.collection('duty_confirmations').doc(shiftDocId).set({
          shiftDocId,
          dayName: dayLabel,
          shiftLabel: shiftText,
          scheduledMember: userName,
          excuseReason: reason,
          status: 'excused',
          updatedAtMs: createdAtMs,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      }
      updateTakafulSyncBadge('synced');
    } else {
      DutyState.takafulRequests.unshift({
        id: createdAtMs,
        shiftDocId: shiftDocId,
        name: userName,
        shift: shiftText,
        day: dayLabel,
        reason: reason,
        claimed: false,
        claimedBy: null,
        createdAtMs: createdAtMs
      });
      saveTakafulRequests();
      renderTakafulList();
      updateTakafulSyncBadge('offline');
    }
  } catch (err) {
    console.error('Firestore substitute add error:', err);
    DutyState.takafulRequests.unshift({
      id: createdAtMs,
      shiftDocId: shiftDocId,
      name: userName,
      shift: shiftText,
      day: dayLabel,
      reason: reason,
      claimed: false,
      claimedBy: null,
      createdAtMs: createdAtMs
    });
    saveTakafulRequests();
    renderTakafulList();
    updateTakafulSyncBadge('offline');
  } finally {
    isSubmittingTakaful = false;
  }

  audio.playSuccessChime();
  showToast('📢 جاري نشر طلب البديل للجميع وبث الإشعار في مجموعة نشطاء جسور 8...');

  const tgMessage = `🚨 <b>نداء طلب بديل للمداومة | اعتذار عن مناوبة</b> 🕌\n\n` +
    `👤 <b>المداوم(ة):</b> ${escapeHtml(userName)}\n` +
    `⏰ <b>المناوبة المعنية:</b> ${escapeHtml(shiftText)}\n` +
    `📝 <b>بيان العذر:</b> ${escapeHtml(reason)}\n\n` +
    `🌿 <i>«والله في عون العبد ما كان العبد في عون أخيه»</i>\n` +
    `فمن تيسر له التطوع كبديل لتغطية هذه المناوبة فليتفضل بتأكيد ذلك عبر الواجهة الرئيسية للتطبيق أو التواصل المباشر.`;

  const success = await sendTelegramGroupNotification(tgMessage);

  if (success) {
    showToast('✅ نُشر طلب البديل في الواجهة الرئيسية وبُث إشعار لمجموعة «نُشَطَاء جُسُور |8|» 📢');
  } else {
    showToast('📢 نُشر طلب البديل في القائمة (تأكد من الاتصال لبثه في تيليجرام)');
  }
}

// ── 12. رسائل الزملاء المداومين (مزامنة سحابية لحظية بين جميع الأجهزة عبر Firestore) ──
const CAPSULES_LOCAL_KEY = 'joussour_duty_capsules_v3';
let capsulesUnsub = null;
let isSubmittingCapsule = false;

function updateCapsulesSyncBadge(state) {
  const badge = document.getElementById('capsulesSyncBadge');
  if (!badge) return;
  badge.classList.remove('synced', 'offline');
  if (state === 'synced') {
    badge.classList.add('synced');
    badge.textContent = '☁️ متزامن مع الجميع ✅';
  } else if (state === 'offline') {
    badge.classList.add('offline');
    badge.textContent = '📴 وضع محلي مؤقت';
  } else {
    badge.textContent = '☁️ جاري الاتصال...';
  }
}

function loadCapsules() {
  const saved = localStorage.getItem(CAPSULES_LOCAL_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        DutyState.capsules = parsed;
      }
    } catch (e) {
      console.error(e);
    }
  }
}

function saveCapsules() {
  localStorage.setItem(CAPSULES_LOCAL_KEY, JSON.stringify(DutyState.capsules || []));
}

function initCapsulesCloudSync() {
  const db = getSharedFirestoreDb();
  if (!db) {
    updateCapsulesSyncBadge('offline');
    return;
  }
  updateCapsulesSyncBadge('syncing');

  if (capsulesUnsub) capsulesUnsub();
  capsulesUnsub = db
    .collection('duty_capsules')
    .orderBy('createdAtMs', 'desc')
    .limit(40)
    .onSnapshot((snapshot) => {
      const cloudCapsules = [];
      snapshot.forEach((doc) => {
        const data = doc.data() || {};
        cloudCapsules.push({
          id: doc.id,
          author: data.author || 'عضو جسور',
          text: data.text || '',
          date: data.date || '',
          createdAtMs: Number(data.createdAtMs) || 0
        });
      });
      DutyState.capsules = cloudCapsules;
      saveCapsules();
      renderCapsules();
      updateCapsulesSyncBadge('synced');
    }, (err) => {
      console.error('Firestore capsules snapshot error:', err);
      updateCapsulesSyncBadge('offline');
    });
}

function renderCapsules() {
  const list = document.getElementById('capsulesListContainer');
  if (!list) return;
  list.innerHTML = '';

  if (!DutyState.capsules || DutyState.capsules.length === 0) {
    list.innerHTML = `
      <div style="text-align: center; color: var(--ink-muted); font-size: 0.85rem; padding: 14px; background: var(--surface-soft); border: 1px dashed rgba(197, 143, 50, 0.4); border-radius: 12px; margin-bottom: 8px;">
        لا توجد رسائل حالياً. كن أول من يترك نصيحة أو دعاءً لزميلك المداوم أو زميلتك المداومة 🌿
      </div>
    `;
    return;
  }

  DutyState.capsules.forEach((cap, idx) => {
    const safeAuthor = escapeHtml(cap.author || 'عضو جسور');
    const safeText = escapeHtml(cap.text || '');
    const safeDate = escapeHtml(cap.date || '');
    const item = document.createElement('div');
    item.className = 'capsule-card tap-glow';
    item.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
        <span style="font-weight: 800; color: var(--lapis-deep); font-size: 0.88rem;">💌 من: ${safeAuthor}</span>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-size: 0.72rem; color: var(--ink-muted);">${safeDate}</span>
          <button type="button" onclick="deleteCapsule(${idx})" class="capsule-delete-btn" title="حذف هذه الرسالة">
            🗑️
          </button>
        </div>
      </div>
      <p style="font-size: 0.85rem; color: var(--ink-primary); line-height: 1.55; margin: 0;">${safeText}</p>
    `;
    list.appendChild(item);
  });
}

async function deleteCapsule(idx) {
  const target = DutyState.capsules[idx];
  if (!target) return;

  const db = getSharedFirestoreDb();
  if (db && target.id) {
    try {
      await db.collection('duty_capsules').doc(target.id).delete();
      audio.playCeramicClick();
      showToast('🗑️ تم حذف الرسالة للجميع بنجاح.');
      return;
    } catch (err) {
      console.error('Firestore capsule delete error:', err);
      updateCapsulesSyncBadge('offline');
    }
  }

  DutyState.capsules.splice(idx, 1);
  saveCapsules();
  audio.playCeramicClick();
  renderCapsules();
  showToast('🗑️ تم حذف الرسالة محلياً.');
}

async function addNewCapsule() {
  if (isSubmittingCapsule) return;
  const textInput = document.getElementById('newCapsuleInput');
  const addBtn = document.getElementById('addCapsuleBtn');
  if (!textInput) return;

  const text = textInput.value.trim();
  if (!text) {
    showToast('⚠️ اكتب رسالتك للمداوم التالي أولاً');
    return;
  }

  const now = new Date();
  const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')} - ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const createdAtMs = now.getTime();
  const author = (DutyState.userProfile && DutyState.userProfile.fullName && DutyState.userProfile.fullName.trim())
    ? DutyState.userProfile.fullName.trim()
    : 'عضو جسور';

  isSubmittingCapsule = true;
  if (addBtn) {
    addBtn.disabled = true;
    addBtn.style.opacity = '0.65';
  }

  const db = getSharedFirestoreDb();
  try {
    if (db) {
      await db.collection('duty_capsules').add({
        author: author,
        text: text,
        date: dateStr,
        createdAtMs: createdAtMs,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      textInput.value = '';
      audio.playSuccessChime();
      updateCapsulesSyncBadge('synced');
      showToast('💌 تم إيداع رسالتك بنجاح وتظهر الآن في جميع التطبيقات!');
    } else {
      DutyState.capsules.unshift({ author, text, date: dateStr, createdAtMs });
      saveCapsules();
      renderCapsules();
      textInput.value = '';
      audio.playSuccessChime();
      updateCapsulesSyncBadge('offline');
      showToast('💌 حُفظت كبسولتك محلياً مؤقتاً.');
    }
  } catch (err) {
    console.error('Firestore capsule add error:', err);
    DutyState.capsules.unshift({ author, text, date: dateStr, createdAtMs });
    saveCapsules();
    renderCapsules();
    textInput.value = '';
    updateCapsulesSyncBadge('offline');
    showToast('⚠️ تعذّر الإرسال السحابي؛ حُفظت رسالتك محلياً مؤقتاً.');
  } finally {
    isSubmittingCapsule = false;
    if (addBtn) {
      addBtn.disabled = false;
      addBtn.style.opacity = '';
    }
  }
}

// ── 13. ميثاق النظافة وبصمة الإحسان ──
function confirmCleanlinessPledge() {
  audio.playSuccessChime();
  showToast('🌿 بارك الله فيك! تركتَ المحراب أبهى مما دخلته كما هو سمت المسلمين.');
}

// ── 14. روضة الأذكار التفاعلية بالنقر بحسب عدد كل ذكر ──
function renderFullAdhkar() {
  const morningContainer = document.getElementById('morningAdhkarList');
  const eveningContainer = document.getElementById('eveningAdhkarList');

  if (morningContainer) {
    morningContainer.innerHTML = '';
    AuthenticAdhkar.morning.forEach((item, idx) => {
      morningContainer.appendChild(createDhikrCard(item, idx, 'morning'));
    });
  }

  if (eveningContainer) {
    eveningContainer.innerHTML = '';
    AuthenticAdhkar.evening.forEach((item, idx) => {
      eveningContainer.appendChild(createDhikrCard(item, idx, 'evening'));
    });
  }
}

function createDhikrCard(item, idx, type) {
  const card = document.createElement('div');
  const progressKey = `${type}_${idx}`;
  const currentCount = DutyState.dhikrCounts[progressKey] || 0;
  const isDone = currentCount >= item.targetCount;

  card.className = `dhikr-card tap-glow ${isDone ? 'dhikr-done' : ''}`;
  card.id = `dhikrCard_${type}_${idx}`;

  const remaining = Math.max(0, item.targetCount - currentCount);

  card.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
      <span style="font-weight: 800; color: var(--sun-gold-bright); font-size: 1rem;">
        ${idx + 1}. ${item.title}
      </span>
      <div style="display: flex; gap: 8px; align-items: center;">
        <span class="dhikr-card-count">${item.countLabel}</span>
        <button class="dhikr-tap-action-btn ${isDone ? 'done' : ''}" id="dhikrBtn_${type}_${idx}" onclick="tapDhikr(event, '${type}', ${idx})">
          ${isDone ? 'تم بحمد الله ✅' : `انقر: باقي (${remaining}) 📿`}
        </button>
      </div>
    </div>
    <div class="dhikr-card-text" onclick="tapDhikr(event, '${type}', ${idx})">${item.text}</div>
    <div class="dhikr-card-virtue">✨ الفضل: ${item.virtue}</div>
  `;
  return card;
}

function tapDhikr(event, type, idx) {
  if (event) event.stopPropagation();

  const progressKey = `${type}_${idx}`;
  const item = AuthenticAdhkar[type][idx];
  let currentCount = DutyState.dhikrCounts[progressKey] || 0;

  if (currentCount >= item.targetCount) {
    // إذا كان مكتملاً ونقر مجدداً، يتم إعادة التصفير لمن أراد القراءة ثانية
    DutyState.dhikrCounts[progressKey] = 0;
    audio.playCeramicClick();
    updateDhikrCardUI(type, idx, item, 0);
    showToast(`🔄 تمت إعادة ضبط ذكر: ${item.title}`);
    return;
  }

  currentCount++;
  DutyState.dhikrCounts[progressKey] = currentCount;
  audio.playWaterDrop();

  if (navigator.vibrate) {
    navigator.vibrate(25);
  }

  const isDone = currentCount >= item.targetCount;
  updateDhikrCardUI(type, idx, item, currentCount);

  if (isDone) {
    audio.playSuccessChime();
    showToast(`✅ تم بحمد الله ذكر: ${item.title}`);
  }
}

function updateDhikrCardUI(type, idx, item, currentCount) {
  const card = document.getElementById(`dhikrCard_${type}_${idx}`);
  const btn = document.getElementById(`dhikrBtn_${type}_${idx}`);
  const isDone = currentCount >= item.targetCount;
  const remaining = Math.max(0, item.targetCount - currentCount);

  if (card) {
    if (isDone) {
      card.classList.add('dhikr-done');
    } else {
      card.classList.remove('dhikr-done');
    }
  }

  if (btn) {
    if (isDone) {
      btn.className = 'dhikr-tap-action-btn done';
      btn.textContent = 'تم بحمد الله ✅';
    } else {
      btn.className = 'dhikr-tap-action-btn';
      btn.textContent = `انقر: باقي (${remaining}) 📿`;
    }
  }
}

function incrementTasbih() {
  DutyState.tasbihCount++;
  const countEl = document.getElementById('tasbihCountEl');
  if (countEl) countEl.textContent = DutyState.tasbihCount;
  audio.playWaterDrop();

  if (navigator.vibrate) {
    navigator.vibrate(25);
  }
}

function resetTasbih() {
  DutyState.tasbihCount = 0;
  const countEl = document.getElementById('tasbihCountEl');
  if (countEl) countEl.textContent = 0;
  audio.playCeramicClick();
}

function switchAdhkarSubTab(subTabId) {
  audio.playCeramicClick();
  document.querySelectorAll('.adhkar-subtab-pane').forEach(p => p.style.display = 'none');
  const target = document.getElementById(subTabId);
  if (target) target.style.display = 'block';

  document.querySelectorAll('.adhkar-nav-pill').forEach(pill => {
    if (pill.getAttribute('data-subtab') === subTabId) {
      pill.classList.add('active');
    } else {
      pill.classList.remove('active');
    }
  });
}

// ── 15. نوافذ المودال والتوست ──
function openModal() {
  const modal = document.getElementById('shiftDetailsModal');
  if (modal) modal.classList.add('open');
}

function closeModal() {
  const modal = document.getElementById('shiftDetailsModal');
  if (modal) modal.classList.remove('open');
}

function showToast(message) {
  const toast = document.getElementById('inAppToast');
  if (toast) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }
}

function openReportReminderModal() {
  const modal = document.getElementById('shiftDetailsModal');
  const title = document.getElementById('modalShiftTitle');
  const body = document.getElementById('modalShiftBody');

  title.textContent = 'الحمد لله على التمام والفضل';

  let notesHtml = '';
  if (DutyState.quickNotes && DutyState.quickNotes.length > 0) {
    notesHtml = `
      <div style="background: var(--surface-soft); border: 1px dashed var(--turquoise-dome); border-radius: 12px; padding: 10px 12px; margin-bottom: 14px; text-align: right;">
        <div style="font-size: 0.82rem; font-weight: 800; color: var(--gold-deep); margin-bottom: 6px;">
          📋 ملاحظاتك ومواقفك المسجلة اليوم (${DutyState.quickNotes.length}):
        </div>
        <div style="max-height: 120px; overflow-y: auto; font-size: 0.78rem; color: var(--ink-primary); line-height: 1.5; margin-bottom: 8px;">
          ${DutyState.quickNotes.map(n => `<div style="margin-bottom: 4px;">• [${n.time}] ${escapeHtml(n.text)}</div>`).join('')}
        </div>
        <button onclick="copyAllQuickNotes()" class="quick-note-btn" style="width: 100%; padding: 6px; font-weight: bold;">
          نسخ جميع الملاحظات للتقرير 📋
        </button>
      </div>
    `;
  }

  body.innerHTML = `
    <p style="font-size: 0.95rem; color: var(--ink-secondary); margin-bottom: 14px; text-align: center; line-height: 1.6;">
      تقبل الله جهودك وبذلك! تفضل بالدخول إلى رابط موقع التقارير المعتمد لملء تقرير مناوبتك بنفسك:
    </p>
    ${notesHtml}
    <a href="https://mirazed001-rgb.github.io/josour-duty-reports/" target="_blank" class="takaful-claim-btn" style="display: block; text-align: center; text-decoration: none; margin-bottom: 10px;">
      الانتقال إلى موقع تقارير المداومة 📝
    </a>
    <button onclick="closeModal();" class="focus-btn focus-btn-notify" style="width: 100%;">
      سأملؤه لاحقاً
    </button>
  `;
  openModal();
}

// ── 16. إدارة تبويبات البروتوكولات وقوائم الدخول والخروج التفاعلية ──
const PROTOCOL_STORAGE_KEY = 'joussour_protocol_checks_v1';
const PROTOCOL_TOTALS = { entry: 4, exit: 5 };
let protocolChecksState = { date: '', entry: {}, exit: {} };

function getTodayProtocolKey() {
  const now = new Date();
  return (
    now.getFullYear() +
    '-' +
    String(now.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(now.getDate()).padStart(2, '0')
  );
}

function loadProtocolChecksState() {
  const today = getTodayProtocolKey();
  try {
    const raw = localStorage.getItem(PROTOCOL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.date === today) {
        protocolChecksState = {
          date: today,
          entry: parsed.entry || {},
          exit: parsed.exit || {}
        };
        return;
      }
    }
  } catch (e) {}
  protocolChecksState = { date: today, entry: {}, exit: {} };
}

function saveProtocolChecksState() {
  try {
    protocolChecksState.date = getTodayProtocolKey();
    localStorage.setItem(PROTOCOL_STORAGE_KEY, JSON.stringify(protocolChecksState));
  } catch (e) {}
}

function initProtocolChecklists() {
  loadProtocolChecksState();
  renderProtocolChecklist('entry');
  renderProtocolChecklist('exit');
}

function renderProtocolChecklist(type) {
  const total = PROTOCOL_TOTALS[type] || 0;
  const items = document.querySelectorAll(`.protocol-checklist-item[data-protocol="${type}"]`);
  let doneCount = 0;

  items.forEach((item) => {
    const idx = item.getAttribute('data-step');
    const isChecked = Boolean(protocolChecksState[type] && protocolChecksState[type][idx]);
    if (isChecked) {
      item.classList.add('checked');
      doneCount++;
    } else {
      item.classList.remove('checked');
    }
  });

  const progressText = document.getElementById(`${type}ProgressText`);
  if (progressText) {
    progressText.textContent = `تم إنجاز ${doneCount} من ${total}`;
  }

  const progressFill = document.getElementById(`${type}ProgressFill`);
  if (progressFill) {
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
    progressFill.style.width = `${pct}%`;
  }

  if (typeof updateTasksTabBadges === 'function') {
    updateTasksTabBadges();
  }
}

function toggleProtocolCheck(type, index) {
  loadProtocolChecksState();
  const key = String(index);
  if (!protocolChecksState[type]) protocolChecksState[type] = {};
  const nextVal = !Boolean(protocolChecksState[type][key]);
  protocolChecksState[type][key] = nextVal;
  saveProtocolChecksState();
  renderProtocolChecklist(type);
  if (type === 'exit' && typeof evaluateShiftEndingReminder === 'function') {
    evaluateShiftEndingReminder();
  }

  audio.playWaterDrop();
  if (navigator.vibrate) {
    navigator.vibrate(25);
  }

  const total = PROTOCOL_TOTALS[type] || 0;
  let doneCount = 0;
  for (let i = 0; i < total; i++) {
    if (protocolChecksState[type][String(i)]) doneCount++;
  }

  if (nextVal && doneCount === total) {
    audio.playSuccessChime();
    if (type === 'entry') {
      showToast('✨ أحسنت! أتممت جميع خطوات بروتوكول الدخول بنجاح 🌿');
    } else {
      showToast('✨ بارك الله فيك! أتممت جميع خطوات بروتوكول الخروج بنجاح 🌿');
    }
  }
}

function resetProtocolChecklist(type) {
  loadProtocolChecksState();
  protocolChecksState[type] = {};
  saveProtocolChecksState();
  renderProtocolChecklist(type);
  if (type === 'exit' && typeof evaluateShiftEndingReminder === 'function') {
    evaluateShiftEndingReminder();
  }
  audio.playCeramicClick();
  showToast('🔄 تم تصفير قائمة التحقق بنجاح');
}

function switchAdabSubTab(subTabId) {
  audio.playCeramicClick();
  document.querySelectorAll('.adab-subtab-pane').forEach((pane) => {
    pane.style.display = 'none';
  });
  const targetPane = document.getElementById(subTabId);
  if (targetPane) {
    targetPane.style.display = 'block';
  }

  document.querySelectorAll('.adab-nav-pill').forEach((pill) => {
    if (pill.getAttribute('data-adabtab') === subTabId) {
      pill.classList.add('active');
      if (pill.scrollIntoView) {
        pill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    } else {
      pill.classList.remove('active');
    }
  });
}

function openProtocolTab(subTabId) {
  if (subTabId === 'adab-subtab-entry' || subTabId === 'adab-subtab-exit') {
    switchScreen('screen-cockpit');
    switchTasksTab('tasks-pane-recurring');
    switchRecurringProto(subTabId === 'adab-subtab-entry' ? 'entry' : 'exit');
    scrollToHomeSection('dutyTasksHubCard');
    return;
  }
  switchScreen('screen-adab');
  switchAdabSubTab(subTabId);
}

// ── 17. خانة المهام (الشق الأول: المهام المستعجلة اليومية السحابية | الشق الثاني: المهام المتكررة) ──
const DAILY_TASKS_LOCAL_KEY = 'joussour_duty_daily_tasks_v1';
let dailyTasksList = [];
let dailyTasksUnsub = null;
let dailyTasksFilter = 'today';
let activeTasksTab = 'tasks-pane-urgent';
let activeRecurringProto = 'entry';
let isSubmittingDailyTask = false;

function switchTasksTab(paneId) {
  activeTasksTab = paneId;
  audio.playCeramicClick();
  document.querySelectorAll('.duty-tasks-pane').forEach((pane) => {
    pane.style.display = pane.id === paneId ? 'block' : 'none';
  });
  document.querySelectorAll('.duty-tasks-tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-taskstab') === paneId);
  });
}

function switchRecurringProto(type) {
  activeRecurringProto = type === 'exit' ? 'exit' : 'entry';
  audio.playCeramicClick();
  const targetId = activeRecurringProto === 'exit' ? 'rec-proto-exit' : 'rec-proto-entry';
  document.querySelectorAll('.recurring-proto-pane').forEach((pane) => {
    pane.style.display = pane.id === targetId ? 'block' : 'none';
  });
  document.querySelectorAll('.recurring-proto-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-recproto') === targetId);
  });
}

function setDailyTasksFilter(mode) {
  dailyTasksFilter = mode === 'all' ? 'all' : 'today';
  const todayBtn = document.getElementById('tasksFilterTodayBtn');
  const allBtn = document.getElementById('tasksFilterAllBtn');
  if (todayBtn) todayBtn.classList.toggle('active', dailyTasksFilter === 'today');
  if (allBtn) allBtn.classList.toggle('active', dailyTasksFilter === 'all');
  audio.playCeramicClick();
  renderDailyTasks();
}

function updateDailyTasksSyncBadge(state) {
  const badge = document.getElementById('dailyTasksSyncBadge');
  if (!badge) return;
  badge.classList.remove('synced', 'offline');
  if (state === 'synced') {
    badge.classList.add('synced');
    badge.textContent = '☁️ متزامن مع الجميع ✅';
  } else if (state === 'offline') {
    badge.classList.add('offline');
    badge.textContent = '📴 وضع محلي مؤقت';
  } else {
    badge.textContent = '☁️ جاري الاتصال...';
  }
}

function loadDailyTasksLocal() {
  try {
    const raw = localStorage.getItem(DAILY_TASKS_LOCAL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        dailyTasksList = parsed;
      }
    }
  } catch (e) {
    dailyTasksList = [];
  }
}

function saveDailyTasksLocal() {
  try {
    localStorage.setItem(DAILY_TASKS_LOCAL_KEY, JSON.stringify(dailyTasksList || []));
  } catch (e) {}
}

function initDailyTasksCloudSync() {
  const db = getSharedFirestoreDb();
  if (!db) {
    updateDailyTasksSyncBadge('offline');
    return;
  }
  updateDailyTasksSyncBadge('syncing');
  if (dailyTasksUnsub) dailyTasksUnsub();
  dailyTasksUnsub = db
    .collection('duty_daily_tasks')
    .orderBy('createdAtMs', 'desc')
    .limit(60)
    .onSnapshot((snapshot) => {
      const next = [];
      snapshot.forEach((doc) => {
        const d = doc.data() || {};
        next.push({
          id: doc.id,
          text: d.text || '',
          targetDate: d.targetDate || formatDateKey(new Date()),
          priority: d.priority === 'urgent' ? 'urgent' : 'today',
          shift: d.shift || 'all',
          authorName: d.authorName || 'أمينة المداومة',
          done: Boolean(d.done),
          doneBy: d.doneBy || null,
          doneAtMs: d.doneAtMs || null,
          createdAtMs: Number(d.createdAtMs) || 0
        });
      });
      dailyTasksList = next;
      saveDailyTasksLocal();
      renderDailyTasks();
      updateDailyTasksSyncBadge('synced');
      if (typeof evaluateShiftEndingReminder === 'function') evaluateShiftEndingReminder();
    }, (err) => {
      console.warn('Daily tasks snapshot warning:', err);
      updateDailyTasksSyncBadge('offline');
    });
}

function formatArabicDateLabel(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || 'اليوم';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const dayName = DUTY_ARABIC_DAYS[dt.getDay()] || '';
  const todayKey = formatDateKey(new Date());
  const suffix = isoDate === todayKey ? ' (اليوم)' : '';
  return `${dayName} ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}${suffix}`;
}

function updateTasksTabBadges() {
  const todayKey = formatDateKey(new Date());
  const pendingToday = (dailyTasksList || []).filter((t) => {
    if (t.done) return false;
    return t.targetDate === todayKey || (t.priority === 'urgent' && t.targetDate <= todayKey);
  }).length;
  const urgentBadge = document.getElementById('urgentTasksPendingBadge');
  if (urgentBadge) {
    urgentBadge.textContent = String(pendingToday);
  }

  const entryDone = Object.values((protocolChecksState && protocolChecksState.entry) || {}).filter(Boolean).length;
  const exitDone = Object.values((protocolChecksState && protocolChecksState.exit) || {}).filter(Boolean).length;
  const recBadge = document.getElementById('recurringTasksProgressBadge');
  if (recBadge) {
    recBadge.textContent = `${entryDone + exitDone}/9`;
  }
}

function renderDailyTasks() {
  const container = document.getElementById('dailyTasksListContainer');
  if (!container) return;
  updateTasksTabBadges();

  const todayKey = formatDateKey(new Date());
  const indexed = (dailyTasksList || []).map((task, idx) => ({ task, idx }));
  const filtered = indexed.filter(({ task }) => {
    if (dailyTasksFilter === 'all') return true;
    return task.targetDate === todayKey || (task.priority === 'urgent' && !task.done && task.targetDate <= todayKey);
  });

  filtered.sort((a, b) => {
    if (Boolean(a.task.done) !== Boolean(b.task.done)) return a.task.done ? 1 : -1;
    if (a.task.priority !== b.task.priority) return a.task.priority === 'urgent' ? -1 : 1;
    return (b.task.createdAtMs || 0) - (a.task.createdAtMs || 0);
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; color: var(--ink-muted); font-size: 0.82rem; padding: 14px; background: var(--surface-soft); border: 1px dashed rgba(15, 123, 150, 0.35); border-radius: 13px;">
        ${dailyTasksFilter === 'today'
          ? 'لا توجد مهام مستعجلة أو خاصة مسجّلة لهذا اليوم حالياً؛ يمكنكِ إضافة مهمة جديدة بالضغط على الزر أعلاه 🌿'
          : 'سجل المهام الخاصة بالأيام فارغ حالياً 🌿'}
      </div>
    `;
    return;
  }

  const shiftNames = { all: 'كل المناوبات', morning: 'الفترة الصباحية', evening: 'الفترة المسائية' };
  container.innerHTML = filtered.map(({ task, idx }) => {
    const isUrgent = task.priority === 'urgent';
    const cardStateCls = task.done ? 'is-done' : (isUrgent ? 'is-urgent' : 'is-today');
    const badgeCls = task.done ? 'done' : (isUrgent ? 'urgent' : 'today');
    const badgeText = task.done ? '✅ منجزة' : (isUrgent ? '🔴 مستعجلة' : '📌 مهمة اليوم');
    const dateLabel = formatArabicDateLabel(task.targetDate);
    const shiftLabel = shiftNames[task.shift] || 'كل المناوبات';
    return `
      <div class="daily-task-card ${cardStateCls}">
        <div class="daily-task-head">
          <span class="daily-task-priority-badge ${badgeCls}">${badgeText}</span>
          <span style="font-size: 0.71rem; font-weight: 800; color: var(--ink-muted);">🗓️ ${escapeHtml(dateLabel)}</span>
        </div>
        <div class="daily-task-title">${escapeHtml(task.text)}</div>
        <div class="daily-task-meta">
          <span>⏰ ${escapeHtml(shiftLabel)}</span>
          <span>✍️ ${escapeHtml(task.authorName || 'أمينة المداومة')}</span>
          ${task.done && task.doneBy ? `<span>✅ أنجزها: ${escapeHtml(task.doneBy)}</span>` : ''}
        </div>
        <div class="daily-task-actions">
          <button type="button" class="daily-task-check-btn ${task.done ? 'is-done' : ''} tap-glow" onclick="toggleDailyTaskDone(${idx})">
            ${task.done ? '✓ مُنجزة (إلغاء)' : '✅ إتمام المهمة'}
          </button>
          <button type="button" class="daily-task-delete-btn tap-glow" onclick="deleteDailyTask(${idx})" title="حذف المهمة">
            🗑️ حذف
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function openAddDailyTaskModal() {
  const title = document.getElementById('modalShiftTitle');
  const body = document.getElementById('modalShiftBody');
  const todayIso = formatDateKey(new Date());
  const profileName = (DutyState.userProfile && DutyState.userProfile.fullName && DutyState.userProfile.fullName.trim())
    ? DutyState.userProfile.fullName.trim()
    : '';
  const defaultAuthor = profileName ? `${profileName} (أمينة المداومة)` : 'أمينة المداومة';

  title.textContent = 'إضافة مهمة يومية أو مستعجلة';
  body.innerHTML = `
    <label for="dailyTaskTextInput" style="display: block; font-size: 0.82rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 5px;">
      نص المهمة المطلوب إنجازها:
    </label>
    <textarea id="dailyTaskTextInput" rows="3" class="book-title-input" placeholder="مثال: استلام طلبات الأعضاء، فحص الميكروفون قبل الندوة، تسليم مفاتيح القاعة..."></textarea>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 4px;">
      <div>
        <label for="dailyTaskDateInput" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
          تاريخ اليوم المعني:
        </label>
        <input type="date" id="dailyTaskDateInput" class="book-title-input" value="${todayIso}">
      </div>
      <div>
        <label for="dailyTaskPrioritySelect" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
          تصنيف المهمة:
        </label>
        <select id="dailyTaskPrioritySelect" class="book-title-input">
          <option value="urgent">🔴 مهمة مستعجلة</option>
          <option value="today" selected>📌 خاصة بذلك اليوم</option>
        </select>
      </div>
    </div>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
      <div>
        <label for="dailyTaskShiftSelect" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
          الفترة المستهدفة:
        </label>
        <select id="dailyTaskShiftSelect" class="book-title-input">
          <option value="all" selected>كل المناوبات</option>
          <option value="morning">الفترة الصباحية</option>
          <option value="evening">الفترة المسائية</option>
        </select>
      </div>
      <div>
        <label for="dailyTaskAuthorInput" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
          المُكلّفة بالمهمة:
        </label>
        <input type="text" id="dailyTaskAuthorInput" class="book-title-input" value="${escapeHtml(defaultAuthor)}">
      </div>
    </div>
    <p style="font-size: 0.74rem; color: var(--turquoise-dome); font-weight: 700; margin: 4px 0 10px;">
      📢 تُرسل هذه المهمة تلقائياً فور حفظها إلى مجموعة «نُشَطَاء جُسُور |8|».
    </p>
    <button type="button" onclick="submitDailyTask()" class="takaful-claim-btn" style="margin-top: 2px;">
      💾 حفظ المهمة وإرسالها تلقائياً لـ «نشطاء جسور 8» 📢
    </button>
  `;
  openModal();
  const textEl = document.getElementById('dailyTaskTextInput');
  if (textEl) setTimeout(() => textEl.focus(), 60);
}

async function submitDailyTask() {
  if (isSubmittingDailyTask) return;
  const textEl = document.getElementById('dailyTaskTextInput');
  const dateEl = document.getElementById('dailyTaskDateInput');
  const prioEl = document.getElementById('dailyTaskPrioritySelect');
  const shiftEl = document.getElementById('dailyTaskShiftSelect');
  const authorEl = document.getElementById('dailyTaskAuthorInput');

  const text = textEl ? textEl.value.trim() : '';
  if (!text) {
    showToast('⚠️ يرجى كتابة نص المهمة أولاً.');
    if (textEl) textEl.focus();
    return;
  }

  const targetDate = (dateEl && dateEl.value) ? dateEl.value : formatDateKey(new Date());
  const priority = (prioEl && prioEl.value === 'urgent') ? 'urgent' : 'today';
  const shift = (shiftEl && shiftEl.value) ? shiftEl.value : 'all';
  const authorName = (authorEl && authorEl.value.trim()) ? authorEl.value.trim() : 'أمينة المداومة';
  const createdAtMs = Date.now();

  isSubmittingDailyTask = true;
  closeModal();
  const db = getSharedFirestoreDb();

  const payload = {
    text,
    targetDate,
    priority,
    shift,
    authorName,
    done: false,
    doneBy: null,
    doneAtMs: null,
    createdAtMs
  };

  try {
    if (db) {
      await db.collection('duty_daily_tasks').add({
        ...payload,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      updateDailyTasksSyncBadge('synced');
    } else {
      dailyTasksList.unshift({ id: createdAtMs, ...payload });
      saveDailyTasksLocal();
      renderDailyTasks();
      updateDailyTasksSyncBadge('offline');
    }
  } catch (err) {
    console.warn('Add daily task error:', err);
    dailyTasksList.unshift({ id: createdAtMs, ...payload });
    saveDailyTasksLocal();
    renderDailyTasks();
    updateDailyTasksSyncBadge('offline');
  } finally {
    isSubmittingDailyTask = false;
  }

  audio.playSuccessChime();
  const shiftNames = { all: 'كل المناوبات', morning: 'الفترة الصباحية', evening: 'الفترة المسائية' };
  const prioLabel = priority === 'urgent' ? '🔴 مهمة مستعجلة' : '📌 مهمة يومية خاصة';
  const tgMsg = `${prioLabel} 🏛️\n\n` +
    `📝 <b>المهمة:</b> ${escapeHtml(text)}\n` +
    `🗓️ <b>اليوم:</b> ${escapeHtml(formatArabicDateLabel(targetDate))}\n` +
    `⏰ <b>الفترة:</b> ${escapeHtml(shiftNames[shift] || 'كل المناوبات')}\n` +
    `✍️ <b>من طرف:</b> ${escapeHtml(authorName)}\n\n` +
    `🌿 <i>تظهر تفاصيل المهمة في «خانة المهام» بالواجهة الرئيسية للتطبيق.</i>`;

  const tgOk = await sendTelegramGroupNotification(tgMsg);
  if (tgOk) {
    showToast('📌 حُفظت المهمة وأُرسلت تلقائياً إلى «نُشَطَاء جُسُور |8|» 📢');
  } else {
    showToast('📌 تم حفظ المهمة وإظهارها للمداومين بنجاح.');
  }
  if (typeof evaluateShiftEndingReminder === 'function') evaluateShiftEndingReminder();
}

async function toggleDailyTaskDone(idx) {
  const task = dailyTasksList[idx];
  if (!task) return;
  const nextDone = !Boolean(task.done);
  const actor = (DutyState.userProfile && DutyState.userProfile.fullName && DutyState.userProfile.fullName.trim())
    ? DutyState.userProfile.fullName.trim()
    : 'أحد الرفاق المداومين';
  const doneAtMs = nextDone ? Date.now() : null;
  const db = getSharedFirestoreDb();

  task.done = nextDone;
  task.doneBy = nextDone ? actor : null;
  task.doneAtMs = doneAtMs;
  saveDailyTasksLocal();
  renderDailyTasks();

  if (db && task.id && typeof task.id === 'string') {
    try {
      await db.collection('duty_daily_tasks').doc(task.id).update({
        done: nextDone,
        doneBy: nextDone ? actor : null,
        doneAtMs
      });
      updateDailyTasksSyncBadge('synced');
    } catch (e) {
      updateDailyTasksSyncBadge('offline');
    }
  }

  if (nextDone) {
    audio.playSuccessChime();
    const now = new Date();
    const timeNow = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const tgDoneMsg = `✅ <b>إتمام مهمة مداومة بنجاح</b> 🏛️\n\n` +
      `📝 <b>المهمة:</b> ${escapeHtml(task.text || '')}\n` +
      `🗓️ <b>التاريخ:</b> ${escapeHtml(formatArabicDateLabel(task.targetDate))}\n` +
      `👤 <b>أنجزها المداوم(ة):</b> ${escapeHtml(actor)}\n` +
      `⏰ <b>وقت الإنجاز:</b> ${timeNow}\n\n` +
      `🌿 <i>تقبّل الله سعيكم وبارك في انضباطكم لخدمة المقر.</i>`;
    const tgOk = await sendTelegramGroupNotification(tgDoneMsg);
    showToast(tgOk
      ? '✅ أُنجزت المهمة وأُبلغت مجموعة «نُشَطَاء جُسُور |8|» تلقائياً 📢'
      : '✅ أُنجزت المهمة! بارك الله في همتك.');
  } else {
    audio.playCeramicClick();
    showToast('🔄 أُعيد فتح المهمة.');
  }
  if (typeof evaluateShiftEndingReminder === 'function') evaluateShiftEndingReminder();
}

async function deleteDailyTask(idx) {
  const target = dailyTasksList[idx];
  if (!target) return;
  const db = getSharedFirestoreDb();

  if (db && target.id && typeof target.id === 'string') {
    try {
      await db.collection('duty_daily_tasks').doc(target.id).delete();
      audio.playCeramicClick();
      showToast('🗑️ تم حذف المهمة للجميع بنجاح.');
      return;
    } catch (e) {
      updateDailyTasksSyncBadge('offline');
    }
  }

  dailyTasksList.splice(idx, 1);
  saveDailyTasksLocal();
  renderDailyTasks();
  audio.playCeramicClick();
  showToast('🗑️ تم حذف المهمة بنجاح.');
}

// ── 18. خانة المجالس العلمية في مقر النادي (العدّ التنازلي + المنشط + التكامل) ──
const MAJALIS_LOCAL_KEY = 'joussour_club_majalis_v1';
let clubMajalisList = [];
let majalisUnsub = null;
let isSubmittingMajlis = false;
let editingMajlisId = null;
let currentSpotlightMajlisOcc = null;

function updateMajalisSyncBadge(state) {
  const badge = document.getElementById('majalisSyncBadge');
  if (!badge) return;
  badge.classList.remove('synced', 'offline');
  if (state === 'synced') {
    badge.classList.add('synced');
    badge.textContent = '☁️ متزامن مع الجميع ✅';
  } else if (state === 'offline') {
    badge.classList.add('offline');
    badge.textContent = '📴 وضع محلي مؤقت';
  } else {
    badge.textContent = '☁️ جاري الاتصال...';
  }
}

function loadMajalisLocal() {
  try {
    const raw = localStorage.getItem(MAJALIS_LOCAL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        clubMajalisList = parsed;
      }
    }
  } catch (e) {
    clubMajalisList = [];
  }
}

function saveMajalisLocal() {
  try {
    localStorage.setItem(MAJALIS_LOCAL_KEY, JSON.stringify(clubMajalisList || []));
  } catch (e) {}
}

function initMajalisCloudSync() {
  const db = getSharedFirestoreDb();
  if (!db) {
    updateMajalisSyncBadge('offline');
    return;
  }
  updateMajalisSyncBadge('syncing');
  if (majalisUnsub) majalisUnsub();
  majalisUnsub = db
    .collection('club_majalis')
    .orderBy('createdAtMs', 'desc')
    .limit(40)
    .onSnapshot((snapshot) => {
      const next = [];
      snapshot.forEach((doc) => {
        const d = doc.data() || {};
        next.push({
          id: doc.id,
          title: d.title || 'مجلس علمي',
          hostName: d.hostName || 'منشط المجلس',
          hostUsername: String(d.hostUsername || '').trim().replace(/^@/, ''),
          scheduleType: d.scheduleType === 'once' ? 'once' : 'weekly',
          dayName: d.dayName || 'السبت',
          targetDate: d.targetDate || formatDateKey(new Date()),
          startTime: d.startTime || '13:00',
          durationMins: Number(d.durationMins) || 90,
          location: d.location || 'مقر نادي جسور',
          prepNotes: d.prepNotes || '',
          roomReadyDate: d.roomReadyDate || '',
          roomReadyBy: d.roomReadyBy || '',
          roomReadyAtMs: d.roomReadyAtMs || null,
          createdAtMs: Number(d.createdAtMs) || 0
        });
      });
      clubMajalisList = next;
      saveMajalisLocal();
      renderMajalisHub();
      updateMajalisSyncBadge('synced');
    }, (err) => {
      console.warn('Majalis snapshot warning:', err);
      updateMajalisSyncBadge('offline');
    });
}

function computeMajlisOccurrence(majlis, now = new Date()) {
  const timeParts = String(majlis.startTime || '13:00').split(':').map(Number);
  const hh = Number.isFinite(timeParts[0]) ? timeParts[0] : 13;
  const mm = Number.isFinite(timeParts[1]) ? timeParts[1] : 0;
  const durationMins = Math.max(15, Number(majlis.durationMins) || 90);

  let start = null;
  let end = null;
  let isPast = false;

  if (majlis.scheduleType === 'once' && /^\d{4}-\d{2}-\d{2}$/.test(majlis.targetDate || '')) {
    const [y, m, d] = majlis.targetDate.split('-').map(Number);
    start = new Date(y, m - 1, d, hh, mm, 0, 0);
    end = new Date(start.getTime() + durationMins * 60000);
    if (now >= end) {
      isPast = true;
    }
  } else {
    const targetDayIdx = DUTY_ARABIC_DAYS.indexOf(majlis.dayName || 'السبت');
    const safeDayIdx = targetDayIdx >= 0 ? targetDayIdx : 6;
    let diff = safeDayIdx - now.getDay();
    if (diff < 0) diff += 7;
    start = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff, hh, mm, 0, 0);
    end = new Date(start.getTime() + durationMins * 60000);
    if (now >= end) {
      start.setDate(start.getDate() + 7);
      end = new Date(start.getTime() + durationMins * 60000);
    }
  }

  const isLiveNow = Boolean(!isPast && now >= start && now < end);
  const pickupDate = new Date(start.getTime() - 30 * 60000);
  const isPickupWindow = Boolean(!isPast && !isLiveNow && now >= pickupDate && now < start);
  const msUntilStart = isPast ? Number.POSITIVE_INFINITY : Math.max(0, start.getTime() - now.getTime());
  const msUntilPickup = isPast ? Number.POSITIVE_INFINITY : Math.max(0, pickupDate.getTime() - now.getTime());
  const msUntilEnd = isPast ? 0 : Math.max(0, end.getTime() - now.getTime());

  return {
    majlis,
    occurrenceDate: start,
    occurrenceEndDate: end,
    pickupDate,
    occDateKey: formatDateKey(start),
    isLiveNow,
    isPickupWindow,
    isPast,
    msUntilStart,
    msUntilPickup,
    msUntilEnd
  };
}

function formatCountdownArabic(ms) {
  const totalSecs = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSecs / 86400);
  const hours = Math.floor((totalSecs % 86400) / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;
  if (days > 0) {
    const dayWord = days === 1 ? 'يوم' : (days === 2 ? 'يومان' : 'أيام');
    return `متبقي: ${days} ${dayWord} و ${hours} ساعة و ${String(mins).padStart(2, '0')} دقيقة`;
  }
  return `متبقي: ${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')} (س : د : ث)`;
}

function updateMajalisCountdownTick() {
  const startEl = document.getElementById('nextMajlisCountdown');
  const pickupEl = document.getElementById('nextMajlisPickupCountdown');
  const pickupBoxEl = document.getElementById('nextMajlisPickupBox');
  if (!startEl || !currentSpotlightMajlisOcc) return;

  const now = new Date();
  const occ = currentSpotlightMajlisOcc;
  if (!occ.isLiveNow && now >= occ.occurrenceDate) {
    renderMajalisHub();
    return;
  }
  if (!occ.isLiveNow && !occ.isPickupWindow && now >= occ.pickupDate) {
    renderMajalisHub();
    return;
  }
  if (occ.isLiveNow && now >= occ.occurrenceEndDate) {
    renderMajalisHub();
    return;
  }

  if (occ.isLiveNow) {
    startEl.textContent = `منعقد الآن في المقر • يتبقى للختام ${formatCountdownArabic(Math.max(0, occ.occurrenceEndDate.getTime() - now.getTime())).replace('متبقي: ', '')}`;
    if (pickupEl) pickupEl.textContent = 'بدأ المجلس العلمي الآن (انتهى موعد تسليم المعدات)';
    if (pickupBoxEl) pickupBoxEl.classList.remove('is-pickup-now');
  } else {
    const msLeftStart = Math.max(0, occ.occurrenceDate.getTime() - now.getTime());
    startEl.textContent = formatCountdownArabic(msLeftStart);
    if (pickupEl) {
      if (now >= occ.pickupDate) {
        pickupEl.textContent = `🔔 حان وقت مجيء المنشط لأخذ المعدات الآن! (${formatCountdownArabic(msLeftStart).replace('متبقي: ', 'للبدء ')})`;
        if (pickupBoxEl) pickupBoxEl.classList.add('is-pickup-now');
      } else {
        pickupEl.textContent = formatCountdownArabic(Math.max(0, occ.pickupDate.getTime() - now.getTime()));
        if (pickupBoxEl) pickupBoxEl.classList.remove('is-pickup-now');
      }
    }
  }
}

function renderMajalisHub() {
  const spotlight = document.getElementById('nextMajlisSpotlight');
  const listEl = document.getElementById('majalisListContainer');
  if (!spotlight || !listEl) return;

  const now = new Date();
  const computed = (clubMajalisList || []).map((m) => computeMajlisOccurrence(m, now));

  if (computed.length === 0) {
    currentSpotlightMajlisOcc = null;
    spotlight.className = 'majalis-spotlight is-empty';
    spotlight.innerHTML = `
      <div id="majalisEmptyNotice" class="majalis-empty-notice">
        <div class="majalis-empty-icon">📋</div>
        <div class="majalis-empty-title">جدول المجالس العلمية قيد الإعداد</div>
        <div class="majalis-empty-sub">لم يُضَف جدول المجالس بعد — بمجرد برمجة المجالس وإضافتها سيظهر هنا العدّ التنازلي لبدء المجلس، والعدّ التنازلي لإتيان المنشط لأخذ المعدات (قبل النشاط بـ 30 دقيقة)، وقائمة المعدات المطلوبة تلقائياً.</div>
      </div>
    `;
    listEl.innerHTML = '';
    return;
  }

  const upcoming = computed
    .filter((c) => !c.isPast)
    .sort((a, b) => {
      if (a.isLiveNow !== b.isLiveNow) return a.isLiveNow ? -1 : 1;
      return a.msUntilStart - b.msUntilStart;
    });

  const targetOcc = upcoming[0] || computed[0];
  currentSpotlightMajlisOcc = targetOcc.isPast ? null : targetOcc;
  const m = targetOcc.majlis;
  const occDayName = DUTY_ARABIC_DAYS[targetOcc.occurrenceDate.getDay()] || m.dayName;
  const occDateStr = formatDisplayDateShort(targetOcc.occurrenceDate);
  const pickupHHMM = `${String(targetOcc.pickupDate.getHours()).padStart(2, '0')}:${String(targetOcc.pickupDate.getMinutes()).padStart(2, '0')}`;
  const isRoomReady = Boolean(m.roomReadyDate && m.roomReadyDate === targetOcc.occDateKey);

  spotlight.className = `majalis-spotlight ${targetOcc.isLiveNow ? 'is-live-now' : 'is-active'}`;
  const countdownText = targetOcc.isPast
    ? 'انتهى موعد هذا المجلس المجدول'
    : (targetOcc.isLiveNow
      ? `منعقد الآن في المقر • يتبقى للختام ${formatCountdownArabic(targetOcc.msUntilEnd).replace('متبقي: ', '')}`
      : formatCountdownArabic(targetOcc.msUntilStart));

  const pickupText = targetOcc.isPast
    ? 'انتهى موعد هذا المجلس'
    : (targetOcc.isLiveNow
      ? 'بدأ المجلس العلمي الآن (انتهى موعد تسليم المعدات)'
      : (targetOcc.isPickupWindow
        ? `🔔 حان وقت مجيء المنشط لأخذ المعدات الآن! (${formatCountdownArabic(targetOcc.msUntilStart).replace('متبقي: ', 'للبدء ')})`
        : formatCountdownArabic(targetOcc.msUntilPickup)));

  spotlight.innerHTML = `
    <div class="majlis-spotlight-head">
      <span class="majlis-spotlight-kicker">${targetOcc.isLiveNow ? '🟢 المجلس منعقد الآن' : (targetOcc.isPast ? '📌 آخر مجلس مسجّل' : '⏳ المجلس العلمي القادم')}</span>
      <span class="duty-status-pill ${m.scheduleType === 'weekly' ? 'is-covered' : 'is-pending'}">${m.scheduleType === 'weekly' ? 'أسبوعي متكرر' : 'موعد محدد'}</span>
    </div>
    <div class="majlis-spotlight-title">${escapeHtml(m.title)}</div>
    <div class="majlis-countdown-grid">
      <div id="nextMajlisPickupBox" class="majlis-pickup-box ${targetOcc.isPickupWindow ? 'is-pickup-now' : ''}">
        <span class="majlis-countdown-label">🎒 كم بقي لإتيان المنشط لأخذ المعدات؟ (الساعة ${pickupHHMM} • قبل النشاط بـ 30 د)</span>
        <span id="nextMajlisPickupCountdown" class="majlis-countdown-digits">${escapeHtml(pickupText)}</span>
      </div>
      <div class="majlis-countdown-box">
        <span class="majlis-countdown-label">${targetOcc.isLiveNow ? 'التوقيت المباشر للجلسة' : '⏳ كم بقي لبدء المجلس العلمي؟'}</span>
        <span id="nextMajlisCountdown" class="majlis-countdown-digits">${escapeHtml(countdownText)}</span>
      </div>
    </div>
    <div class="majlis-host-row">
      <span>🎙️ المنشط(ة): <strong>${escapeHtml(m.hostName)}</strong></span>
      ${m.hostUsername ? `<a href="https://t.me/${encodeURIComponent(m.hostUsername)}" target="_blank" class="duty-tg-chip">@${escapeHtml(m.hostUsername)}</a>` : ''}
    </div>
    <div class="majlis-time-row">
      🗓️ ${escapeHtml(occDayName)} (${occDateStr}) • ⏰ الساعة ${escapeHtml(m.startTime)} (${Number(m.durationMins) || 90} د) • 📍 ${escapeHtml(m.location || 'مقر نادي جسور')}
    </div>
    <div class="majlis-coord-box">
      <div class="majlis-coord-note">
        🎒 <strong>معدات المنشط التي يجهزها المداوم:</strong> ${escapeHtml(m.prepNotes || 'تجهيز السبورة والعتاد الصوتي والمصاحف والكراسي قبل حضور المنشط.')}
      </div>
      <button type="button" class="majlis-ready-btn ${isRoomReady ? 'is-ready' : ''} tap-glow" onclick="toggleMajlisRoomReady('${escapeHtml(String(m.id))}', '${escapeHtml(targetOcc.occDateKey)}')">
        ${isRoomReady
          ? `✅ معدات المنشط جاهزة للتسليم (${escapeHtml(m.roomReadyBy || 'المداوم')})`
          : '🎒 تأكيد تجهيز معدات المنشط'}
      </button>
    </div>
  `;

  listEl.innerHTML = computed.map((item) => {
    const itemM = item.majlis;
    const itemDay = DUTY_ARABIC_DAYS[item.occurrenceDate.getDay()] || itemM.dayName;
    const itemDate = formatDisplayDateShort(item.occurrenceDate);
    return `
      <div class="majlis-list-item">
        <div class="majlis-item-top">
          <span class="majlis-item-title">${escapeHtml(itemM.title)}</span>
          <span class="duty-status-pill ${item.isLiveNow ? 'is-live' : (item.isPast ? 'is-off' : 'is-covered')}">
            ${item.isLiveNow ? 'جاري الآن' : (item.isPast ? 'منتهٍ' : `${itemDay} ${itemM.startTime}`)}
          </span>
        </div>
        <div class="majlis-item-meta">
          🎙️ المنشط: <strong>${escapeHtml(itemM.hostName)}</strong>${itemM.hostUsername ? ` (@${escapeHtml(itemM.hostUsername)})` : ''} • 🗓️ ${escapeHtml(itemDay)} (${itemDate}) • 📍 ${escapeHtml(itemM.location || 'مقر نادي جسور')}
        </div>
        <div class="majlis-item-actions">
          <button type="button" class="majlis-item-btn tap-glow" onclick="openAddMajlisModal('${escapeHtml(String(itemM.id))}')">✏️ تعديل</button>
          <button type="button" class="majlis-item-btn is-danger tap-glow" onclick="deleteMajlis('${escapeHtml(String(itemM.id))}')">🗑️ حذف</button>
        </div>
      </div>
    `;
  }).join('');
}

function toggleMajlisTypeFields() {
  const typeEl = document.getElementById('majlisTypeSelect');
  const weeklyWrap = document.getElementById('majlisWeeklyDayWrap');
  const onceWrap = document.getElementById('majlisOnceDateWrap');
  if (!typeEl || !weeklyWrap || !onceWrap) return;
  const isOnce = typeEl.value === 'once';
  weeklyWrap.style.display = isOnce ? 'none' : 'block';
  onceWrap.style.display = isOnce ? 'block' : 'none';
}

function openAddMajlisModal(editId = null) {
  editingMajlisId = editId || null;
  const existing = editId ? (clubMajalisList || []).find((m) => String(m.id) === String(editId)) : null;

  const title = document.getElementById('modalShiftTitle');
  const body = document.getElementById('modalShiftBody');
  const todayIso = formatDateKey(new Date());
  const scheduleType = existing ? existing.scheduleType : 'weekly';
  const dayOptions = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة']
    .map((d) => `<option value="${d}" ${(existing && existing.dayName === d) ? 'selected' : ''}>${d}</option>`)
    .join('');

  title.textContent = existing ? 'تعديل بيانات المجلس العلمي' : 'إضافة مجلس علمي في المقر';
  body.innerHTML = `
    <label for="majlisTitleInput" style="display: block; font-size: 0.8rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
      عنوان المجلس العلمي / الدارسة:
    </label>
    <input type="text" id="majlisTitleInput" class="book-title-input" value="${escapeHtml(existing ? existing.title : '')}" placeholder="مثال: مجلس مدارسة العقيدة / تلاوة وتدبر...">
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
      <div>
        <label for="majlisHostNameInput" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
          اسم المنشط(ة):
        </label>
        <input type="text" id="majlisHostNameInput" class="book-title-input" value="${escapeHtml(existing ? existing.hostName : '')}" placeholder="الاسم الكريم للمنشط">
      </div>
      <div>
        <label for="majlisHostTgInput" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
          معرّف تيليجرام (اختياري):
        </label>
        <input type="text" id="majlisHostTgInput" class="book-title-input" value="${escapeHtml(existing ? (existing.hostUsername || '') : '')}" placeholder="بدون @">
      </div>
    </div>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
      <div>
        <label for="majlisTypeSelect" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
          نمط الانعقاد:
        </label>
        <select id="majlisTypeSelect" class="book-title-input" onchange="toggleMajlisTypeFields()">
          <option value="weekly" ${scheduleType === 'weekly' ? 'selected' : ''}>أسبوعي متكرر</option>
          <option value="once" ${scheduleType === 'once' ? 'selected' : ''}>تاريخ محدد</option>
        </select>
      </div>
      <div id="majlisWeeklyDayWrap" style="display: ${scheduleType === 'once' ? 'none' : 'block'};">
        <label for="majlisDaySelect" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
          اليوم الأسبوعي:
        </label>
        <select id="majlisDaySelect" class="book-title-input">${dayOptions}</select>
      </div>
      <div id="majlisOnceDateWrap" style="display: ${scheduleType === 'once' ? 'block' : 'none'};">
        <label for="majlisDateInput" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
          تاريخ المجلس:
        </label>
        <input type="date" id="majlisDateInput" class="book-title-input" value="${escapeHtml(existing && existing.targetDate ? existing.targetDate : todayIso)}">
      </div>
    </div>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
      <div>
        <label for="majlisTimeInput" style="display: block; font-size: 0.76rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
          وقت البدء:
        </label>
        <input type="time" id="majlisTimeInput" class="book-title-input" value="${escapeHtml(existing ? existing.startTime : '13:00')}">
      </div>
      <div>
        <label for="majlisDurationInput" style="display: block; font-size: 0.76rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
          المدة (بالدقائق):
        </label>
        <input type="number" id="majlisDurationInput" class="book-title-input" min="15" max="360" value="${Number(existing ? existing.durationMins : 90)}">
      </div>
    </div>
    <label for="majlisLocationInput" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
      المكان:
    </label>
    <input type="text" id="majlisLocationInput" class="book-title-input" value="${escapeHtml(existing ? existing.location : 'مقر نادي جسور')}">
    <label for="majlisPrepNotesInput" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
      معدات المنشط التي يجهزها المداوم:
    </label>
    <textarea id="majlisPrepNotesInput" rows="2" class="book-title-input" placeholder="مثال: المصدح اللاسلكي، الكاميرا، الحامل، السبورة، نسخ أوراق النشاط...">${escapeHtml(existing ? (existing.prepNotes || '') : '')}</textarea>
    <button type="button" onclick="submitMajlisForm()" class="takaful-claim-btn" style="margin-top: 4px;">
      💾 حفظ المجلس في الجدول
    </button>
  `;
  openModal();
  const tEl = document.getElementById('majlisTitleInput');
  if (tEl) setTimeout(() => tEl.focus(), 60);
}

async function submitMajlisForm() {
  if (isSubmittingMajlis) return;
  const titleEl = document.getElementById('majlisTitleInput');
  const hostEl = document.getElementById('majlisHostNameInput');
  const tgEl = document.getElementById('majlisHostTgInput');
  const typeEl = document.getElementById('majlisTypeSelect');
  const dayEl = document.getElementById('majlisDaySelect');
  const dateEl = document.getElementById('majlisDateInput');
  const timeEl = document.getElementById('majlisTimeInput');
  const durEl = document.getElementById('majlisDurationInput');
  const locEl = document.getElementById('majlisLocationInput');
  const prepEl = document.getElementById('majlisPrepNotesInput');

  const title = titleEl ? titleEl.value.trim() : '';
  const hostName = hostEl ? hostEl.value.trim() : '';
  if (!title) {
    showToast('⚠️ يرجى كتابة عنوان المجلس العلمي.');
    if (titleEl) titleEl.focus();
    return;
  }
  if (!hostName) {
    showToast('⚠️ يرجى تحديد اسم المنشط للمجلس.');
    if (hostEl) hostEl.focus();
    return;
  }

  const payload = {
    title,
    hostName,
    hostUsername: tgEl ? tgEl.value.trim().replace(/^@/, '') : '',
    scheduleType: (typeEl && typeEl.value === 'once') ? 'once' : 'weekly',
    dayName: dayEl ? dayEl.value : 'السبت',
    targetDate: (dateEl && dateEl.value) ? dateEl.value : formatDateKey(new Date()),
    startTime: (timeEl && timeEl.value) ? timeEl.value : '13:00',
    durationMins: Math.max(15, Number(durEl && durEl.value) || 90),
    location: (locEl && locEl.value.trim()) ? locEl.value.trim() : 'مقر نادي جسور',
    prepNotes: prepEl ? prepEl.value.trim() : ''
  };

  isSubmittingMajlis = true;
  const targetEditId = editingMajlisId;
  editingMajlisId = null;
  closeModal();

  const db = getSharedFirestoreDb();
  const createdAtMs = Date.now();

  try {
    if (db) {
      if (targetEditId && typeof targetEditId === 'string') {
        await db.collection('club_majalis').doc(targetEditId).update(payload);
      } else {
        await db.collection('club_majalis').add({
          ...payload,
          roomReadyDate: '',
          roomReadyBy: '',
          roomReadyAtMs: null,
          createdAtMs,
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      }
      updateMajalisSyncBadge('synced');
    } else {
      if (targetEditId) {
        const idx = clubMajalisList.findIndex((m) => String(m.id) === String(targetEditId));
        if (idx >= 0) {
          clubMajalisList[idx] = { ...clubMajalisList[idx], ...payload };
        }
      } else {
        clubMajalisList.unshift({
          id: createdAtMs,
          ...payload,
          roomReadyDate: '',
          roomReadyBy: '',
          roomReadyAtMs: null,
          createdAtMs
        });
      }
      saveMajalisLocal();
      renderMajalisHub();
      updateMajalisSyncBadge('offline');
    }
  } catch (err) {
    console.warn('Submit majlis error:', err);
    updateMajalisSyncBadge('offline');
  } finally {
    isSubmittingMajlis = false;
  }

  audio.playSuccessChime();
  showToast('🎓 تم حفظ المجلس العلمي وتحديث عدّاد إتيان المنشط والمجلس بنجاح.');
}

async function toggleMajlisRoomReady(majlisId, occDateKey) {
  const m = (clubMajalisList || []).find((item) => String(item.id) === String(majlisId));
  if (!m) return;
  const nextReady = !(m.roomReadyDate && m.roomReadyDate === occDateKey);
  const actor = (DutyState.userProfile && DutyState.userProfile.fullName && DutyState.userProfile.fullName.trim())
    ? DutyState.userProfile.fullName.trim()
    : 'المداوم المناوب';
  const db = getSharedFirestoreDb();

  m.roomReadyDate = nextReady ? occDateKey : '';
  m.roomReadyBy = nextReady ? actor : '';
  m.roomReadyAtMs = nextReady ? Date.now() : null;
  saveMajalisLocal();
  renderMajalisHub();

  if (db && m.id && typeof m.id === 'string') {
    try {
      await db.collection('club_majalis').doc(m.id).update({
        roomReadyDate: m.roomReadyDate,
        roomReadyBy: m.roomReadyBy,
        roomReadyAtMs: m.roomReadyAtMs
      });
      updateMajalisSyncBadge('synced');
    } catch (e) {
      updateMajalisSyncBadge('offline');
    }
  }

  if (nextReady) {
    audio.playSuccessChime();
    showToast(`🎒 تم توثيق تجهيز معدات المنشط (${m.hostName})!`);
  } else {
    audio.playCeramicClick();
    showToast('🔄 أُلغيت علامة جاهزية المعدات.');
  }
}

async function deleteMajlis(majlisId) {
  const idx = (clubMajalisList || []).findIndex((m) => String(m.id) === String(majlisId));
  if (idx < 0) return;
  const target = clubMajalisList[idx];
  const db = getSharedFirestoreDb();

  if (db && target.id && typeof target.id === 'string') {
    try {
      await db.collection('club_majalis').doc(target.id).delete();
      audio.playCeramicClick();
      showToast('🗑️ تم حذف المجلس العلمي من الجدول.');
      return;
    } catch (e) {
      updateMajalisSyncBadge('offline');
    }
  }

  clubMajalisList.splice(idx, 1);
  saveMajalisLocal();
  renderMajalisHub();
  audio.playCeramicClick();
  showToast('🗑️ تم حذف المجلس العلمي بنجاح.');
}

// ── 19. خانة التعليم (مرئيات YouTube غير المدرجة + ملفات وروابط بدون تخزين) ──
const EDUCATION_LOCAL_KEY = 'joussour_duty_education_v1';
let educationItemsList = [];
let educationUnsub = null;
let educationFilter = 'all';
let educationListExpanded = false;
let isSubmittingEducation = false;
let editingEducationId = null;

function updateEducationSyncBadge(state) {
  const badge = document.getElementById('educationSyncBadge');
  if (!badge) return;
  badge.classList.remove('synced', 'offline');
  if (state === 'synced') {
    badge.classList.add('synced');
    badge.textContent = '☁️ متزامن مع الجميع ✅';
  } else if (state === 'offline') {
    badge.classList.add('offline');
    badge.textContent = '📴 وضع محلي مؤقت';
  } else {
    badge.textContent = '☁️ جاري الاتصال...';
  }
}

function loadEducationItemsLocal() {
  try {
    const raw = localStorage.getItem(EDUCATION_LOCAL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        educationItemsList = parsed;
      }
    }
  } catch (e) {
    educationItemsList = [];
  }
}

function saveEducationItemsLocal() {
  try {
    localStorage.setItem(EDUCATION_LOCAL_KEY, JSON.stringify(educationItemsList || []));
  } catch (e) {}
}

function initEducationCloudSync() {
  const db = getSharedFirestoreDb();
  if (!db) {
    updateEducationSyncBadge('offline');
    return;
  }
  updateEducationSyncBadge('syncing');
  if (educationUnsub) educationUnsub();
  educationUnsub = db
    .collection('duty_education_items')
    .orderBy('createdAtMs', 'desc')
    .limit(50)
    .onSnapshot((snapshot) => {
      const next = [];
      snapshot.forEach((doc) => {
        const d = doc.data() || {};
        next.push({
          id: doc.id,
          type: d.type === 'file' ? 'file' : 'video',
          title: d.title || 'محتوى تعليمي',
          url: d.url || '',
          youtubeId: d.youtubeId || extractYoutubeVideoId(d.url || ''),
          description: d.description || '',
          authorName: d.authorName || 'نادي جسور',
          createdAtMs: Number(d.createdAtMs) || 0
        });
      });
      educationItemsList = next;
      saveEducationItemsLocal();
      renderEducationHub();
      updateEducationSyncBadge('synced');
    }, (err) => {
      console.warn('Education snapshot warning:', err);
      updateEducationSyncBadge('offline');
    });
}

function extractYoutubeVideoId(rawUrl) {
  const txt = String(rawUrl || '').trim();
  if (!txt) return '';
  if (/^[A-Za-z0-9_-]{11}$/.test(txt)) return txt;
  try {
    const normalized = /^https?:\/\//i.test(txt) ? txt : `https://${txt}`;
    const u = new URL(normalized);
    const host = u.hostname.replace(/^www\./i, '').toLowerCase();
    if (host === 'youtu.be') {
      const seg = u.pathname.replace(/^\/+/, '').split('/')[0];
      return /^[A-Za-z0-9_-]{11}$/.test(seg) ? seg : '';
    }
    if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      const vParam = u.searchParams.get('v');
      if (vParam && /^[A-Za-z0-9_-]{11}$/.test(vParam)) return vParam;
      const parts = u.pathname.split('/').filter(Boolean);
      if (parts.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(parts[0])) {
        return /^[A-Za-z0-9_-]{11}$/.test(parts[1]) ? parts[1] : '';
      }
    }
  } catch (e) {
    const m = txt.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/);
    if (m && m[1]) return m[1];
  }
  return '';
}

function sanitizeSafeHttpUrl(rawUrl) {
  const txt = String(rawUrl || '').trim();
  if (!txt) return '';
  const normalized = /^https?:\/\//i.test(txt) ? txt : `https://${txt}`;
  try {
    const u = new URL(normalized);
    if (u.protocol === 'http:' || u.protocol === 'https:') {
      return u.href;
    }
  } catch (e) {}
  return '';
}

function setEducationFilter(mode) {
  educationFilter = (mode === 'video' || mode === 'file') ? mode : 'all';
  const allBtn = document.getElementById('eduFilterAllBtn');
  const vidBtn = document.getElementById('eduFilterVideoBtn');
  const fileBtn = document.getElementById('eduFilterFileBtn');
  if (allBtn) allBtn.classList.toggle('active', educationFilter === 'all');
  if (vidBtn) vidBtn.classList.toggle('active', educationFilter === 'video');
  if (fileBtn) fileBtn.classList.toggle('active', educationFilter === 'file');
  audio.playCeramicClick();
  renderEducationHub();
}

function playEmbeddedYoutube(slotId, videoId) {
  const slot = document.getElementById(slotId);
  if (!slot || !/^[A-Za-z0-9_-]{11}$/.test(videoId || '')) return;
  const safeSlotId = String(slotId).replace(/[^A-Za-z0-9_-]/g, '');
  audio.playCeramicClick();
  slot.classList.add('is-open');
  slot.innerHTML = `
    <div class="edu-iframe-wrap">
      <iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0" title="مرئية تعليمية" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
    </div>
    <button type="button" class="edu-close-player-btn tap-glow" onclick="closeEmbeddedYoutube('${safeSlotId}')">
      ✕ إغلاق المشغّل وتصغير البطاقة
    </button>
  `;
  try {
    slot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (e) {}
}

function closeEmbeddedYoutube(slotId) {
  const slot = document.getElementById(slotId);
  if (!slot) return;
  audio.playCeramicClick();
  slot.innerHTML = '';
  slot.classList.remove('is-open');
}

function toggleEducationListExpanded() {
  educationListExpanded = !educationListExpanded;
  audio.playCeramicClick();
  renderEducationHub();
}

function renderEducationHub() {
  const container = document.getElementById('educationListContainer');
  if (!container) return;

  const allItems = educationItemsList || [];
  const allCount = allItems.length;
  const vidCount = allItems.filter((i) => i.type === 'video').length;
  const fileCount = allItems.filter((i) => i.type === 'file').length;

  const allBtn = document.getElementById('eduFilterAllBtn');
  const vidBtn = document.getElementById('eduFilterVideoBtn');
  const fileBtn = document.getElementById('eduFilterFileBtn');
  if (allBtn) allBtn.textContent = allCount > 0 ? `الكل (${allCount})` : 'الكل';
  if (vidBtn) vidBtn.textContent = vidCount > 0 ? `🎬 المرئيات (${vidCount})` : '🎬 المرئيات (YouTube)';
  if (fileBtn) fileBtn.textContent = fileCount > 0 ? `📎 الملفات (${fileCount})` : '📎 الملفات والروابط';

  const expandWrap = document.getElementById('educationExpandWrap');
  const list = allItems.filter((item) => {
    if (educationFilter === 'all') return true;
    return item.type === educationFilter;
  });

  if (list.length === 0) {
    container.classList.remove('is-capped');
    if (expandWrap) {
      expandWrap.style.display = 'none';
      expandWrap.innerHTML = '';
    }
    container.innerHTML = `
      <div id="eduEmptyNotice" class="edu-empty-notice">
        <div class="majalis-empty-icon">🎬</div>
        <div class="majalis-empty-title">${educationFilter === 'all' ? 'ركن المرئيات التعليمية جاهز للربط' : 'لا توجد عناصر ضمن هذا التصنيف بعد'}</div>
        <div class="majalis-empty-sub">لم تُضَف مرئيات بعد — عند رفع المرئيات على YouTube (غير مدرجة) أو إعداد روابط الملفات، يمكنكِ ربطها هنا مباشرة دون تخزين أي ملفات في التطبيق.</div>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map((item) => {
    const safeUrl = sanitizeSafeHttpUrl(item.url);
    const ytId = item.youtubeId || extractYoutubeVideoId(safeUrl);
    const isVideo = item.type === 'video' && Boolean(ytId);
    const safeId = String(item.id || '').replace(/[^A-Za-z0-9_-]/g, '');
    const playerSlotId = `eduPlayerSlot_${safeId || Math.floor(Math.random() * 100000)}`;
    const titleNorm = String(item.title || '').trim();
    const descText = String(item.description || '').trim();
    const showDesc = Boolean(descText && descText !== titleNorm);
    const authorName = escapeHtml(item.authorName || 'نادي جسور');

    if (isVideo) {
      return `
        <div class="edu-video-card">
          <div class="edu-video-row">
            <div class="edu-thumb-wrap" onclick="playEmbeddedYoutube('${playerSlotId}', '${escapeHtml(ytId)}')">
              <img src="https://i.ytimg.com/vi/${encodeURIComponent(ytId)}/hqdefault.jpg" alt="${escapeHtml(item.title)}" class="edu-thumb-img" loading="lazy">
              <div class="edu-play-overlay">
                <div class="edu-play-circle">▶</div>
              </div>
            </div>
            <div class="edu-video-meta">
              <div class="edu-item-head">
                <span class="edu-type-pill is-video">🎬 مرئية</span>
                <span class="edu-author-meta">✍️ ${authorName}</span>
              </div>
              <div class="edu-item-title">${escapeHtml(item.title)}</div>
              ${showDesc ? `<div class="edu-item-desc">${escapeHtml(descText)}</div>` : ''}
            </div>
          </div>
          <div id="${playerSlotId}" class="edu-inline-player-slot"></div>
          <div class="edu-card-actions">
            <div class="edu-card-actions-primary">
              <button type="button" class="edu-play-inline-btn tap-glow" onclick="playEmbeddedYoutube('${playerSlotId}', '${escapeHtml(ytId)}')">
                ▶ تشغيل
              </button>
              ${safeUrl ? `
                <a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="edu-open-link-btn tap-glow">
                  📺 يوتيوب ↗
                </a>
              ` : ''}
            </div>
            <div class="edu-card-actions-manage">
              <button type="button" class="majlis-item-btn tap-glow" title="تعديل" aria-label="تعديل" onclick="openAddEducationModal('${escapeHtml(String(item.id))}')">✏️</button>
              <button type="button" class="majlis-item-btn is-danger tap-glow" title="حذف" aria-label="حذف" onclick="deleteEducationItem('${escapeHtml(String(item.id))}')">🗑️</button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="edu-file-card">
        <div class="edu-item-head" style="margin-bottom: 4px;">
          <span class="edu-type-pill is-file">📎 ملف / مرجع مرتبط</span>
          <span class="edu-author-meta">✍️ ${authorName}</span>
        </div>
        <div class="edu-item-title">${escapeHtml(item.title)}</div>
        ${showDesc ? `<div class="edu-item-desc">${escapeHtml(descText)}</div>` : ''}
        <div class="edu-card-actions">
          <div class="edu-card-actions-primary">
            ${safeUrl ? `
              <a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="edu-open-link-btn tap-glow">
                📂 فتح الملف ↗
              </a>
            ` : '<span></span>'}
          </div>
          <div class="edu-card-actions-manage">
            <button type="button" class="majlis-item-btn tap-glow" title="تعديل" aria-label="تعديل" onclick="openAddEducationModal('${escapeHtml(String(item.id))}')">✏️</button>
            <button type="button" class="majlis-item-btn is-danger tap-glow" title="حذف" aria-label="حذف" onclick="deleteEducationItem('${escapeHtml(String(item.id))}')">🗑️</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (list.length > 3) {
    container.classList.toggle('is-capped', !educationListExpanded);
    if (expandWrap) {
      expandWrap.style.display = 'block';
      expandWrap.innerHTML = `
        <button type="button" id="eduToggleExpandBtn" class="edu-expand-btn tap-glow" onclick="toggleEducationListExpanded()">
          ${educationListExpanded ? '⬆️ تقليص طول القائمة' : `⬇️ عرض كل المواد (${list.length} عنصر)`}
        </button>
      `;
    }
  } else {
    container.classList.remove('is-capped');
    if (expandWrap) {
      expandWrap.style.display = 'none';
      expandWrap.innerHTML = '';
    }
  }
}

function openAddEducationModal(editId = null) {
  editingEducationId = editId || null;
  const existing = editId ? (educationItemsList || []).find((i) => String(i.id) === String(editId)) : null;

  const title = document.getElementById('modalShiftTitle');
  const body = document.getElementById('modalShiftBody');
  const profileName = (DutyState.userProfile && DutyState.userProfile.fullName && DutyState.userProfile.fullName.trim())
    ? DutyState.userProfile.fullName.trim()
    : 'نادي جسور';

  title.textContent = existing ? 'تعديل رابط تعليمي' : 'إضافة مرئية YouTube أو رابط ملف';
  body.innerHTML = `
    <label for="eduTypeSelect" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
      نوع المحتوى:
    </label>
    <select id="eduTypeSelect" class="book-title-input">
      <option value="video" ${(!existing || existing.type === 'video') ? 'selected' : ''}>🎬 مرئية تعليمية (رابط YouTube غير مدرج أو عام)</option>
      <option value="file" ${(existing && existing.type === 'file') ? 'selected' : ''}>📎 ملف أو حقيبة تعليمية (رابط Drive / PDF / موقع)</option>
    </select>
    <label for="eduTitleInput" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
      عنوان المرئية أو الملف:
    </label>
    <input type="text" id="eduTitleInput" class="book-title-input" value="${escapeHtml(existing ? existing.title : '')}" placeholder="مثال: شرح منظومة القواعد الفقهية — الدرس الأول">
    <label for="eduUrlInput" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
      الرابط المباشر (YouTube غير مدرج أو رابط الملف):
    </label>
    <input type="url" id="eduUrlInput" class="book-title-input" dir="ltr" value="${escapeHtml(existing ? existing.url : '')}" placeholder="https://youtu.be/... أو https://drive.google.com/...">
    <label for="eduDescInput" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
      وصف مختصر (اختياري):
    </label>
    <textarea id="eduDescInput" rows="2" class="book-title-input" placeholder="محتوى الدرس أو المحاور الرئيسية...">${escapeHtml(existing ? (existing.description || '') : '')}</textarea>
    <label for="eduAuthorInput" style="display: block; font-size: 0.78rem; font-weight: 800; color: var(--lapis-deep); margin-bottom: 4px;">
      المُضيف(ة):
    </label>
    <input type="text" id="eduAuthorInput" class="book-title-input" value="${escapeHtml(existing ? existing.authorName : profileName)}">
    <button type="button" onclick="submitEducationItem()" class="takaful-claim-btn" style="margin-top: 2px;">
      💾 ربط وحفظ في ركن التعليم
    </button>
  `;
  openModal();
  const titleInput = document.getElementById('eduTitleInput');
  if (titleInput) setTimeout(() => titleInput.focus(), 60);
}

async function submitEducationItem() {
  if (isSubmittingEducation) return;
  const typeEl = document.getElementById('eduTypeSelect');
  const titleEl = document.getElementById('eduTitleInput');
  const urlEl = document.getElementById('eduUrlInput');
  const descEl = document.getElementById('eduDescInput');
  const authorEl = document.getElementById('eduAuthorInput');

  const rawType = (typeEl && typeEl.value === 'file') ? 'file' : 'video';
  const title = titleEl ? titleEl.value.trim() : '';
  const safeUrl = sanitizeSafeHttpUrl(urlEl ? urlEl.value : '');
  const description = descEl ? descEl.value.trim() : '';
  const authorName = (authorEl && authorEl.value.trim()) ? authorEl.value.trim() : 'نادي جسور';

  if (!title) {
    showToast('⚠️ يرجى كتابة عنوان المرئية أو الملف.');
    if (titleEl) titleEl.focus();
    return;
  }
  if (!safeUrl) {
    showToast('⚠️ يرجى إدخال رابط http/https صحيح.');
    if (urlEl) urlEl.focus();
    return;
  }

  const youtubeId = extractYoutubeVideoId(safeUrl);
  if (rawType === 'video' && !youtubeId) {
    showToast('⚠️ يرجى التحقق من رابط YouTube (يدعم youtube.com و youtu.be و Shorts).');
    if (urlEl) urlEl.focus();
    return;
  }

  isSubmittingEducation = true;
  const targetEditId = editingEducationId;
  editingEducationId = null;
  closeModal();

  const payload = {
    type: rawType,
    title,
    url: safeUrl,
    youtubeId: rawType === 'video' ? youtubeId : '',
    description,
    authorName
  };

  const db = getSharedFirestoreDb();
  const createdAtMs = Date.now();

  try {
    if (db) {
      if (targetEditId && typeof targetEditId === 'string') {
        await db.collection('duty_education_items').doc(targetEditId).update(payload);
      } else {
        await db.collection('duty_education_items').add({
          ...payload,
          createdAtMs,
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      }
      updateEducationSyncBadge('synced');
    } else {
      if (targetEditId) {
        const idx = educationItemsList.findIndex((i) => String(i.id) === String(targetEditId));
        if (idx >= 0) educationItemsList[idx] = { ...educationItemsList[idx], ...payload };
      } else {
        educationItemsList.unshift({ id: createdAtMs, ...payload, createdAtMs });
      }
      saveEducationItemsLocal();
      renderEducationHub();
      updateEducationSyncBadge('offline');
    }
  } catch (err) {
    console.warn('Submit education item error:', err);
    updateEducationSyncBadge('offline');
  } finally {
    isSubmittingEducation = false;
  }

  audio.playSuccessChime();
  showToast('🎬 تم ربط المادة التعليمية وإضافتها إلى الركن بنجاح.');
}

async function deleteEducationItem(itemId) {
  const idx = (educationItemsList || []).findIndex((i) => String(i.id) === String(itemId));
  if (idx < 0) return;
  const target = educationItemsList[idx];
  const db = getSharedFirestoreDb();

  if (db && target.id && typeof target.id === 'string') {
    try {
      await db.collection('duty_education_items').doc(target.id).delete();
      audio.playCeramicClick();
      showToast('🗑️ تم حذف الرابط من ركن التعليم.');
      return;
    } catch (e) {
      updateEducationSyncBadge('offline');
    }
  }

  educationItemsList.splice(idx, 1);
  saveEducationItemsLocal();
  renderEducationHub();
  audio.playCeramicClick();
  showToast('🗑️ تم حذف الرابط من ركن التعليم.');
}

// ── 20. التذكير التلقائي عند اقتراب انتهاء وقت المداومة (قبل ساعة) مع وجود مهام غير منجزة ──
const SHIFT_REMINDER_LOCAL_KEY = 'joussour_shift_ending_reminders_v1';
const SHIFT_ENDING_REMINDER_WINDOW_MINS = 60;
let dismissedShiftReminderId = '';
let isEvaluatingShiftReminder = false;

function formatRemainingMinutesAr(mins) {
  const m = Math.max(0, Math.round(Number(mins) || 0));
  if (m === 60) return 'ساعة (60 دقيقة)';
  if (m === 1) return 'دقيقة واحدة';
  if (m === 2) return 'دقيقتان';
  if (m >= 3 && m <= 10) return `${m} دقائق`;
  return `${m} دقيقة`;
}

async function dispatchShiftEndingBrowserNotification(cur, minsLeft, pendingDailyCount, pendingExitCount) {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') {
    return false;
  }
  const remLabel = formatRemainingMinutesAr(minsLeft);
  const detailParts = [];
  if (pendingDailyCount > 0) {
    detailParts.push(`${pendingDailyCount} ${pendingDailyCount === 1 ? 'مهمة يومية/مستعجلة' : 'مهام يومية/مستعجلة'}`);
  }
  if (pendingExitCount > 0) {
    detailParts.push(`${pendingExitCount} خطوات من بروتوكول الخروج`);
  }

  const title = `⏰ تذكير مداومة جسور • تبقّى ${remLabel}`;
  const body = `الأخ/الأخت ${cur.effectiveMember}: تبقّى ${remLabel} على نهاية المداومة (${cur.timeRange})، ولا تزال هناك ${detailParts.join(' و ')} بانتظار الإتمام.`;
  const options = {
    body,
    icon: 'logo.png',
    badge: 'logo.png',
    tag: `joussour-shift-ending-${cur.shiftDocId}`,
    renotify: true,
    requireInteraction: true,
    vibrate: [180, 90, 180],
    dir: 'rtl',
    lang: 'ar',
    data: { url: './', action: 'open-tasks' }
  };

  try {
    new Notification(title, options);
    return true;
  } catch (err) {
    if (navigator.serviceWorker) {
      try {
        let reg = null;
        if (typeof navigator.serviceWorker.getRegistration === 'function') {
          reg = await navigator.serviceWorker.getRegistration();
        }
        if (!reg && navigator.serviceWorker.ready) {
          reg = await navigator.serviceWorker.ready;
        }
        if (reg && typeof reg.showNotification === 'function') {
          await reg.showNotification(title, options);
          return true;
        }
      } catch (swErr) {}
    }
  }
  return false;
}

async function enableShiftEndingNotifications() {
  if (typeof Notification === 'undefined') {
    showToast('⚠️ هذا المتصفح لا يدعم إشعارات النظام حالياً.');
    return;
  }

  let perm = Notification.permission;
  if (perm !== 'granted') {
    try {
      perm = await Notification.requestPermission();
    } catch (e) {}
  }

  if (perm === 'granted') {
    audio.playSuccessChime();
    showToast('🔔 تم تفعيل إشعارات التذكير قبل انتهاء المداومة بساعة بنجاح!');
    if (typeof updateDailyAdabNotifButtons === 'function') {
      updateDailyAdabNotifButtons();
    }
    await evaluateShiftEndingReminder();
  } else {
    showToast('⚠️ يرجى السماح بالإشعارات في إعدادات المتصفح ليصلك التنبيه قبل انتهاء المداومة بساعة.');
  }
}

function loadShiftReminderLocks() {
  try {
    const raw = localStorage.getItem(SHIFT_REMINDER_LOCAL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch (e) {}
  return {};
}

function saveShiftReminderLocks(locks) {
  try {
    localStorage.setItem(SHIFT_REMINDER_LOCAL_KEY, JSON.stringify(locks || {}));
  } catch (e) {}
}

function dismissShiftEndingReminder(shiftDocId) {
  dismissedShiftReminderId = shiftDocId || '';
  const banner = document.getElementById('dutyShiftEndingReminderBanner');
  if (banner) banner.style.display = 'none';
  audio.playCeramicClick();
}

async function evaluateShiftEndingReminder(nowOverride = null) {
  if (isEvaluatingShiftReminder) return;
  const banner = document.getElementById('dutyShiftEndingReminderBanner');
  if (!banner) return;

  isEvaluatingShiftReminder = true;
  try {
    const now = nowOverride instanceof Date ? nowOverride : new Date();
    const state = computeCurrentAndNextShift(now);
    if (!state.current) {
      banner.style.display = 'none';
      return;
    }

    const cur = state.current;
    const endMins = cur.shiftKey === 'morning' ? (12 * 60 + 45) : (15 * 60 + 30);
    const minsLeft = endMins - state.nowMins;

    if (minsLeft <= 0 || minsLeft > SHIFT_ENDING_REMINDER_WINDOW_MINS) {
      banner.style.display = 'none';
      return;
    }

    const todayKey = formatDateKey(now);
    const pendingDaily = (dailyTasksList || []).filter((t) => {
      if (t.done) return false;
      const matchesDate = t.targetDate === todayKey || (t.priority === 'urgent' && t.targetDate <= todayKey);
      const matchesShift = !t.shift || t.shift === 'all' || t.shift === cur.shiftKey;
      return matchesDate && matchesShift;
    });

    const exitDoneCount = Object.values((protocolChecksState && protocolChecksState.exit) || {}).filter(Boolean).length;
    const exitTotal = PROTOCOL_TOTALS.exit || 5;
    const pendingExitCount = Math.max(0, exitTotal - exitDoneCount);

    if (pendingDaily.length === 0 && pendingExitCount === 0) {
      banner.style.display = 'none';
      return;
    }

    const remLabel = formatRemainingMinutesAr(minsLeft);
    const hasNotifApi = typeof Notification !== 'undefined';
    const notifGranted = hasNotifApi && Notification.permission === 'granted';

    if (dismissedShiftReminderId !== cur.shiftDocId) {
      const parts = [];
      if (pendingDaily.length > 0) {
        parts.push(`<strong>${pendingDaily.length}</strong> ${pendingDaily.length === 1 ? 'مهمة يومية/مستعجلة' : 'مهام يومية/مستعجلة'}`);
      }
      if (pendingExitCount > 0) {
        parts.push(`<strong>${pendingExitCount}</strong> خطوات من بروتوكول الخروج`);
      }

      const notifControlHtml = hasNotifApi
        ? (notifGranted
            ? '<span class="duty-reminder-notif-badge">🔔 الإشعارات مفعّلة</span>'
            : '<button type="button" id="dutyReminderEnableNotifBtn" class="duty-reminder-notif-btn tap-glow" onclick="enableShiftEndingNotifications()">🔔 تفعيل إشعارات التذكير</button>')
        : '';

      const activeNamesDisplay = (cur.confirmation && cur.confirmation.status === 'covered' && cur.confirmation.coveredBy)
        ? cur.confirmation.coveredBy
        : (cur.allMembersLabel || cur.effectiveMember);

      banner.style.display = 'block';
      banner.innerHTML = `
        <div class="duty-reminder-head">
          <span class="duty-reminder-title">⏰ تذكير تلقائي: تبقّى ${remLabel} على انتهاء المداومة</span>
          <button type="button" class="duty-reminder-dismiss tap-glow" onclick="dismissShiftEndingReminder('${escapeHtml(cur.shiftDocId)}')">إخفاء</button>
        </div>
        <div class="duty-reminder-body">
          الأخ/الأخت <strong>${escapeHtml(activeNamesDisplay)}</strong>: لا تزال هناك ${parts.join(' و ')} بانتظار الإنجاز قبل انتهاء الفترة (${escapeHtml(cur.timeRange)}).
        </div>
        <div class="duty-reminder-actions-row">
          <button type="button" class="duty-reminder-action tap-glow" onclick="switchTasksTab('${pendingDaily.length > 0 ? 'tasks-pane-urgent' : 'tasks-pane-recurring'}'); ${pendingDaily.length === 0 ? "switchRecurringProto('exit');" : ''} scrollToHomeSection('dutyTasksHubCard');">
            📌 مراجعة وإتمام المهام الآن
          </button>
          ${notifControlHtml}
        </div>
      `;
    }

    const locks = loadShiftReminderLocks();
    const localNotifKey = `local_${cur.shiftDocId}`;
    if (!locks[localNotifKey]) {
      locks[localNotifKey] = Date.now();
      saveShiftReminderLocks(locks);
      audio.playWarningAlert();
      showToast(`⏰ تنبيه: تبقّى ${remLabel} على نهاية المداومة وهناك مهام غير منجزة!`);
    }

    const browserNotifKey = `browser_notif_${cur.shiftDocId}`;
    if (!locks[browserNotifKey] && notifGranted) {
      const sent = await dispatchShiftEndingBrowserNotification(cur, minsLeft, pendingDaily.length, pendingExitCount);
      if (sent) {
        locks[browserNotifKey] = Date.now();
        saveShiftReminderLocks(locks);
      }
    }

    // إرسال تذكير تيليجرام منضبط مرة واحدة فقط لكل مناوبة عند بقاء مهام يومية/مستعجلة غير منجزة
    const tgLockKey = `tg_${cur.shiftDocId}`;
    const cloudAlreadySent = Boolean(
      dutyConfirmationsMap[cur.shiftDocId] && dutyConfirmationsMap[cur.shiftDocId].endingReminderSent
    );

    if (pendingDaily.length > 0 && !locks[tgLockKey] && !cloudAlreadySent) {
      locks[tgLockKey] = Date.now();
      saveShiftReminderLocks(locks);

      const existingConf = dutyConfirmationsMap[cur.shiftDocId] || { shiftDocId: cur.shiftDocId };
      dutyConfirmationsMap[cur.shiftDocId] = {
        ...existingConf,
        endingReminderSent: true,
        endingReminderAtMs: Date.now()
      };
      saveDutyConfirmations();

      const db = getSharedFirestoreDb();
      if (db) {
        db.collection('duty_confirmations').doc(cur.shiftDocId).set({
          shiftDocId: cur.shiftDocId,
          endingReminderSent: true,
          endingReminderAtMs: Date.now()
        }, { merge: true }).catch(() => {});
      }

      const activeTgNamesDisplay = (cur.confirmation && cur.confirmation.status === 'covered' && cur.confirmation.coveredBy)
        ? cur.confirmation.coveredBy
        : (cur.allMembersLabel || cur.effectiveMember);
      const taskPreview = pendingDaily.slice(0, 4).map((t) => `• ${escapeHtml(t.text)}`).join('\n');
      const tgReminderMsg = `⏰ <b>تذكير تلقائي قبل انتهاء المداومة</b> 🏛️\n\n` +
        `👤 <b>المداوم(ة) الحالي:</b> ${escapeHtml(activeTgNamesDisplay)}\n` +
        `⌛ <b>الوقت المتبقي على نهاية الفترة:</b> ${remLabel} (${escapeHtml(cur.timeRange)})\n` +
        `📌 <b>مهام لم تُتمّ بعد (${pendingDaily.length}):</b>\n${taskPreview}\n\n` +
        `🌿 <i>يرجى المبادرة بإتمام المهام والضغط على «إتمام المهمة» ثم تنفيذ بروتوكول الخروج.</i>`;

      await sendTelegramGroupNotification(tgReminderMsg);
    }
  } finally {
    isEvaluatingShiftReminder = false;
  }
}

// ── 21. الإشعارات اليومية لآداب المداومة وإتيكيت المعاملة ──
const DAILY_ADAB_NOTIF_ENABLED_KEY = 'joussour_daily_adab_notif_enabled_v1';
const DAILY_ADAB_NOTIF_LAST_KEY = 'joussour_daily_adab_notif_last_date_v1';

const DAILY_ADAB_QUOTES = [
  { category: 'إتيكيت المعاملة', title: 'الانطباع الأول (الـ 7 ثوانٍ)', text: 'أنت أول ما يراه الضيف، والصورة الذهنية للنادي تتشكل في أول 7 ثوانٍ.' },
  { category: 'إتيكيت المعاملة', title: 'المداومة قيادة وإكرام', text: 'المداومة ليست جلوساً، بل هي قيادة للمكان وإكرام للضيف.' },
  { category: 'إتيكيت المعاملة', title: 'تمثيل قيم الكلية', text: 'نمثل قيم الكلية: السمت الإسلامي، الرقي الأكاديمي، وحفاوة الاستقبال.' },
  { category: 'المظهر والهندام', title: 'النظافة والرائحة الطيبة', text: 'الاهتمام المطلق بالنظافة والرائحة الطيبة (سواك/عطر خفيف) قبل دخول المقر يعكس احترامك لطلبة العلم.' },
  { category: 'المظهر والهندام', title: 'الهندام ولغة الجسد', text: 'الوقوف بثقة، والكتف المفرود، والوجه البشوش والزي اللائق عنوان جاهزية المداوم.' },
  { category: 'بيئة المقر', title: 'صفاء مكتب الاستقبال', text: 'مكتب الاستقبال يجب أن يكون خالياً تماماً من الأوراق المتناثرة وبقايا الطعام؛ فالمقر حرم للضيافة والعلم.' },
  { category: 'الانضباط الرقمي', title: 'البشر أهم من الأشياء', text: 'لا نستخدم الهاتف أثناء تواصلنا مع الأساتذة أو الأعضاء؛ الشخص الواقف أمامك أهم من الرسالة التي في جيبك.' },
  { category: 'فن الاستقبال', title: 'القيام احتراماً والابتسامة', text: 'قف فوراً عند دخول أي زائر وتبسم في وجهه؛ فالوقوف علامة تقدير، وتبسمك في وجه أخيك صدقة.' },
  { category: 'آداب التحية', title: 'ضوابط المصافحة والتحية', text: 'المصافحة باليد اليمنى حصراً وبودّ، وفي حال اختلاف الجنس نكتفي بالإيماءة ووضع اليد على الصدر دون مصافحة.' },
  { category: 'المراتب والألقاب', title: 'حفظ الألقاب وخفض الصوت', text: 'نادِ الضيوف بألقابهم العلمية قبل أسمائهم، وتحدث بصوت هادئ واثق لا يعلو فوق صوت الضيف.' },
  { category: 'صدر المجلس', title: 'إتيكيت الجلوس وإكرام الضيف', text: 'وجّه الضيف للمقعد الأفضل وأجلسه عن يمينك، ولا تجلس حتى يأخذ الضيف مقعده أولاً.' },
  { category: 'الضيافة والكرم', title: 'أدب تقديم الضيافة', text: 'بادر بعرض الضيافة فور جلوس الضيف وقدّمها باليد اليمنى، وكن خفيف الظل دون مقاطعة حديثه.' },
  { category: 'أمانة المجالس', title: 'الخصوصية وحسن الإنصات', text: 'ما يدور في النادي يبقى في النادي؛ احفظ أسرار الزوار والطلاب، واستمع أكثر مما تتكلم.' },
  { category: 'مسك الختام', title: 'وداع الضيف وإعادة الترتيب', text: 'سر مع الضيف حتى باب الخروج وودّعه بدعاء طيب، ثم أعد ترتيب المكان فوراً ليكون جاهزاً للزائر التالي.' },
  { category: 'الزاد الإيماني', title: 'تجريد الإخلاص لله', text: 'اجعل عملك في المداومة خالصاً لله وحده بقلب صادق يبتغي مرضاته؛ فـ «إنما الأعمال بالنيات».' },
  { category: 'الزاد الإيماني', title: 'شرف النفع المتعدي', text: 'استشعر عظيم الأجر؛ فخدمة طالب العلم عبادة جليلة، و«أحب الناس إلى الله أنفعهم للناس».' },
  { category: 'ميثاق الآداب', title: 'صناعة الهدوء والسكينة', text: 'حافظ على هدوء المقر وخفض نبرة الصوت؛ ليظل النادي واحة وقورة تعين على القراءة والتركيز العلمي.' },
  { category: 'ميثاق الآداب', title: 'الحلم وسعة الصدر', text: 'أدِر المواقف المختلفة بمرونة ورزانة، وقابل أي توتر باللطف والصفح ولين الجانب.' },
  { category: 'الضوابط الشرعية', title: 'الحياء وغض البصر', text: 'التزم خلق الحياء الرفيع كسمتٍ أصيل لطالب العلم، وحافظ على غض البصر بأدب وطيب خلق.' },
  { category: 'الضوابط الشرعية', title: 'الوقار في التخاطب', text: 'اجعل التواصل والحديث منضبطاً على قدر الحاجة والمصلحة باحترام متبادل وبعيداً عن الاسترسال.' },
  { category: 'حفظ الأمانة', title: 'أمانة الوقف في سبيل الله', text: 'كل ما في النادي من كتب وأثاث وأجهزة هو وقفٌ خالص في سبيل الله وخدمة دينه، ورعايته عبادة ومسؤولية.' },
  { category: 'بروتوكول الإعارة', title: 'صرامة التوثيق والفحص', text: 'وثّق خروج كل كتاب أو وسيلة بدقة دون مجاملة، وتفقد العتاد عند الاسترجاع واشحن المصاديح والهواتف.' },
  { category: 'ميثاق الآداب', title: 'حسن المغادرة والتفقد', text: 'تأكد قبل الخروج من إطفاء الحاسوب والمصابيح والمآخذ الكهربائية وإحكام غلق النافذة والباب.' },
  { category: 'بصمة الإحسان', title: 'أثرٌ يسرّ الناظرين', text: 'شعار المسلم أن يترك مكانه خيراً وأبهى مما دخله؛ تفقّد القاعة ورتّب الرفوف قبل مغادرتك.' }
];

let dailyAdabQuoteOffset = 0;

function getDayOfYearNumber(dateObj = new Date()) {
  const start = new Date(dateObj.getFullYear(), 0, 0);
  const diff = dateObj - start + ((start.getTimezoneOffset() - dateObj.getTimezoneOffset()) * 60000);
  return Math.floor(diff / 86400000);
}

function getDailyAdabQuote(dateObj = new Date(), offset = 0) {
  const dayNum = getDayOfYearNumber(dateObj);
  const len = DAILY_ADAB_QUOTES.length;
  const idx = ((dayNum + Number(offset || 0)) % len + len) % len;
  return { ...DAILY_ADAB_QUOTES[idx], index: idx };
}

function isDailyAdabNotifEnabled() {
  return localStorage.getItem(DAILY_ADAB_NOTIF_ENABLED_KEY) === 'true';
}

function renderDailyAdabCard() {
  const quote = getDailyAdabQuote(new Date(), dailyAdabQuoteOffset);
  const catEl = document.getElementById('dailyAdabCategoryPill');
  const titleEl = document.getElementById('dailyAdabQuoteTitle');
  const textEl = document.getElementById('dailyAdabQuoteText');
  if (catEl) catEl.textContent = quote.category;
  if (titleEl) {
    titleEl.textContent = dailyAdabQuoteOffset === 0
      ? `قبس اليوم: ${quote.title}`
      : `قاعدة مختارة: ${quote.title}`;
  }
  if (textEl) textEl.textContent = `«${quote.text}»`;
  updateDailyAdabNotifButtons();
}

function cycleDailyAdabQuote() {
  dailyAdabQuoteOffset = (dailyAdabQuoteOffset + 1) % DAILY_ADAB_QUOTES.length;
  audio.playCeramicClick();
  renderDailyAdabCard();
}

function updateDailyAdabNotifButtons() {
  const enabled = isDailyAdabNotifEnabled();
  const hasPerm = typeof Notification !== 'undefined' && Notification.permission === 'granted';
  const active = enabled && hasPerm;

  ['dailyAdabNotifToggleBtn', 'profileAdabNotifBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.classList.toggle('is-enabled', active);
    btn.textContent = active
      ? '🔔 الإشعار اليومي للآداب مفعّل ✅'
      : '🔔 فعّل الإشعار اليومي بالآداب';
  });
}

async function dispatchBrowserAdabNotification(quote, dateKey) {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') {
    return false;
  }
  const title = `🌿 تذكير مداومة جسور • ${quote.category}`;
  const body = `${quote.title}: «${quote.text}»`;
  const options = {
    body,
    icon: 'logo.png',
    badge: 'logo.png',
    tag: `joussour-daily-adab-${dateKey}`,
    dir: 'rtl',
    lang: 'ar'
  };
  try {
    new Notification(title, options);
    return true;
  } catch (err) {
    if (navigator.serviceWorker) {
      try {
        const reg = await navigator.serviceWorker.ready;
        if (reg && typeof reg.showNotification === 'function') {
          await reg.showNotification(title, options);
          return true;
        }
      } catch (swErr) {}
    }
  }
  return false;
}

async function toggleDailyAdabNotifications() {
  if (typeof Notification === 'undefined') {
    showToast('⚠️ هذا المتصفح لا يدعم إشعارات النظام حالياً.');
    return;
  }

  if (isDailyAdabNotifEnabled() && Notification.permission === 'granted') {
    localStorage.setItem(DAILY_ADAB_NOTIF_ENABLED_KEY, 'false');
    updateDailyAdabNotifButtons();
    audio.playCeramicClick();
    showToast('🔕 تم إيقاف الإشعارات اليومية للآداب.');
    return;
  }

  let perm = Notification.permission;
  if (perm !== 'granted') {
    perm = await Notification.requestPermission();
  }

  if (perm === 'granted') {
    localStorage.setItem(DAILY_ADAB_NOTIF_ENABLED_KEY, 'true');
    updateDailyAdabNotifButtons();
    audio.playSuccessChime();
    showToast('🔔 تم تفعيل إشعار آداب المداومة وإتيكيت المعاملة يومياً بنجاح!');
    await checkAndTriggerDailyAdabNotification(new Date(), true);
  } else {
    localStorage.setItem(DAILY_ADAB_NOTIF_ENABLED_KEY, 'false');
    updateDailyAdabNotifButtons();
    showToast('⚠️ يرجى السماح بالإشعارات في إعدادات المتصفح لتصلك اقتباسات الآداب يومياً.');
  }
}

async function previewDailyAdabNotification() {
  const quote = getDailyAdabQuote(new Date(), dailyAdabQuoteOffset);
  audio.playSuccessChime();
  showToast(`🕊️ ${quote.title}: «${quote.text}»`);

  if (typeof Notification !== 'undefined') {
    if (Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch (e) {}
    }
    if (Notification.permission === 'granted') {
      await dispatchBrowserAdabNotification(quote, `preview-${Date.now()}`);
    }
  }
}

async function checkAndTriggerDailyAdabNotification(nowOverride = null, forceInitial = false) {
  if (!isDailyAdabNotifEnabled()) return false;
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return false;

  const now = nowOverride instanceof Date ? nowOverride : new Date();
  if (!forceInitial && now.getHours() < 8) return false;

  const todayKey = formatDateKey(now);
  const lastSent = localStorage.getItem(DAILY_ADAB_NOTIF_LAST_KEY);
  if (lastSent === todayKey) return false;

  localStorage.setItem(DAILY_ADAB_NOTIF_LAST_KEY, todayKey);
  const quote = getDailyAdabQuote(now, 0);
  const ok = await dispatchBrowserAdabNotification(quote, todayKey);
  return ok;
}

function initDailyAdabNotifications() {
  if (
    localStorage.getItem(DAILY_ADAB_NOTIF_ENABLED_KEY) === null
    && typeof Notification !== 'undefined'
    && Notification.permission === 'granted'
  ) {
    localStorage.setItem(DAILY_ADAB_NOTIF_ENABLED_KEY, 'true');
  }
  renderDailyAdabCard();
}
