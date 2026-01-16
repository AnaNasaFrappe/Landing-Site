// styles.js
const BRAND_COLORS = {
  primary: "#007E7A",
  accent: "#FFC93C",
  success: "#5DBB63",
  lightBg: "#CAE9FF",
};

export const styles = {
  paddingX: "sm:px-16 px-6",
  // ...other padding

  heroHeadText: `font-black text-[${BRAND_COLORS.primary}] lg:text-[80px] ...`,
  heroSubText: `text-[${BRAND_COLORS.accent}] font-medium lg:text-[30px] ...`,
  sectionHeadText: `text-[${BRAND_COLORS.primary}] font-black md:text-[60px] ...`,
  sectionSubText: `text-[${BRAND_COLORS.accent}] uppercase tracking-wider ...`,
};