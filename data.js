/* DSBG content bank.
   Edit crews, genre copy, YouTube ids, and audio paths here.
   youtubeId accepts a video id or a full YouTube URL.
   "PLACEHOLDER_ID" (or an empty string) shows the standby screen.
   Asset filenames are exact — do not rename them. */

const DSBG = {
  crews: [
    {
      id: "taekana",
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
            "전일본 주니어 힙합 배틀 챔피언 출신",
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
      youtubeId: "PLACEHOLDER_ID",
      lines: [
        "손목과 팔꿈치를 락(Lock)으로 끊어, 비트의 강박을 눈에 보이게 만든다.",
        "펑크 그루브 위에서 포인트, 업락, 스탑이 한 프레이즈로 이어진다."
      ],
      watch: "손이 멈추는 박과, 바로 다음 박에 다시 걸리는 타이밍을 본다.",
      relation: "direct",
      recommend: [{ crewId: "taekana", note: "Locking 주력" }]
    },
    {
      id: "popping",
      name: "Popping",
      ko: "팝핀",
      src: "./bgm/genre-selection/Popping.mp3",
      youtubeId: "PLACEHOLDER_ID",
      lines: [
        "근육을 짧게 수축해 히트(hit)를 만들고, 그 잔상을 웨이브로 넘긴다.",
        "아이솔레이션과 애니메이션은 관절을 하나씩 분리해 보여 주는 기술이다."
      ],
      watch: "온몸이 멈춘 것처럼 보일 때, 실제로 움직이는 부위가 어디인지 본다.",
      relation: "direct",
      recommend: [{ crewId: "taekana", note: "Popping 주력" }]
    },
    {
      id: "hiphop",
      name: "Hip-Hop",
      ko: "힙합",
      src: "./bgm/genre-selection/Hip-hop.mp3",
      youtubeId: "PLACEHOLDER_ID",
      lines: [
        "무릎과 가슴으로 바닥을 누르는 바운스가 이 장르의 기본 박이다.",
        "그루브, 풋워크, 파워가 한 프레이즈 안에서 태도와 함께 섞인다."
      ],
      watch: "팔 모양보다 골반과 체중이 박에 떨어지는 위치를 본다.",
      relation: "direct",
      recommend: [{ crewId: "freakout", note: "Hip-Hop 주력" }]
    },
    {
      id: "breaking",
      name: "Breaking",
      ko: "브레이킹",
      src: "./bgm/genre-selection/Breaking.mp3",
      youtubeId: "PLACEHOLDER_ID",
      lines: [
        "탑락, 풋워크, 프리즈, 파워무브가 바닥 위에서 한 라운드를 이룬다.",
        "회전수보다 착지와, 다음 동작으로 넘어가는 연결이 실력을 가른다."
      ],
      watch: "손이 바닥에 닿기 전과, 프리즈에서 풀리는 순간을 본다.",
      relation: "direct",
      recommend: [{ crewId: "strikers", note: "Breaking 주력" }]
    },
    {
      id: "waacking",
      name: "Waacking",
      ko: "왁킹",
      src: "./bgm/genre-selection/Waacking.mp3",
      youtubeId: "PLACEHOLDER_ID",
      lines: [
        "팔을 채찍처럼 휘두르고, 끝에서 포즈로 음악을 자른다.",
        "디스코 비트 위의 팔 라인, 롤, 포인트가 기본 어휘다."
      ],
      watch: "손끝이 그리는 원과, 손이 얼굴 옆에서 멈추는 각도를 본다.",
      relation: "direct",
      recommend: [{ crewId: "mestique", note: "Waacking 주력" }]
    },
    {
      id: "voguing",
      name: "Voguing",
      ko: "보깅",
      src: "./bgm/genre-selection/Vogueing.mp3",
      youtubeId: "PLACEHOLDER_ID",
      lines: [
        "런웨이 워크, 핸드 퍼포먼스, 덕워크, 스핀과 딥이 기본 구성이다.",
        "패션 포즈를 연속된 동작으로 바꾸며, 카메라 앞의 각을 만든다."
      ],
      watch: "손 모양, 턱선, 어깨가 동시에 만드는 포즈의 실루엣을 본다.",
      relation: "near",
      recommend: [
        { crewId: "calvados", note: "런웨이·시어트리컬 코레오" },
        { crewId: "blacklabel", note: "힐·칼각 디렉팅" }
      ]
    },
    {
      id: "krumping",
      name: "Krumping",
      ko: "크럼핑",
      src: "./bgm/genre-selection/Krumping.mp3",
      youtubeId: "PLACEHOLDER_ID",
      lines: [
        "가슴을 강타하는 암스와 스톰프가 에너지를 바깥으로 터뜨린다.",
        "동작은 거칠어 보여도, 히트의 끝점은 박자에 정확히 붙어야 한다."
      ],
      watch: "가슴과 팔이 같은 박에 맞는 지점, 그리고 그 직후의 정지를 본다.",
      relation: "direct",
      recommend: [{ crewId: "blacklabel", note: "Krump를 상업 코레오와 결합" }]
    },
    {
      id: "choreography",
      name: "Choreography",
      ko: "코레오그래피",
      src: "./bgm/genre-selection/Choreography.mp3",
      youtubeId: "PLACEHOLDER_ID",
      lines: [
        "여러 장르의 어휘를 대형, 동선, 유니슨으로 엮는 안무 장르다.",
        "8카운트의 하이라이트와, 시선이 모이는 포인트가 작품을 지탱한다."
      ],
      watch: "여럿이 같은 박에 맞는 구간과, 대형에서 혼자 남는 카운트를 본다.",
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
      youtubeId: "PLACEHOLDER_ID",
      lines: [
        "호흡, 바닥, 관절의 구부러짐으로 장면의 무게를 옮기는 장르다.",
        "스트릿과 만나면 라인이 낮아지고, 동작 사이의 공백이 길어진다."
      ],
      watch: "큰 동작보다 동작과 동작 사이, 숨이 바뀌는 지점을 본다.",
      relation: "direct",
      recommend: [
        { crewId: "mestique", note: "Contemporary 주력" },
        { crewId: "calvados", note: "다크 컨템포러리 질감" }
      ]
    }
  ]
};

window.DSBG = DSBG;
