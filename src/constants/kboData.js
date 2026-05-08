export const todayGames = [
    { away: 'HH', home: 'HT', aP: '정우주', hP: '양현종', loc: '광주', score: '0:0' },
    { away: 'NC', home: 'SK', aP: '테일러', hP: '타케다', loc: '인천', score: '0:0' },
    { away: 'WO', home: 'SS', aP: '박정훈', hP: '원태인', loc: '대구', score: '0:0' },
    { away: 'LT', home: 'KT', aP: '박세웅', hP: '고영표', loc: '수원', score: '0:0' },
    { away: 'OB', home: 'LG', aP: '최민석', hP: '톨허스트', loc: '잠실', score: '0:0' }
];

export const kboClubs = [
    {
        id: 'HT',
        name: 'KIA 타이거즈',
        color: '#C70125',
        stadium: '광주 기아 챔피언스 필드',
        titles: '11회',
        stadiumDesc: '메이저리그식 개방형 구조를 채택하여 관람 시야가 매우 탁 트여 있습니다.',
        identity: '강렬한 레드 컬러는 전통의 우승 명가로서의 자부심을 상징합니다.'
    },
    {
        id: 'SS',
        name: '삼성 라이온즈',
        color: '#074CA1',
        stadium: '대구 삼성 라이온즈 파크',
        titles: '8회',
        stadiumDesc: '국내 최초의 팔각형 다이아몬드 구장으로 현장감이 압도적입니다.',
        identity: '블루 컬러는 정직한 스포츠맨십과 푸른 하늘처럼 넓은 역사를 의미합니다.'
    },
    {
        id: 'LG',
        name: 'LG 트윈스',
        color: '#C00043',
        stadium: '서울 잠실 야구장',
        titles: '3회',
        stadiumDesc: '국내 최대 규모의 구장으로 열기 가득한 응원 문화가 일품입니다.',
        identity: '버건디 레드와 스트라이프는 서울의 세련된 감각을 표현합니다.'
    },
    {
        id: 'OB',
        name: '두산 베어스',
        color: '#131230',
        stadium: '서울 잠실 야구장',
        titles: '6회',
        stadiumDesc: '잠실 야구장의 역사적인 명승부들을 함께 만들어온 한국 야구의 성지입니다.',
        identity: '네이비 컬러는 흔들리지 않는 곰의 우직함과 수비 야구의 정수를 담고 있습니다.'
    },
    {
        id: 'HH',
        name: '한화 이글스',
        color: '#FF6600',
        stadium: '대전 한화생명 이글스파크',
        titles: '1회',
        stadiumDesc: '팬들이 직접 고기를 구우며 관람할 수 있는 이색적인 문화를 보유하고 있습니다.',
        identity: '오렌지 컬러는 불꽃처럼 타오르는 에너지와 행복 야구를 상징합니다.'
    },
    {
        id: 'NC',
        name: 'NC 다이노스',
        color: '#315288',
        stadium: '창원 NC 파크',
        titles: '1회',
        stadiumDesc: '에스컬레이터와 360도 개방형 콘코스 등 메이저리그급 편의성을 제공합니다.',
        identity: '마린 블루와 골드는 창원 바다의 기상과 도전 정신을 나타냅니다.'
    },
    {
        id: 'KT',
        name: 'KT 위즈',
        color: '#000000',
        stadium: '수원 KT 위즈 파크',
        titles: '1회',
        stadiumDesc: 'IT 기술이 접목된 스마트 스타디움으로 쾌적한 디지털 환경이 특징입니다.',
        identity: '블랙과 화이트는 마법사의 신비로운 힘과 혁신적인 기술력을 상징합니다.'
    },
    {
        id: 'SK',
        name: 'SSG 랜더스',
        color: '#CE0E2D',
        stadium: '인천 SSG 랜더스 필드',
        titles: '5회',
        stadiumDesc: '빅보드 전광판과 바비큐존 등 스포테인먼트의 중심지입니다.',
        identity: '강렬한 레드는 인천의 개척자 정신과 강력한 파워 배팅을 의미합니다.'
    },
    {
        id: 'LT',
        name: '롯데 자이언츠',
        color: '#002955',
        stadium: '부산 사직 야구장',
        titles: '2회',
        stadiumDesc: '세상에서 가장 큰 노래방이라 불리는 뜨거운 열기의 구장입니다.',
        identity: '짙은 감청색은 부산 바다의 힘과 거인처럼 웅장한 스케일을 상징합니다.'
    },
    {
        id: 'WO',
        name: '키움 히어로즈',
        color: '#820024',
        stadium: '서울 고척 스카이돔',
        titles: '0회',
        stadiumDesc: '국내 유일의 돔 구장으로 기상 조건과 상관없이 쾌적한 관람이 가능합니다.',
        identity: '버건디 컬러는 자립형 구단의 독립 정신과 신인의 패기를 담고 있습니다.'
    }
];

export const playersData = [

    {
        id: "HT_1", name: "김도영", team: "KIA", pos: "내야수",
        radar: [{ subject: "파워", A: 145 }, { subject: "주력", A: 148 }, { subject: "선구안", A: 110 }, { subject: "컨택", A: 135 }, { subject: "수비", A: 125 }]
    },
    {
        id: "HT_2", name: "양현종", team: "KIA", pos: "투수",
        radar: [{ subject: "제구", A: 145 }, { subject: "구위", A: 125 }, { subject: "변화구", A: 140 }, { subject: "스테미나", A: 142 }, { subject: "구속", A: 144 }]
    },

    {
        id: "SS_1", name: "구자욱", team: "삼성", pos: "외야수",
        radar: [{ subject: "파워", A: 135 }, { subject: "주력", A: 125 }, { subject: "선구안", A: 130 }, { subject: "컨택", A: 145 }, { subject: "수비", A: 120 }]
    },
    {
        id: "SS_2", name: "원태인", team: "삼성", pos: "투수",
        radar: [{ subject: "제구", A: 142 }, { subject: "구위", A: 135 }, { subject: "변화구", A: 145 }, { subject: "스테미나", A: 138 }, { subject: "구속", A: 143 }]
    },

    {
        id: "LG_1", name: "홍창기", team: "LG", pos: "외야수",
        radar: [{ subject: "파워", A: 105 }, { subject: "주력", A: 130 }, { subject: "선구안", A: 150 }, { subject: "컨택", A: 148 }, { subject: "수비", A: 125 }]
    },

    {
        id: "OB_1", name: "양의지", team: "두산", pos: "포수",
        radar: [{ subject: "파워", A: 140 }, { subject: "주력", A: 85 }, { subject: "선구안", A: 145 }, { subject: "컨택", A: 142 }, { subject: "수비", A: 148 }]
    },

    {
        id: "HH_1", name: "류현진", team: "한화", pos: "투수",
        radar: [{ subject: "제구", A: 149 }, { subject: "구위", A: 130 }, { subject: "변화구", A: 148 }, { subject: "스테미나", A: 120 }, { subject: "구속", A: 142 }]
    },
    {
        id: "HH_2", name: "노시환", team: "한화", pos: "내야수",
        radar: [{ subject: "파워", A: 148 }, { subject: "주력", A: 95 }, { subject: "선구안", A: 125 }, { subject: "컨택", A: 130 }, { subject: "수비", A: 135 }]
    },

    {
        id: "NC_1", name: "박건우", team: "NC", pos: "외야수",
        radar: [{ subject: "파워", A: 130 }, { subject: "주력", A: 120 }, { subject: "선구안", A: 135 }, { subject: "컨택", A: 146 }, { subject: "수비", A: 130 }]
    },

    {
        id: "SK_1", name: "최정", team: "SSG", pos: "내야수",
        radar: [{ subject: "파워", A: 149 }, { subject: "주력", A: 110 }, { subject: "선구안", A: 135 }, { subject: "컨택", A: 128 }, { subject: "수비", A: 142 }]
    },

    {
        id: "KT_1", name: "강백호", team: "한화", pos: "지명타자",
        radar: [{ subject: "파워", A: 145 }, { subject: "주력", A: 105 }, { subject: "선구안", A: 130 }, { subject: "컨택", A: 140 }, { subject: "수비", A: 90 }]
    },

    {
        id: "LT_1", name: "윤동희", team: "롯데", pos: "외야수",
        radar: [{ subject: "파워", A: 125 }, { subject: "주력", A: 135 }, { subject: "선구안", A: 120 }, { subject: "컨택", A: 138 }, { subject: "수비", A: 130 }]
    },

    {
        id: "WO_1", name: "이주형", team: "키움", pos: "외야수",
        radar: [{ subject: "파워", A: 120 }, { subject: "주력", A: 142 }, { subject: "선구안", A: 125 }, { subject: "컨택", A: 140 }, { subject: "수비", A: 115 }]
    }
];