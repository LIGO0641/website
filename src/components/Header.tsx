import { getNavigation, getSettings, getProductsByCategory } from '@/lib/content';
import HeaderClient from './HeaderClient';

/** 顶部导航（服务端）：取站点设置/导航/产品分组数据，交互与透明态由 HeaderClient 处理。 */
export default async function Header() {
  const settings = await getSettings();
  const nav = await getNavigation();
  const grouped = (await getProductsByCategory()).filter((g) => g.products.length > 0);

  return (
    <HeaderClient
      logoText={settings.logoText}
      companyName={settings.companyName}
      nav={nav}
      grouped={grouped}
    />
  );
}
