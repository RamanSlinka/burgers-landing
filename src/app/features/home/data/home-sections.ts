import {NavItem} from '@layout/site-header/nav-item.model';

export type HomeSectionId = 'why' | 'products' | 'order';

export const HOME_NAV_ITEMS: NavItem<HomeSectionId>[] = [
  {id: 'why', label: 'header.why'},
  {id: 'products', label: 'header.menu'},
  {id: 'order', label: 'header.ordering'},
];
