/**
 * 覆写 navbar item 类型映射：把原版 html 项替换为右上角中英文同页切换器。
 * 本站未使用其它 html 类型 navbar item，不影响既有导航。
 */
import DefaultComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import LocaleSwitcher from './LocaleSwitcher';

export default {
  ...DefaultComponentTypes,
  html: LocaleSwitcher,
};
