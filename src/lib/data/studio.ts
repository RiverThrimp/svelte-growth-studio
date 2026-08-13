export type CaseStudy = {
	tag: string;
	title: string;
	description: string;
	metric: string;
	metricLabel: string;
	accent: string;
};

export const services = [
	{
		number: '01',
		title: '增长定位',
		copy: '把模糊的产品价值，收敛成用户一眼能懂、愿意行动的叙事。'
	},
	{
		number: '02',
		title: '内容系统',
		copy: '从官网到销售材料，建立可以持续迭代的内容资产与发布节奏。'
	},
	{
		number: '03',
		title: 'AI 工作流',
		copy: '把重复的研究、整理与交付，连接成团队真正会使用的自动化流程。'
	}
];

export const caseStudies: CaseStudy[] = [
	{
		tag: 'B2B SaaS',
		title: '重新组织复杂产品的第一句话',
		description: '为数据工具团队梳理定位、官网结构和一套可复用的演示叙事。',
		metric: '2.4×',
		metricLabel: '有效询盘增长',
		accent: 'lime'
	},
	{
		tag: 'Creator tools',
		title: '把试用路径变成一场轻盈的对话',
		description: '用引导型落地页和 7 天内容旅程，降低新用户的理解成本。',
		metric: '38%',
		metricLabel: '激活率提升',
		accent: 'violet'
	},
	{
		tag: 'AI workflow',
		title: '让内容运营有了第二个大脑',
		description: '将客户洞察、内容生产与效果复盘整合进一个可见的工作流。',
		metric: '11h',
		metricLabel: '每周节省时间',
		accent: 'orange'
	}
];

export type LeadStatus = '新线索' | '已沟通' | '方案中' | '已成交';

export type Lead = {
	id: string;
	company: string;
	contact: string;
	source: string;
	budget: string;
	status: LeadStatus;
	updatedAt: string;
};

export const initialLeads: Lead[] = [
	{
		id: 'L-024',
		company: 'Northstar Labs',
		contact: '林喆',
		source: '官网询盘',
		budget: '¥80k–120k',
		status: '方案中',
		updatedAt: '今天 10:42'
	},
	{
		id: 'L-023',
		company: 'Morrow Studio',
		contact: '张雨',
		source: '内容下载',
		budget: '¥30k–50k',
		status: '已沟通',
		updatedAt: '昨天 16:18'
	},
	{
		id: 'L-022',
		company: 'Fieldnote',
		contact: '周明',
		source: '转介绍',
		budget: '¥120k+',
		status: '已成交',
		updatedAt: '昨天 11:04'
	},
	{
		id: 'L-021',
		company: 'Layer One',
		contact: '陈书',
		source: '官网询盘',
		budget: '待确认',
		status: '新线索',
		updatedAt: '周一 09:20'
	}
];
