import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import AffiliateLink from './components/AffiliateLink.vue';
import CouponCopyButton from './components/CouponCopyButton.vue';
import IndustrialTerminal3D from './components/IndustrialTerminal3D.vue';
import BrandComparator from './components/BrandComparator.vue';
import ClientHandbook from './components/ClientHandbook.vue';
import CouponCenter from './components/CouponCenter.vue';
import RankingBoard from './components/RankingBoard.vue';
import PlansDirectory from './components/PlansDirectory.vue';
import BrandDirectory from './components/BrandDirectory.vue';
import BrandHeaderCard from './components/BrandHeaderCard.vue';
import FaqAccordion from './components/FaqAccordion.vue';
import ArticleArchive from './components/ArticleArchive.vue';
import AiToolsShowcase from './components/AiToolsShowcase.vue';
import './styles/custom.css';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('AffiliateLink', AffiliateLink);
    app.component('CouponCopyButton', CouponCopyButton);
    app.component('IndustrialTerminal3D', IndustrialTerminal3D);
    app.component('BrandComparator', BrandComparator);
    app.component('ClientHandbook', ClientHandbook);
    app.component('CouponCenter', CouponCenter);
    app.component('RankingBoard', RankingBoard);
    app.component('PlansDirectory', PlansDirectory);
    app.component('BrandDirectory', BrandDirectory);
    app.component('BrandHeaderCard', BrandHeaderCard);
    app.component('FaqAccordion', FaqAccordion);
    app.component('ArticleArchive', ArticleArchive);
    app.component('AiToolsShowcase', AiToolsShowcase);
  },
} satisfies Theme;
