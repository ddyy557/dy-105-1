import { BuildingData, BuildingUsage, USAGE_COLORS } from '../types';

const usages: BuildingUsage[] = ['commercial', 'residential', 'office', 'public'];

const buildingNames: Record<BuildingUsage, string[]> = {
  commercial: ['银河购物中心', '金茂广场', '财富中心', '星光百货', '盛世商都', '万象城', '银泰百货', '恒隆广场', 'SKP购物中心', '国贸商城', '东方广场', '时代天街', '万达广场', '合生汇', '大悦城'],
  residential: ['阳光花园', '翠湖天地', '星河湾', '绿城玫瑰园', '万科翡翠', '保利天悦', '融创壹号院', '中海紫御', '龙湖天街', '华润置地', '碧桂园凤凰城', '恒大华府', '雅居乐', '华侨城', '世纪城'],
  office: ['环球金融中心', '国贸大厦', '中信大厦', '平安金融中心', '金茂大厦', '环球贸易中心', '财富大厦', '时代广场', '金融街中心', '中关村大厦', '望京SOHO', '三里屯太古里', 'CBD国际大厦', '金融中心', '企业天地'],
  public: ['市民中心', '城市图书馆', '科技馆', '博物馆', '大剧院', '会展中心', '体育中心', '文化宫', '美术馆', '青少年活动中心', '国际会议中心', '展览馆', '档案馆', '规划馆', '天文馆'],
};

const descriptions: Record<BuildingUsage, string[]> = {
  commercial: ['集购物、餐饮、娱乐于一体的大型商业综合体', '汇聚全球顶级品牌的高端购物中心', '时尚潮流聚集地，年轻人的打卡圣地', '社区型商业中心，满足日常消费需求', '轻奢主题购物中心，品质生活新选择'],
  residential: ['高端精品住宅，城市精英的理想居所', '生态宜居社区，绿化率达40%', '配套完善的现代化居住社区', '低密度花园洋房，舒适宜居', '地铁上盖物业，交通便利'],
  office: ['5A级智能写字楼，企业总部首选', '绿色建筑认证，节能环保办公', '共享办公空间，灵活租赁', '企业孵化器，助力创业梦想', '金融中心地标，世界500强聚集地'],
  public: ['城市文化新地标，市民精神家园', '科普教育基地，寓教于乐', '大型活动举办场所，城市名片', '艺术展示空间，提升城市品位', '公共服务中心，便民利民'],
};

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateBuildings(): BuildingData[] {
  const buildings: BuildingData[] = [];
  let idCounter = 0;

  const nameUsageCount: Record<BuildingUsage, number> = {
    commercial: 0,
    residential: 0,
    office: 0,
    public: 0,
  };

  for (let ring = 0; ring < 6; ring++) {
    const innerRadius = ring * 6;
    const outerRadius = (ring + 1) * 6;
    const buildingsInRing = ring === 0 ? 8 : 8 + ring * 6;

    for (let i = 0; i < buildingsInRing; i++) {
      const angle = (i / buildingsInRing) * Math.PI * 2;
      const radius = innerRadius + Math.random() * (outerRadius - innerRadius);
      
      const x = Math.cos(angle) * radius + (Math.random() - 0.5) * 2;
      const z = Math.sin(angle) * radius + (Math.random() - 0.5) * 2;

      let height: number;
      if (ring === 0) {
        height = randomInt(20, 35);
      } else if (ring <= 2) {
        height = randomInt(12, 25);
      } else if (ring <= 4) {
        height = randomInt(6, 15);
      } else {
        height = randomInt(2, 10);
      }

      const width = randomInt(2, 4);
      const depth = randomInt(2, 4);

      const usage = randomChoice(usages);
      const colors = USAGE_COLORS[usage];
      
      const nameIndex = nameUsageCount[usage] % buildingNames[usage].length;
      const name = buildingNames[usage][nameIndex];
      nameUsageCount[usage]++;

      const description = randomChoice(descriptions[usage]);

      buildings.push({
        id: `building-${idCounter++}`,
        name,
        position: [x, height / 2, z],
        size: [width, height, depth],
        usage,
        height: height * 3,
        description,
        color: colors.day,
        nightColor: colors.night,
        delay: (ring * 0.1) + (i * 0.02),
      });
    }
  }

  return buildings;
}

export const BUILDINGS_DATA: BuildingData[] = generateBuildings();
