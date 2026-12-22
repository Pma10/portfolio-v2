import chez from './img/chez.webp';
import panelConsole from './img/panel-console.webp';
import panelDashboard from './img/panel-dashboard.webp';
import panelFiles from './img/panel-files.webp';
import panelIcon from './img/panel.svg';
import pvpconnect from './img/pvpconnect.webp';
import schoollog from './img/schoollog.webp';

/** color는 카드 배경, text는 그 위의 글자색이다. 둘의 명도 대비는 7:1 이상으로 맞춘다. detail은 short에 이어 읽는 휴대폰용 짧은 설명이다. */
export const projects = [
	{
		id: 'pvpconnect',
		name: 'PVPCONNECT',
		kind: '게임 서버',
		short: '마인크래프트 PVP 연습 서버',
		color: '#000000',
		text: '#ffffff',
		icon: pvpconnect,
		about:
			'플레이어들이 PVP를 연습하는 마인크래프트 서버입니다. 게임 로직과 데이터 저장부터 배포, 장애 대응까지 직접 맡고 있습니다.',
		detail: '게임 로직과 데이터 저장부터 배포, 장애 대응까지 직접 맡고 있습니다.',
		stack: 'Kotlin, Paper API, MongoDB, FastAPI, Linux',
		links: [
			['서버 정보', 'https://minelist.kr/servers/pvpconnect.xyz'],
			['디스코드', 'https://discord.pvpconnect.xyz']
		]
	},
	{
		id: 'panel',
		name: 'Panel',
		kind: '관리 패널',
		short: 'Go로 만든 마인크래프트 서버 패널',
		color: '#1d4fc4',
		text: '#ffffff',
		icon: panelIcon,
		screens: [
			['대시보드', panelDashboard],
			['콘솔', panelConsole],
			['파일', panelFiles]
		],
		about:
			'브라우저에서 마인크래프트 서버를 관리하는 패널입니다. 실행 파일 하나로 동작하고, 패널을 껐다 켜도 서버는 계속 돌아갑니다.',
		detail: '브라우저에서 서버를 관리합니다. 실행 파일 하나로 동작하고, 패널을 껐다 켜도 서버는 계속 돌아갑니다.',
		stack: 'Go, JavaScript',
		links: [['GitHub', 'https://github.com/Pma10/Panel']]
	},
	{
		id: 'schoollog',
		name: 'SchoolLOG',
		kind: '학교 앱',
		short: '급식, 시간표, 수행평가를 한곳에서',
		color: '#b494f0',
		text: '#140a26',
		icon: schoollog,
		about:
			'전국 어느 학교든 검색해서 급식과 시간표, 수행평가 일정을 보는 웹앱입니다. 잊지 않도록 푸시 알림도 보냅니다.',
		detail: '전국 어느 학교든 검색해서 볼 수 있고, 잊지 않도록 푸시 알림도 보냅니다.',
		stack: 'TypeScript, PostgreSQL, Docker',
		links: [
			['사이트 열기', 'https://schoollog.pma.kr'],
			['GitHub', 'https://github.com/Pma10/SchoolLOG']
		]
	},
	{
		id: 'chez',
		name: 'Chez',
		kind: '알림 봇',
		short: '치지직 방송 시작 알림 봇',
		color: '#262827',
		text: '#ffffff',
		icon: chez,
		about: '치지직 방송이 시작되면 디스코드로 알려주는 봇입니다.',
		detail: '치지직 방송이 시작되면 디스코드로 알려줍니다.',
		stack: 'Python, Discord.py, Docker',
		links: [['대시보드 열기', 'https://chez.pma.kr']]
	}
];

export const skills = [
	['언어', ['Kotlin', 'Java', 'Go', 'Python', 'TypeScript', 'JavaScript']],
	['백엔드', ['FastAPI', 'Spring', 'Node.js', 'Flask', 'Paper API', 'Discord.py']],
	['프론트엔드', ['Svelte', 'React', 'Next.js']],
	['데이터베이스와 운영', ['MongoDB', 'PostgreSQL', 'Linux', 'Docker']]
];
