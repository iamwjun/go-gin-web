import type { ThemeConfig } from 'antd';

export const industrialTheme: ThemeConfig = {
  token: {
    colorPrimary: '#8D5EF9',
    colorInfo: '#8D5EF9',
    colorSuccess: '#6CCF5C',
    colorWarning: '#FFB22B',
    colorError: '#EF5350',
    colorText: '#FFFFFF',
    colorTextHeading: '#FFFFFF',
    colorTextSecondary: '#A0A0A0',
    colorTextTertiary: '#7A7A7A',
    colorTextDisabled: '#5A5A5A',
    colorBgBase: '#1F1B2D',
    colorBgLayout: '#1F1B2D',
    colorBgContainer: '#28243D',
    colorBgElevated: '#28243D',
    colorBgTextHover: '#36324D',
    colorBgSpotlight: '#28243D',
    colorBorder: '#36324D',
    colorBorderSecondary: '#4A4565',
    colorSplit: '#36324D',
    borderRadius: 6,
    borderRadiusLG: 8,
    borderRadiusSM: 4,
    fontSize: 13,
    lineHeight: 1.5,
    fontWeightStrong: 600,
  },

  components: {
    Descriptions: {
      labelColor: '#FFFFFF',
    },
    Card: {
      paddingLG: 16,
      borderRadiusLG: 6,
      headerBg: '#28243D',
      colorBorderSecondary: '#36324D',
    },
    Collapse: {
      colorBorder: '#95A5A6',
      colorBorderSecondary: '#95A5A6',
    },
    Table: {
      headerBg: '#28243D',
      headerColor: '#FFFFFF',
      rowHoverBg: '#36324D',
      borderColor: '#36324D',
      colorTextHeading: '#FFFFFF',
    },
    Button: {
      controlHeight: 32,
      borderRadius: 6,
      fontWeight: 600,
      primaryColor: '#FFFFFF',
    },
    Tooltip: {
      colorBgSpotlight: '#28243D',
      colorTextLightSolid: '#FFFFFF',
      borderRadius: 6,
    },
    Tag: {
      defaultBg: '#36324D',
      defaultColor: '#FFFFFF',
    },
    Menu: {
      itemBg: '#1F1B2D',
      subMenuItemBg: '#28243D',
      itemSelectedBg: '#8D5EF9',
      itemSelectedColor: '#FFFFFF',
      itemHoverBg: '#36324D',
      itemActiveBg: '#8D5EF9',
      itemHoverColor: '#8D5EF9',
      colorText: '#FFFFFF',
    },
    Layout: {
      headerBg: '#1F1B2D',
      siderBg: '#1F1B2D',
      bodyBg: '#1F1B2D',
    },
    Input: {
      colorBorder: '#36324D',
      hoverBorderColor: '#8D5EF9',
      activeBorderColor: '#8D5EF9',
    },
    Select: {
      colorBorder: '#36324D',
      hoverBorderColor: '#8D5EF9',
      optionSelectedBg: '#36324D',
    },
    Badge: {
      colorError: '#EF5350',
      colorWarning: '#FFB22B',
      colorSuccess: '#6CCF5C',
    },
    Progress: {
      defaultColor: '#8D5EF9',
      remainingColor: '#36324D',
    },
    Divider: {
      colorSplit: '#36324D',
    },
    Typography: {
      colorText: '#FFFFFF',
    },
  },
};
