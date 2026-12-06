/* DSBG content bank.
   Edit crews, genre copy, YouTube ids, and audio paths here.
   youtubeId accepts a video id or a full YouTube URL.
   "PLACEHOLDER_ID" (or an empty string) shows the standby screen.
   Asset filenames are exact — do not rename them. */

const DSBG = {
  crews: [
    {
      id: "taekana",
      division: "street",
      name: "TAEKANA",
      team: "Team Korea",
      nation: "KR",
      genres: ["Locking", "Popping"],
      color: "#E5E7EB",
      logo: "./assets/logo/taekana-logo.png",
      dancers: [
        {
          id: "kaynie",
          name: "KAYNIE",
          nativeName: "이희진",
          age: 32,
          height: "169cm",
          position: "LEADER",
          genres: ["Locking"],
          style: "리듬 쪼개기와 고난도 테크닉을 결합한 올라운드 락커.",
          career: [
            "Juste Debout Korea Locking 2회 우승",
            "일본 Old School Night Locking 부문 Best 4",
            "국내외 스트릿 배틀 저지 다수"
          ],
          hero: "./assets/character-hero/kaynie-taekana.png",
          profile: "./assets/character-profile/kaynie-profile-pic.png"
        },
        {
          id: "matriks",
          name: "MATRIKS",
          nativeName: "마윤아",
          age: 25,
          height: "175cm",
          position: "CORE MEMBER",
          genres: ["Popping", "Animation"],
          style: "발레 베이스의 정교한 신체 컨트롤과 기계적 아이솔레이션.",
          career: [
            "한국예술종합학교 무용원 발레 전공",
            "Korea Popping Session 우승",
            "해외 유명 안무가 서울 워크숍 게스트 쇼케이스"
          ],
          hero: "./assets/character-hero/matriks-taekana.png",
          profile: "./assets/character-profile/matriks-profile-pic.png"
        }
      ]
    },
    {
      id: "freakout",
      division: "street",
      name: "FREAK OUT",
      team: "Team America",
      nation: "US",
      genres: ["Hip-Hop"],
      color: "#FF5500",
      logo: "./assets/logo/freakout-logo.png",
      dancers: [
        {
          id: "melvi",
          name: "MELVI",
          nativeName: "멜버른 왓슨",
          age: 29,
          height: "172cm",
          position: "LEADER",
          genres: ["Hip-Hop"],
          style: "묵직한 로우 바운스와 도발적인 파워무브를 섞는 LA 씬 대표주자.",
          career: [
            "Summer Dance Forever Hip-Hop Finalist",
            "월드 투어 힙합 아티스트 메인 백업 댄서",
            "밀레니엄 댄스 컴플렉스(MDC) 게스트 강사"
          ],
          hero: "./assets/character-hero/melvi-freakout.png",
          profile: "./assets/character-profile/melvi-profile-pic.png"
        },
        {
          id: "buddy",
          name: "BUDDY",
          nativeName: "아이비 로드리게즈",
          age: 22,
          height: "163cm",
          position: "CORE MEMBER",
          genres: ["Hip-Hop", "Acrobatic"],
          style: "치어리딩 기반의 폭발적인 탄력과 변칙적인 아크로바틱 플로우.",
          career: [
            "전미 대학 치어리딩 챔피언십(NCA) 우승팀 출신",
            "Red Bull Dance Your Style USA 지역 예선 우승",
            "글로벌 스포츠 브랜드 캠페인 메인 댄서"
          ],
          hero: "./assets/character-hero/buddy-freakout.png",
          profile: "./assets/character-profile/buddy-profile-pic.png"
        }
      ]
    },
    {
      id: "calvados",
      division: "choreo",
      name: "CALVADOS",
      team: "Team France",
      nation: "FR",
      genres: ["Choreography"],
      color: "#9B111E",
      logo: "./assets/logo/calvados-logo.png",
      dancers: [
        {
          id: "leon",
          name: "LEON",
          nativeName: "레오니 조던",
          age: 33,
          height: "155cm",
          position: "LEADER",
          genres: ["Girlish Hip-Hop", "Choreography"],
          style: "하이패션 런웨이 감각을 이식한 시어트리컬 코레오 디렉터.",
          career: [
            "파리 패션위크 오프닝 퍼포먼스 안무 총괄",
            "유럽 대형 팝 아티스트 MV·월드투어 디렉팅",
            "프랑스 국립 무용 페스티벌 초청 안무가"
          ],
          hero: "./assets/character-hero/leon-calvados.png",
          profile: "./assets/character-profile/leon-profile-pic.png"
        },
        {
          id: "lilith",
          name: "LILITH",
          nativeName: "릴리스 보더",
          age: 27,
          height: "160cm",
          position: "CORE MEMBER",
          genres: ["Choreography"],
          style: "바닥을 긁는 다크 컨템포러리 질감과 기묘한 신체 구도.",
          career: [
            "파리 아방가르드 댄스 컴퍼니 수석 단원 출신",
            "유럽 인디 필름·뮤직비디오 무브먼트 디렉터",
            "World of Dance France 베스트 테마상"
          ],
          hero: "./assets/character-hero/lilith-calvados.png",
          profile: "./assets/character-profile/lilith-profile-pic.png"
        }
      ]
    },
    {
      id: "strikers",
      division: "street",
      name: "STRIKERS",
      team: "Team China",
      nation: "CN",
      genres: ["Breaking"],
      color: "#94A3B8",
      logo: "./assets/logo/strikers-logo.png",
      dancers: [
        {
          id: "qizy",
          name: "QIZY",
          nativeName: "윤경소",
          age: 29,
          height: "169cm",
          position: "LEADER",
          genres: ["Breaking", "Hip-Hop"],
          style: "흔들림 없는 풋워크와 힙합 그루브를 결합한 정통파 비걸.",
          career: [
            "중국 전국 스트릿 댄스 리그(CSDL) 브레이킹 2연패",
            "아시아 브레이킹 챔피언십 크루 배틀 우승",
            "국가대표 상비군 코치 경력"
          ],
          hero: "./assets/character-hero/qizy-strikers.png",
          profile: "./assets/character-profile/qizy-profile-pic.png"
        },
        {
          id: "iroon",
          name: "IROON",
          nativeName: "당주",
          age: 21,
          height: "159cm",
          position: "CORE MEMBER",
          genres: ["Breaking"],
          style: "중력을 무시하는 고난도 파워무브와 콤보 회전력이 주무기.",
          career: [
            "중국 최연소 브레이킹 전국 챔피언",
            "Outbreak Europe B-Girl 부문 준우승",
            "Red Bull BC One Asia Cypher 초청 선수"
          ],
          hero: "./assets/character-hero/iroon-strikers.png",
          profile: "./assets/character-profile/iroon-profile-pic.png"
        }
      ]
    },
    {
      id: "mestique",
      division: "street",
      name: "ME-STIQUE",
      team: "Team Japan",
      nation: "JP",
      genres: ["Waacking", "Contemporary"],
      color: "#A855F7",
      logo: "./assets/logo/me-stique-logo.png",
      dancers: [
        {
          id: "koahru",
          name: "KOAHRU",
          nativeName: "카와무라 코하루",
          age: 24,
          height: "170cm",
          position: "LEADER",
          genres: ["Waacking", "Tutting"],
          style: "극한의 팔 회전 속도와 기하학적 텃팅이 교차하는 몽환적 무브.",
          career: [
            "Japan Dance Delight 본선 특별상",
            "All Asia Waacking Festival 우승",
            "도쿄·오사카 댄스 스튜디오 정규 클래스 디렉터"
          ],
          hero: "./assets/character-hero/koahru-me-stique.png",
          profile: "./assets/character-profile/koahru-profile-pic.png"
        },
        {
          id: "renchi",
          name: "RENCHI",
          nativeName: "하세가와 렌",
          age: 24,
          height: "164cm",
          position: "CORE MEMBER",
          genres: ["Hip-Hop", "Waacking"],
          style: "주니어 힙합 베이스 특유의 묵직한 그루브를 왁킹에 이식한 하이브리드 스타일.",
          career: [
            "World Of Dance All Styles 2on2 Battle U-18 챔피언",
            "글로벌 왁킹 배틀 Best 8",
            "일본 대형 J-POP 아티스트 돔 투어 참여"
          ],
          hero: "./assets/character-hero/renchi-me-stique.png",
          profile: "./assets/character-profile/renchi-profile-pic.png"
        }
      ]
    },
    {
      id: "blacklabel",
      division: "choreo",
      name: "BLACK LABEL",
      team: "Team Canada",
      nation: "CA",
      genres: ["Choreography"],
      color: "#EAB308",
      logo: "./assets/logo/blacklabel-logo.png",
      dancers: [
        {
          id: "jade",
          name: "JADE",
          nativeName: "제이드 고티에",
          age: 25,
          height: "169cm",
          position: "LEADER",
          genres: ["Choreography", "Heels"],
          style: "0.1초 오차 없는 칼각 디렉팅과 공격적인 힐 테크닉.",
          career: [
            "몬트리올 댄스 에이전시 'Black Label' 설립자 겸 총괄 디렉터",
            "북미 팝 아티스트 시상식 무대 안무 참여",
            "World of Dance Canada 우승"
          ],
          hero: "./assets/character-hero/jade-blacklabel.png",
          profile: "./assets/character-profile/jade-profile-pic.png"
        },
        {
          id: "minit",
          name: "MINIT",
          nativeName: "마가렛 힐스",
          age: 29,
          height: "174cm",
          position: "CORE MEMBER",
          genres: ["Choreography", "Krump"],
          style: "무대를 압도하는 크럼프 특유의 에너지와 상업 코레오의 결합.",
          career: [
            "북미 댄스 씬 유명 안무가(유튜브 코레오 누적 4,000만 뷰)",
            "글로벌 뮤직비디오 수석 안무가",
            "LA·토론토·서울 글로벌 워크숍 투어 매진"
          ],
          hero: "./assets/character-hero/minit-blacklabel.png",
          profile: "./assets/character-profile/minit-profile-pic.png"
        }
      ]
    }
  ],

  genres: [
    {
      id: "locking",
      name: "Locking",
      ko: "락킹",
      src: "./bgm/genre-selection/Locking.mp3",
      youtubeId: "aXanDL4gKFo",
      blurb: "70년대 펑크 비트에 맞춰 관절에 자물쇠(Lock)를 채우듯 동작을 딱딱 끊어내는 춤입니다! 유쾌하고 익살스러운 쇼맨십 뒤에 엄청난 리듬감과 칼 같은 강약 조절이 숨어있어요. 우습다고 얕보면 안 되는 장르.",
      killing: "신나게 팔을 돌리다가 손가락으로 상대를 콕 찌르며 멈추는 0.1초의 비트 잡기",
      relation: "direct",
      recommend: [{ crewId: "taekana", note: "Locking 주력" }]
    },
    {
      id: "popping",
      name: "Popping",
      ko: "팝핑",
      src: "./bgm/genre-selection/Popping.mp3",
      youtubeId: "fHeneea0qGk",
      blurb: "근육을 순간적으로 튕겨 몸에 전류가 흐른 듯한 착시(히트)를 만드는 장르. 로봇, 웨이브, 슬로우모션처럼 \"사람 몸이 맞나\" 싶은 기괴하고 정교한 컨트롤이 무기입니다.",
      killing: "비트에 맞춰 근육이 움직이는 인간 신체의 최대 예술",
      relation: "direct",
      recommend: [{ crewId: "taekana", note: "Popping 주력" }]
    },
    {
      id: "hiphop",
      name: "Hip-Hop",
      ko: "힙합",
      src: "./bgm/genre-selection/Hip-hop.mp3",
      youtubeId: "V9y7O0dLUu8",
      blurb: "정해진 틀 없이 비트와 태도로 찍어 누르는 스트릿 댄스의 심장. 무거운 바운스와 날것의 스텝 위에 댄서 본인의 성격과 스웨그가 가장 적나라하게 드러납니다. 다양한 장르를 혼합하기도 좋아요.",
      killing: "화려한 기술보다 \"나 지금 이 비트 씹어 먹는 중\"이라는 여유로운 눈빛과 태도. Hip Hop is Lifestyle",
      relation: "direct",
      recommend: [{ crewId: "freakout", note: "Hip-Hop 주력" }]
    },
    {
      id: "breaking",
      name: "Breaking",
      ko: "브레이킹",
      src: "./bgm/genre-selection/Breaking.mp3",
      youtubeId: "708R-ntJT1Y",
      blurb: "가볍게 기선제압을 하다가 중력을 무시하는 극한의 피지컬 장르. 아크로바틱한 회전과 아슬아슬하게 공중에서 멈추는 프리즈로 배틀장을 뒤집어 놓습니다. 신체 단련이 제일 중요한 장르이기도 합니다.",
      killing: "미친 듯이 돌다가 음악의 마지막 비트에 맞춰 멈출 때 터지는 환호성",
      relation: "direct",
      recommend: [{ crewId: "strikers", note: "Breaking 주력" }]
    },
    {
      id: "waacking",
      name: "Waacking",
      ko: "왁킹",
      src: "./bgm/genre-selection/Waacking.mp3",
      youtubeId: "_E7SMkgHcsM",
      blurb: "빠른 디스코 비트 위로 양팔을 채찍처럼 휘두르며 무대를 찢어놓는 드라마틱한 장르. 눈이 못 따라갈 팔 속도와 모델 같은 포징, 압도적인 끼와 표정 연기가 핵심이다. 립싱크를 잘 하는 것도 도움이 됩니다.",
      killing: "팔이 안 보일 정도로 몰아치다가 순식간에 노래의 애티튜드와 맞추어 포즈를 꽂아 넣는 순간",
      relation: "direct",
      recommend: [{ crewId: "mestique", note: "Waacking 주력" }]
    },
    {
      id: "voguing",
      name: "Voguing",
      ko: "보깅",
      src: "./bgm/genre-selection/Vogueing.mp3",
      youtubeId: "56FcecuBrAc",
      blurb: "패션 잡지 〈VOGUE〉 모델들의 포즈에서 탄생한 런웨이 기반의 춤. 도도한 워킹, 화려한 손동작, 그리고 온몸을 바닥으로 내던지는 '딥(Dip)'까지 완벽한 디바의 서사를 그리고 있습니다.",
      killing: "우아하게 런웨이를 걷거나 머리카락을 넘기다가 사바닥으로 꽂히는 딥의 충격",
      relation: "near",
      recommend: [
        { crewId: "calvados", note: "런웨이·시어트리컬 코레오" },
        { crewId: "blacklabel", note: "힐·칼각 디렉팅" }
      ]
    },
    {
      id: "krumping",
      name: "Krumping",
      ko: "크럼프",
      src: "./bgm/genre-selection/Krumping.mp3",
      youtubeId: "KTrp9UAcLk0",
      blurb: "억눌린 분노와 에너지를 스톰핑(발구르기)과 체스트 팝(가슴 튕기기) 등으로 폭발시키는 가장 공격적인 스트릿 댄스. 당장이라도 싸울 듯한 거친 기세로 상대의 기를 눌러버리는 배틀 특화 장르입니다.",
      killing: "바닥이 울릴 정도로 강렬하게 움직이는 관절들에서 느껴지는 압도적인 타격감",
      relation: "direct",
      recommend: [{ crewId: "blacklabel", note: "Krump를 상업 코레오와 결합" }]
    },
    {
      id: "choreography",
      name: "Choreography",
      ko: "코레오그래피",
      src: "./bgm/genre-selection/Choreography.mp3",
      youtubeId: "EY25JsOzqpQ",
      blurb: "특정 장르에 갇히지 않고 곡의 서사와 가사를 안무로 시각화하는 디렉팅의 영역. 솔로 배틀보다 '무대 전체를 어떻게 설계하고 시선을 뺏을 것인가'에 모든 승부를 걸고 있습니다. 아이돌 안무도 코레오그래피에 포함됩니다.",
      killing: "음악의 하이라이트와 완벽하게 맞아떨어지는 동선 전환과 칼군무",
      relation: "direct",
      recommend: [
        { crewId: "calvados", note: "Choreography 주력" },
        { crewId: "blacklabel", note: "Choreography 주력" }
      ]
    },
    {
      id: "contemporary",
      name: "Contemporary",
      ko: "컨템포러리",
      src: "./bgm/genre-selection/Contemporary.mp3",
      youtubeId: "G5SeUf2anO8",
      blurb: "바닥을 기고 공중을 가로지르며 감정의 바닥까지 끌어올리는 현대무용 기반 장르. 스트릿의 날것과 만나면 우아함 대신 서늘하고 기괴한 예술적 압도감이 완성됩니다.",
      killing: "몸을 리본처럼 풀듯이 움직이다가 숨을 죽이며 만들어내는 숨 막히는 정적",
      relation: "direct",
      recommend: [
        { crewId: "mestique", note: "Contemporary 주력" },
        { crewId: "calvados", note: "다크 컨템포러리 질감" }
      ]
    }
  ]
};

window.DSBG = DSBG;
