'use strict';

var obsidian = require('obsidian');
var crypto = require('crypto');

/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */

function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

// English
var en = {
    // >>>Common Settings:
    VIEW_MODE_NAME: 'Choose a mode to view images',
    VIEW_MODE_NORMAL: '🖼 Normal',
    VIEW_MODE_PIN: '📌 Pin',
    RESET: 'reset to default',
    // >>>View Trigger Settings:
    VIEW_TRIGGER_SETTINGS: 'View trigger',
    VIEW_IMAGE_GLOBAL_NAME: 'Click and view an image globally',
    VIEW_IMAGE_GLOBAL_DESC: 'You can zoom, rotate, drag, and invert it on the popup layer when clicking an image.',
    VIEW_IMAGE_IN_EDITOR_NAME: 'Click and view an image in the Editor Area',
    VIEW_IMAGE_IN_EDITOR_DESC: 'Turn on this option if you want to click and view an image in the Editor Area.',
    // CPB = COMMUNITY_PLUGINS_BROWSER
    VIEW_IMAGE_IN_CPB_NAME: 'Click and view an image in the Community Plugins browser',
    VIEW_IMAGE_IN_CPB_DESC: 'Turn on this option if you want to click and view an image in the Community Plugins browser.',
    VIEW_IMAGE_WITH_A_LINK_NAME: 'Click and view an image with a link',
    VIEW_IMAGE_WITH_A_LINK_DESC: 'Turn on this option if you want to click and view an image with a link. (NOTE: The browser will be opened for you to visit the link and the image will be popped up for being viewed at the same time when you click the image.)',
    VIEW_IMAGE_OTHER_NAME: 'Click and view in the other areas except the above',
    VIEW_IMAGE_OTHER_DESC: 'Except for the above mentioned, it also supports other areas, like some modal user interface components.',
    // >>> PIN_MODE_SETTINGS
    PIN_MODE_SETTINGS: "Pin mode",
    PIN_MODE_NAME: "📌 Pin an image",
    PIN_MODE_DESC: "You can pin an image onto the top of the screen. And have more options by right click. (press Esc to close the image where your mouse cursor is hovering)",
    PIN_MAXIMUM_NAME: "The maximum images you can pin",
    PIN_COVER_NAME: "Cover mode",
    PIN_COVER_DESC: "After those pinned images reach maximum, you can cover the earliest pinned image when you click an image once again.",
    PIN_MAXIMUM_NOTICE: "Exceeded maximum images you can pin (non cover mode)",
    // >>>View Detail Settings:
    VIEW_DETAILS_SETTINGS: 'View details',
    IMAGE_MOVE_SPEED_NAME: 'Set the moving speed of the image',
    IMAGE_MOVE_SPEED_DESC: 'When you move an image on the popup layer by keyboard (up, down, left, right), the moving speed of the image can be set here.',
    IMAGE_TIP_TOGGLE_NAME: "Display the image's zoom number",
    IMAGE_TIP_TOGGLE_DESC: "Turn on this option if you want to display the zoom number when you zoom the image.",
    IMG_FULL_SCREEN_MODE_NAME: 'Full-screen preview mode',
    // preview mode options:
    FIT: 'Fit',
    FILL: 'Fill',
    STRETCH: 'Stretch',
    IMG_VIEW_BACKGROUND_COLOR_NAME: "Background color of the previewed image (Only support the image with transparent background)",
    // >>>Image Border Settings:
    IMAGE_BORDER_SETTINGS: 'Image border',
    IMAGE_BORDER_TOGGLE_NAME: "Display the image's border",
    IMAGE_BORDER_TOGGLE_DESC: "The clicked image's border can be displayed after you exit previewing and close the popup layer.",
    IMAGE_BORDER_WIDTH_NAME: "Image border width",
    IMAGE_BORDER_STYLE_NAME: "Image border style",
    IMAGE_BORDER_COLOR_NAME: "Image border color",
    // IMG_BORDER_WIDTH options:
    THIN: 'thin',
    MEDIUM: 'medium',
    THICK: 'thick',
    // IMG_BORDER_STYLE options:
    //HIDDEN: 'hidden',
    DOTTED: 'dotted',
    DASHED: 'dashed',
    SOLID: 'solid',
    DOUBLE: 'double',
    GROOVE: 'groove',
    RIDGE: 'ridge',
    INSET: 'inset',
    OUTSET: 'outset',
    // IMAGE_BORDER_COLOR_NAME options:
    BLACK: 'black',
    BLUE: 'blue',
    DARK_GREEN: 'dark green',
    GREEN: 'green',
    LIME: 'lime',
    STEEL_BLUE: 'steel blue',
    INDIGO: 'indigo',
    PURPLE: 'purple',
    GRAY: 'gray',
    DARK_RED: 'dark red',
    LIGHT_GREEN: 'light green',
    BROWN: 'brown',
    LIGHT_BLUE: 'light blue',
    SILVER: 'silver',
    RED: 'red',
    PINK: 'pink',
    ORANGE: 'orange',
    GOLD: 'gold',
    YELLOW: 'yellow',
    // >>>Gallery Navbar Settings:
    GALLERY_NAVBAR_SETTINGS: 'Gallery navbar (experimental)',
    GALLERY_NAVBAR_TOGGLE_NAME: "Display gallery navbar",
    GALLERY_NAVBAR_TOGGLE_DESC: "All of the images in the current pane view can be displayed at the bottom of the popup layer.",
    GALLERY_NAVBAR_DEFAULT_COLOR_NAME: "Background color of the gallery navbar (default state)",
    GALLERY_NAVBAR_HOVER_COLOR_NAME: "Background color of the gallery navbar (hovering state)",
    GALLERY_IMG_BORDER_TOGGLE_NAME: "Display the selected image on the gallery navbar",
    GALLERY_IMG_BORDER_TOGGLE_DESC: "When you select an image, the image's border will be displayed, so you can know which image is currently active.",
    GALLERY_IMG_BORDER_ACTIVE_COLOR_NAME: 'Border color of the selected image',
    // >>>HOTKEYS_SETTINGS:
    HOTKEY_SETTINGS: "Hotkeys",
    HOTKEY_SETTINGS_DESC: "📢 You cannot set the same hotkey for 'Move the image' and 'Switch the image' at the same time. (NOT SUPPORT in Pin Mode)",
    MOVE_THE_IMAGE_NAME: "Hotkey for moving the image",
    MOVE_THE_IMAGE_DESC: "You can move the image on the popup layer by hotkey.",
    SWITCH_THE_IMAGE_NAME: "Hotkey for switching the image",
    SWITCH_THE_IMAGE_DESC: "You can switch to the previous/next image on the gallery navbar by hotkey. (NOTE: You need to turn on 'Display gallery navbar' first, if you wanna use this hotkey.)",
    DOUBLE_CLICK_TOOLBAR_NAME: "Double click",
    VIEW_TRIGGER_HOTKEY_NAME: "Hotkey for triggering viewing an image",
    VIEW_TRIGGER_HOTKEY_DESC: "When you set 'None', you can directly click and preview an image without holding any modifier keys; otherwise, you must hold the configured modifier keys to click and preview an image.",
    // MODIFIER_HOTKEYS
    NONE: "None",
    CTRL: "Ctrl",
    ALT: "Alt",
    SHIFT: "Shift",
    CTRL_ALT: "Ctrl+Alt",
    CTRL_SHIFT: "Ctrl+Shift",
    SHIFT_ALT: "Shift+Alt",
    CTRL_SHIFT_ALT: "Ctrl+Shift+Alt",
    // toolbar icon title
    ZOOM_TO_100: "zoom to 100%",
    ZOOM_IN: "zoom in",
    ZOOM_OUT: "zoom out",
    FULL_SCREEN: 'full screen',
    REFRESH: "refresh",
    ROTATE_LEFT: "rotate left",
    ROTATE_RIGHT: "rotate right",
    SCALE_X: 'flip along x-axis',
    SCALE_Y: 'flip along y-axis',
    INVERT_COLOR: 'invert color',
    COPY: 'copy',
    CLOSE: 'close',
    // tip:
    COPY_IMAGE_SUCCESS: 'Copy the image successfully!',
    COPY_IMAGE_ERROR: 'Fail to copy the image!',
    CUT_IMAGE_SUCCESS: 'Cut the image successfully!',
    CUT_IMAGE_ERROR: 'Fail to cut the image!',
    DELETE_IMAGE_SUCCESS: 'Delete the image successfully!',
    // >>> Note Image Layout Settings:
    NOTE_IMAGE_LAYOUT_SETTINGS: 'Note image layout & default size',
    NOTE_IMAGE_LAYOUT_ENABLED_NAME: 'Enable smart image layout & default size',
    NOTE_IMAGE_LAYOUT_ENABLED_DESC: 'Default un-sized note images to a compact width, center them, add spacing, and wrap consecutive images into rows.',
    DEFAULT_IMAGE_WIDTH_NAME: 'Default image width (px)',
    DEFAULT_IMAGE_WIDTH_DESC: 'Default display width for images without an explicit |width in Markdown (e.g. 325).',
    IMAGES_PER_ROW_NAME: 'Images per row',
    IMAGES_PER_ROW_DESC: 'Maximum consecutive images placed on a single row before wrapping to the next line (default 2).',
    IMAGE_GRID_GAP_NAME: 'Image spacing (px)',
    IMAGE_GRID_GAP_DESC: 'Horizontal and vertical gap between adjacent images.',
    CENTER_NOTE_IMAGES_NAME: 'Center images in note',
    CENTER_NOTE_IMAGES_DESC: 'Center single images and image rows horizontally within the note.',
    UNIFORM_GRID_WIDTH_NAME: 'Uniform width for all images',
    UNIFORM_GRID_WIDTH_DESC: 'Apply the default width even to images that already have a manual |width suffix in Markdown.'
};

// 简体中文
var zhCN = {
    VIEW_MODE_NAME: '选择查看模式',
    VIEW_MODE_NORMAL: '🖼 普通',
    VIEW_MODE_PIN: '📌 贴图',
    // >>> 预览触发配置：
    VIEW_TRIGGER_SETTINGS: '预览触发配置',
    VIEW_IMAGE_GLOBAL_NAME: '支持全局预览图片',
    VIEW_IMAGE_GLOBAL_DESC: '开启后，在任何地方点击图片都可以弹出预览界面，可对图片进行缩放、旋转、拖动、和反色等。',
    VIEW_IMAGE_IN_EDITOR_NAME: '支持在编辑区域预览图片',
    VIEW_IMAGE_IN_EDITOR_DESC: '开启后，支持在编辑区域，点击图片预览。',
    // CPB = COMMUNITY_PLUGINS_BROWSER
    VIEW_IMAGE_IN_CPB_NAME: '支持在社区插件页面预览图片',
    VIEW_IMAGE_IN_CPB_DESC: '开启后，支持在社区插件页面，点击图片预览。',
    VIEW_IMAGE_WITH_A_LINK_NAME: '支持预览带链接的图片',
    VIEW_IMAGE_WITH_A_LINK_DESC: '开启后，支持点击带链接的图片（注意：点击该图片，会同时打开浏览器访问指定地址和弹出预览图片）',
    VIEW_IMAGE_OTHER_NAME: '支持除上述其他地方来预览图片',
    VIEW_IMAGE_OTHER_DESC: '除上述支持范围外，还支持一些其他区域，如Modal用户界面组件。',
    // >>> PIN_MODE_SETTINGS
    PIN_MODE_SETTINGS: "贴图模式设置",
    PIN_MODE_NAME: "📌 将所点击的图片贴到屏幕上",
    PIN_MODE_DESC: "你可以将当前所点击的图片贴到屏幕上，并且可以通过右击图片选择更多操作（按 Esc 关闭已贴图片的展示）",
    PIN_MAXIMUM_NAME: "最大贴图数量",
    PIN_COVER_NAME: "覆盖模式",
    PIN_COVER_DESC: "当贴图数量达到最大值后，此时再次点击图片，该图片会覆盖最早弹出的那个贴图。",
    PIN_MAXIMUM_NOTICE: "超过最大Pin图设置（非覆盖模式）",
    // >>>查看细节设置：
    VIEW_DETAILS_SETTINGS: '查看细节设置',
    IMAGE_MOVE_SPEED_NAME: '图片移动速度设置',
    IMAGE_MOVE_SPEED_DESC: '当使用键盘（上、下、左、右）移动图片时，可对图片移动速度进行设置。',
    IMAGE_TIP_TOGGLE_NAME: "展示缩放比例提示",
    IMAGE_TIP_TOGGLE_DESC: "开启后，当你缩放图片时会展示当前缩放的比例。",
    IMG_FULL_SCREEN_MODE_NAME: '全屏预览模式',
    // 全屏预览模式 下拉：
    FIT: '自适应',
    FILL: '填充',
    STRETCH: '拉伸',
    IMG_VIEW_BACKGROUND_COLOR_NAME: "设置预览图片的背景色（仅对透明背景的图片生效）",
    // >>>图片边框设置：
    IMAGE_BORDER_SETTINGS: '图片边框设置',
    IMAGE_BORDER_TOGGLE_NAME: "展示被点击图片的边框",
    IMAGE_BORDER_TOGGLE_DESC: "当离开图片预览和关闭弹出层后，突出展示被点击图片的边框。",
    IMAGE_BORDER_WIDTH_NAME: "设置图片边框宽度",
    IMAGE_BORDER_STYLE_NAME: "设置图片边框样式",
    IMAGE_BORDER_COLOR_NAME: "设置图片边框颜色",
    // IMG_BORDER_WIDTH 下拉：
    THIN: '较细',
    MEDIUM: '正常',
    THICK: '较粗',
    // IMG_BORDER_STYLE  下拉：
    //HIDDEN: '隐藏',
    DOTTED: '点状',
    DASHED: '虚线',
    SOLID: '实线',
    DOUBLE: '双线',
    GROOVE: '凹槽',
    RIDGE: ' 垄状',
    INSET: '凹边',
    OUTSET: '凸边',
    // IMAGE_BORDER_COLOR_NAME  下拉：
    BLACK: '黑色',
    BLUE: '蓝色',
    DARK_GREEN: '深绿色',
    GREEN: '绿色',
    LIME: '淡黄绿色',
    STEEL_BLUE: '钢青色',
    INDIGO: '靛蓝色',
    PURPLE: '紫色',
    GRAY: '灰色',
    DARK_RED: '深红色',
    LIGHT_GREEN: '浅绿色',
    BROWN: '棕色',
    LIGHT_BLUE: '浅蓝色',
    SILVER: '银色',
    RED: '红色',
    PINK: '粉红色',
    ORANGE: '橘黄色',
    GOLD: '金色',
    YELLOW: '黄色',
    // >>>Gallery Navbar Settings:
    GALLERY_NAVBAR_SETTINGS: '图片导航 (体验版)',
    GALLERY_NAVBAR_TOGGLE_NAME: "展示图片导航",
    GALLERY_NAVBAR_TOGGLE_DESC: "当前文档的所有图片会展示在弹出层的底部，可随意切换展示不同图片。",
    GALLERY_NAVBAR_DEFAULT_COLOR_NAME: "设置图片导航底栏背景色（默认展示）",
    GALLERY_NAVBAR_HOVER_COLOR_NAME: "设置图片导航底栏背景色（鼠标悬浮时）",
    GALLERY_IMG_BORDER_TOGGLE_NAME: "展示图片导航上被选中的图片",
    GALLERY_IMG_BORDER_TOGGLE_DESC: "当你选中正查看某一图片，对应图片导航底栏上将突出显示该缩略图片的边框。",
    GALLERY_IMG_BORDER_ACTIVE_COLOR_NAME: '设置被选中图片的边框色',
    // >>>HOTKEYS_SETTINGS:
    HOTKEY_SETTINGS: "快捷键",
    HOTKEY_SETTINGS_DESC: "📢  你无法为'移动图片'和'切换图片'设置相同的快捷键。（不支持贴图模式）",
    MOVE_THE_IMAGE_NAME: "为移动图片设置快捷键",
    MOVE_THE_IMAGE_DESC: "你可以利用快捷键来移动弹出层上的图片。",
    SWITCH_THE_IMAGE_NAME: "为切换图片设置快捷键",
    SWITCH_THE_IMAGE_DESC: "你可以利用快捷键来切换在图片导航栏上的图片至上一张/下一张。(注意: 仅当开启“展示图片导航”后，才能使用该快捷键来控制切换图片。)",
    DOUBLE_CLICK_TOOLBAR_NAME: "双击",
    VIEW_TRIGGER_HOTKEY_NAME: "为触发弹出查看图片设置快捷键",
    VIEW_TRIGGER_HOTKEY_DESC: "当你设置为“无”，你可以直接点击预览图片；否则，须按住已配置的修改键（Ctrl、Alt、Shift）才能点击查看某个图片。",
    // MODIFIER_HOTKEYS
    NONE: "无",
    // toolbar icon title
    ZOOM_TO_100: "缩放至100%",
    ZOOM_IN: "放大",
    ZOOM_OUT: "缩小",
    FULL_SCREEN: "全屏",
    REFRESH: "刷新",
    ROTATE_LEFT: "左旋",
    ROTATE_RIGHT: "右旋",
    SCALE_X: 'x轴翻转',
    SCALE_Y: 'y轴翻转',
    INVERT_COLOR: '反色',
    COPY: '复制',
    CLOSE: '关闭',
    // tip:
    COPY_IMAGE_SUCCESS: '拷贝图片成功！',
    COPY_IMAGE_ERROR: '拷贝图片失败！',
    CUT_IMAGE_SUCCESS: '剪切图片成功！',
    CUT_IMAGE_ERROR: '剪切图片失败！',
    DELETE_IMAGE_SUCCESS: '删除图片成功！',
    // >>> 笔记图片默认大小与排版：
    NOTE_IMAGE_LAYOUT_SETTINGS: '笔记图片默认大小与排版',
    NOTE_IMAGE_LAYOUT_ENABLED_NAME: '开启图片默认大小与居中排版',
    NOTE_IMAGE_LAYOUT_ENABLED_DESC: '自动将未指定尺寸的笔记图片设为默认大小，居中显示并添加间距，连续图片按每行数量自动排版换行。',
    DEFAULT_IMAGE_WIDTH_NAME: '默认图片宽度 (px)',
    DEFAULT_IMAGE_WIDTH_DESC: '未在 Markdown 中手动指定 |宽度 的图片默认显示宽度（例如 325）。',
    IMAGES_PER_ROW_NAME: '每行图片数量',
    IMAGES_PER_ROW_DESC: '连续图片每行最多排列张数，超出后自动换行（默认 2 张）。',
    IMAGE_GRID_GAP_NAME: '图片间距 (px)',
    IMAGE_GRID_GAP_DESC: '相邻图片之间的水平与垂直空隙大小。',
    CENTER_NOTE_IMAGES_NAME: '图片居中显示',
    CENTER_NOTE_IMAGES_DESC: '将单张图片和多图行在笔记正文区域水平居中。',
    UNIFORM_GRID_WIDTH_NAME: '统一图片宽度（覆盖手动 |尺寸）',
    UNIFORM_GRID_WIDTH_DESC: '开启后，已有 |305、|275 等手动宽度的图片也会统一按默认宽度对齐。'
};

// 繁體中文
var zhTW = {
    // toolbar icon title
    ZOOM_IN: "放大",
    ZOOM_OUT: "縮小",
    FULL_SCREEN: '全螢幕',
    REFRESH: "重整",
    ROTATE_LEFT: "向左旋轉",
    ROTATE_RIGHT: "向右旋轉",
    SCALE_X: 'x 軸縮放',
    SCALE_Y: 'y 軸縮放',
    INVERT_COLOR: '色彩反轉',
    COPY: '複製',
    COPY_IMAGE_SUCCESS: '成功複製圖片！',
    CUT_IMAGE_SUCCESS: '成功剪下圖片！',
    CUT_IMAGE_ERROR: '剪下圖片失敗！',
    DELETE_IMAGE_SUCCESS: '成功刪除圖片！',
    NOTE_IMAGE_LAYOUT_SETTINGS: '筆記圖片預設大小與排版',
    NOTE_IMAGE_LAYOUT_ENABLED_NAME: '開啟圖片預設大小與置中排版',
    NOTE_IMAGE_LAYOUT_ENABLED_DESC: '自動將未指定尺寸的筆記圖片設為預設大小，置中顯示並加上間距，連續圖片依每行數量自動排版換行。',
    DEFAULT_IMAGE_WIDTH_NAME: '預設圖片寬度 (px)',
    DEFAULT_IMAGE_WIDTH_DESC: '未在 Markdown 中手動指定 |寬度 的圖片預設顯示寬度（例如 325）。',
    IMAGES_PER_ROW_NAME: '每行圖片數量',
    IMAGES_PER_ROW_DESC: '連續圖片每行最多排列張數，超出後自動換行（預設 2 張）。',
    IMAGE_GRID_GAP_NAME: '圖片間距 (px)',
    IMAGE_GRID_GAP_DESC: '相鄰圖片之間的水平與垂直間距大小。',
    CENTER_NOTE_IMAGES_NAME: '圖片置中顯示',
    CENTER_NOTE_IMAGES_DESC: '將單張圖片與多圖行在筆記正文區域水平置中。',
    UNIFORM_GRID_WIDTH_NAME: '統一圖片寬度（覆蓋手動 |尺寸）',
    UNIFORM_GRID_WIDTH_DESC: '開啟後，已有 |305、|275 等手動寬度的圖片也會統一依預設寬度對齊。'
};

const localeMap = {
    en,
    "zh-cn": zhCN,
    "zh-tw": zhTW,
};
const locale = localeMap[obsidian.moment.locale()];
function t(str) {
    if (!locale) {
        console.error("[oit] Image toolkit locale not found", obsidian.moment.locale());
    }
    return (locale && locale[str]) || en[str];
}

var ViewMode;
(function (ViewMode) {
    ViewMode["Normal"] = "Normal";
    ViewMode["Pin"] = "Pin";
})(ViewMode || (ViewMode = {}));
const DEFAULT_VIEW_MODE = ViewMode.Normal;
const OIT_CLASS = {
    CONTAINER_ROOT: 'oit',
    CONTAINER_NORMAL: 'oit-normal',
    CONTAINER_PIN: 'oit-pin',
    // the place for storing images
    IMG_CONTAINER: 'oit-img-container',
    IMG_VIEW: 'oit-img-view',
    IMG_TTP: 'oit-img-tip',
    IMG_FOOTER: 'oit-img-footer',
    IMG_TITLE: 'oit-img-title',
    IMG_TITLE_NAME: 'oit-img-title-name',
    IMG_TITLE_INDEX: 'oit-img-title-index',
    IMG_TOOLBAR: 'oit-img-toolbar',
    IMG_PLAYER: 'img-player',
    IMG_FULLSCREEN: 'img-fullscreen',
};
const ZOOM_FACTOR = 0.8;
const IMG_VIEW_MIN = 30;
const ICONS = [{
        id: 'zoom-to-100',
        svg: `<g> <path id="svg_1" d="m42,6c-18.8,0 -34,15.2 -34,34s15.2,34 34,34c7.4,0 14.3,-2.4 19.9,-6.4l26.3,26.3l5.6,-5.6l-26,-26.1c5.1,-6 8.2,-13.7 8.2,-22.1c0,-18.9 -15.2,-34.1 -34,-34.1zm0,4c16.6,0 30,13.4 30,30s-13.4,30 -30,30s-30,-13.4 -30,-30s13.4,-30 30,-30z" stroke-width="2" stroke="currentColor" fill="currentColor"/> <text font-weight="bold" xml:space="preserve" text-anchor="start" font-family="Noto Sans JP" font-size="24" id="svg_2" y="48.5" x="24" stroke-width="0" stroke="#000" fill="#000000">1:1</text> </g>`
    }];
const SEPARATOR_SYMBOL = "---";
const TOOLBAR_CONF = [{
        title: "ZOOM_TO_100",
        class: 'toolbar_zoom_to_100',
        icon: 'zoom-to-100',
        enableToolbarIcon: true,
        enableMenu: true,
        enableHotKey: true
    }, {
        title: "ZOOM_IN",
        class: 'toolbar_zoom_in',
        icon: 'zoom-in',
        enableToolbarIcon: true,
        enableMenu: false,
        enableHotKey: true
    }, {
        title: "ZOOM_OUT",
        class: 'toolbar_zoom_out',
        icon: 'zoom-out',
        enableToolbarIcon: true,
        enableMenu: false,
        enableHotKey: true
    }, {
        title: "FULL_SCREEN",
        class: 'toolbar_full_screen',
        icon: 'expand',
        enableToolbarIcon: true,
        enableMenu: true,
        enableHotKey: true
    }, {
        title: "REFRESH",
        class: 'toolbar_refresh',
        icon: 'refresh-ccw',
        enableToolbarIcon: true,
        enableMenu: true,
        enableHotKey: true
    }, {
        title: "ROTATE_LEFT",
        class: 'toolbar_rotate_left',
        icon: 'rotate-ccw',
        enableToolbarIcon: true,
        enableMenu: true,
        enableHotKey: true
    }, {
        title: "ROTATE_RIGHT",
        class: 'toolbar_rotate_right',
        icon: 'rotate-cw',
        enableToolbarIcon: true,
        enableMenu: true,
        enableHotKey: true
    }, {
        title: "SCALE_X",
        class: 'toolbar_scale_x',
        icon: 'move-horizontal',
        enableToolbarIcon: true,
        enableMenu: true,
        enableHotKey: true
    }, {
        title: "SCALE_Y",
        class: 'toolbar_scale_y',
        icon: 'move-vertical',
        enableToolbarIcon: true,
        enableMenu: true,
        enableHotKey: true
    }, {
        title: "INVERT_COLOR",
        class: 'toolbar_invert_color',
        icon: 'droplet',
        enableToolbarIcon: true,
        enableMenu: true,
        enableHotKey: true
    }, {
        title: "COPY",
        class: 'toolbar_copy',
        icon: 'copy',
        enableToolbarIcon: true,
        enableMenu: true,
        enableHotKey: true
    }, {
        title: SEPARATOR_SYMBOL,
        enableToolbarIcon: false,
        enableMenu: true,
        enableHotKey: false
    }, {
        title: "CLOSE",
        class: 'toolbar_close',
        icon: 'trash',
        enableToolbarIcon: false,
        enableMenu: true,
        enableHotKey: true
    }];
const IMG_FULL_SCREEN_MODE = {
    FIT: 'FIT',
    FILL: 'FILL',
    STRETCH: 'STRETCH'
};
const VIEW_IMG_SELECTOR = {
    EDITOR_AREAS: `.workspace-leaf-content[data-type='markdown'] img,.workspace-leaf-content[data-type='image'] img`,
    EDITOR_AREAS_NO_LINK: `.workspace-leaf-content[data-type='markdown'] img:not(a img),.workspace-leaf-content[data-type='image'] img:not(a img)`,
    CPB: `.community-modal-details img`,
    CPB_NO_LINK: `.community-modal-details img:not(a img)`,
    OTHER: `.modal-content img`,
    OTHER_NO_LINK: `.modal-content img:not(a img)`,
};
const IMG_BORDER_WIDTH = {
    THIN: 'thin',
    MEDIUM: 'medium',
    THICK: 'thick'
};
const IMG_BORDER_STYLE = {
    // HIDDEN: 'hidden',
    DOTTED: 'dotted',
    DASHED: 'dashed',
    SOLID: 'solid',
    DOUBLE: 'double',
    GROOVE: 'groove',
    RIDGE: 'ridge',
    INSET: 'inset',
    OUTSET: 'outset'
};
// https://www.runoob.com/cssref/css-colorsfull.html
const IMG_BORDER_COLOR = {
    BLACK: 'black',
    BLUE: 'blue',
    DARK_GREEN: 'darkgreen',
    GREEN: 'green',
    LIME: 'lime',
    STEEL_BLUE: 'steelblue',
    INDIGO: 'indigo',
    PURPLE: 'purple',
    GRAY: 'gray',
    DARK_RED: 'darkred',
    LIGHT_GREEN: 'lightgreen',
    BROWN: 'brown',
    LIGHT_BLUE: 'lightblue',
    SILVER: 'silver',
    RED: 'red',
    PINK: 'pink',
    ORANGE: 'orange',
    GOLD: 'gold',
    YELLOW: 'yellow'
};
const GALLERY_NAVBAR_DEFAULT_COLOR = '#0000001A'; // rgba(0, 0, 0, 0.1)
const GALLERY_NAVBAR_HOVER_COLOR = '#0000004D'; // rgba(0, 0, 0, 0.3)
const GALLERY_IMG_BORDER_ACTIVE_COLOR = '#FF0000'; // red
const MODIFIER_HOTKEYS = {
    NONE: "NONE",
    CTRL: "CTRL",
    ALT: "ALT",
    SHIFT: "SHIFT",
    CTRL_ALT: "CTRL_ALT",
    CTRL_SHIFT: "CTRL_SHIFT",
    SHIFT_ALT: "SHIFT_ALT",
    CTRL_SHIFT_ALT: "CTRL_SHIFT_ALT"
};
const MOVE_THE_IMAGE = {
    CODE: "MOVE_THE_IMAGE",
    DEFAULT_HOTKEY: MODIFIER_HOTKEYS.NONE,
    SVG: `<svg width="56" height="37" xmlns="http://www.w3.org/2000/svg" class="icon"><path fill="none" d="M-1 -1H57V38H-1z"/><g><path stroke="null" fill="#707070" d="M19.001 16.067V1.928C19.001.864 19.865 0 20.93 0h14.142c1.064 0 1.928.864 1.928 1.928v14.14a1.929 1.929 0 01-1.928 1.927H20.929a1.929 1.929 0 01-1.928-1.928zm4.805-5.909l2.908-3.032v7.334c0 .535.43.964.965.964h.642c.535 0 .965-.43.965-.964V7.126l2.908 3.032a.965.965 0 001.378.017l.438-.442a.96.96 0 000-1.362l-5.327-5.33a.96.96 0 00-1.362 0l-5.335 5.33a.96.96 0 000 1.362l.438.441a.97.97 0 001.382-.016zM36.999 20.933v14.139A1.929 1.929 0 0135.07 37H20.929a1.929 1.929 0 01-1.928-1.928v-14.14c0-1.064.864-1.927 1.928-1.927h14.142c1.064 0 1.928.863 1.928 1.928zm-4.805 5.909l-2.908 3.032V22.54a.962.962 0 00-.965-.964h-.642a.962.962 0 00-.965.964v7.334l-2.908-3.032a.965.965 0 00-1.378-.016l-.438.441a.96.96 0 000 1.362l5.327 5.33a.96.96 0 001.362 0l5.335-5.33a.96.96 0 000-1.362l-.438-.441a.97.97 0 00-1.382.016zM16.068 37.001H1.93a1.929 1.929 0 01-1.928-1.928V20.932c0-1.065.864-1.928 1.928-1.928h14.14c1.064 0 1.927.863 1.927 1.928v14.14a1.929 1.929 0 01-1.928 1.93zm-5.908-4.804l-3.033-2.909h7.335c.534 0 .964-.43.964-.964v-.643a.962.962 0 00-.964-.964H7.127l3.033-2.909a.965.965 0 00.016-1.378l-.442-.438a.96.96 0 00-1.362 0l-5.33 5.327a.96.96 0 000 1.362l5.33 5.335a.96.96 0 001.362 0l.442-.438a.97.97 0 00-.016-1.381zM39.932 19.004H54.07c1.064 0 1.928.863 1.928 1.928v14.14a1.929 1.929 0 01-1.928 1.93H39.93a1.929 1.929 0 01-1.927-1.93v-14.14c0-1.065.863-1.928 1.928-1.928zm5.908 4.804l3.033 2.909h-7.335a.962.962 0 00-.964.964v.643c0 .534.43.964.964.964h7.335l-3.033 2.909a.965.965 0 00-.016 1.377l.442.438a.96.96 0 001.362 0l5.33-5.327a.96.96 0 000-1.362l-5.33-5.335a.96.96 0 00-1.362 0l-.442.438a.97.97 0 00.016 1.382z"/></g></svg>`
};
const SWITCH_THE_IMAGE = {
    CODE: "SWITCH_THE_IMAGE",
    DEFAULT_HOTKEY: MODIFIER_HOTKEYS.CTRL,
    SVG: `<svg width="37" height="18" xmlns="http://www.w3.org/2000/svg" class="icon"><path fill="none" d="M-1 -1H38V19H-1z"/><g><path stroke="null" fill="#707070" d="M16.068 17.999H1.93A1.929 1.929 0 01.001 16.07V1.929C.001.865.865.001 1.93.001h14.14c1.064 0 1.927.864 1.927 1.928v14.142a1.929 1.929 0 01-1.928 1.928zm-5.908-4.805l-3.033-2.908h7.335c.534 0 .964-.43.964-.965V8.68a.962.962 0 00-.964-.965H7.127l3.033-2.908a.965.965 0 00.016-1.378l-.442-.438a.96.96 0 00-1.362 0l-5.33 5.327a.96.96 0 000 1.362l5.33 5.335a.96.96 0 001.362 0l.442-.438a.97.97 0 00-.016-1.382zM20.932.001H35.07c1.064 0 1.928.864 1.928 1.928v14.142a1.929 1.929 0 01-1.928 1.928H20.93a1.929 1.929 0 01-1.927-1.928V1.929c0-1.064.863-1.928 1.928-1.928zm5.908 4.805l3.033 2.908h-7.335a.962.962 0 00-.964.965v.642c0 .535.43.965.964.965h7.335l-3.033 2.908a.965.965 0 00-.016 1.378l.442.438a.96.96 0 001.362 0l5.33-5.327a.96.96 0 000-1.362l-5.33-5.335a.96.96 0 00-1.362 0l-.442.438a.97.97 0 00.016 1.382z"/></g></svg>`
};
const IMG_DEFAULT_BACKGROUND_COLOR = '#00000000';

const DEFAULT_SETTINGS = {
    viewMode: ViewMode.Normal,
    viewImageInEditor: true,
    viewImageInCPB: true,
    viewImageWithLink: true,
    viewImageOther: true,
    // pinMode: false,
    pinMaximum: 3,
    pinCoverMode: true,
    imageMoveSpeed: 10,
    imgTipToggle: true,
    imgFullScreenMode: IMG_FULL_SCREEN_MODE.FIT,
    imgViewBackgroundColor: IMG_DEFAULT_BACKGROUND_COLOR,
    imageBorderToggle: false,
    imageBorderWidth: IMG_BORDER_WIDTH.MEDIUM,
    imageBorderStyle: IMG_BORDER_STYLE.SOLID,
    imageBorderColor: IMG_BORDER_COLOR.RED,
    galleryNavbarToggle: true,
    galleryNavbarDefaultColor: GALLERY_NAVBAR_DEFAULT_COLOR,
    galleryNavbarHoverColor: GALLERY_NAVBAR_HOVER_COLOR,
    galleryImgBorderActive: true,
    galleryImgBorderActiveColor: GALLERY_IMG_BORDER_ACTIVE_COLOR,
    // hotkeys conf
    moveTheImageHotkey: MOVE_THE_IMAGE.DEFAULT_HOTKEY,
    switchTheImageHotkey: SWITCH_THE_IMAGE.DEFAULT_HOTKEY,
    doubleClickToolbar: TOOLBAR_CONF[3].class,
    viewTriggerHotkey: MODIFIER_HOTKEYS.NONE,
    // note image layout conf
    noteImageLayoutEnabled: true,
    defaultImageWidth: 325,
    imagesPerRow: 2,
    imageGridGap: 12,
    centerNoteImages: true,
    uniformGridWidth: false
};
class ImageToolkitSettingTab extends obsidian.PluginSettingTab {
    constructor(app, plugin) {
        super(app, plugin);
        this.plugin = plugin;
    }
    display() {
        let { containerEl } = this;
        containerEl.empty();
        // Common Settings:
        this.displayCommonSettings(containerEl);
        // Note Image Layout Settings:
        this.displayNoteImageLayoutSettings(containerEl);
        // View Trigger Settings:
        this.displayViewTriggerSettings(containerEl);
        // Pin Mode Settings:
        this.displayPinModeSettings(containerEl);
        //region >>> VIEW_DETAILS_SETTINGS
        new obsidian.Setting(containerEl).setName(t("VIEW_DETAILS_SETTINGS")).setHeading();
        let imgMoveSpeedScaleText;
        new obsidian.Setting(containerEl)
            .setName(t("IMAGE_MOVE_SPEED_NAME"))
            .setDesc(t("IMAGE_MOVE_SPEED_DESC"))
            .addSlider(slider => slider
            .setLimits(1, 30, 1)
            .setValue(this.plugin.settings.imageMoveSpeed)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            imgMoveSpeedScaleText.innerText = " " + value.toString();
            this.plugin.settings.imageMoveSpeed = value;
            this.plugin.saveSettings();
        })))
            .settingEl.createDiv('', (el) => {
            imgMoveSpeedScaleText = el;
            el.setCssStyles({ minWidth: "2.3em", textAlign: "right" });
            el.innerText = " " + this.plugin.settings.imageMoveSpeed.toString();
        });
        new obsidian.Setting(containerEl)
            .setName(t("IMAGE_TIP_TOGGLE_NAME"))
            .setDesc(t("IMAGE_TIP_TOGGLE_DESC"))
            .addToggle(toggle => toggle
            .setValue(this.plugin.settings.imgTipToggle)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            this.plugin.settings.imgTipToggle = value;
            yield this.plugin.saveSettings();
        })));
        new obsidian.Setting(containerEl)
            .setName(t("IMG_FULL_SCREEN_MODE_NAME"))
            .addDropdown((dropdown) => __awaiter(this, void 0, void 0, function* () {
            for (const key in IMG_FULL_SCREEN_MODE) {
                // @ts-ignore
                dropdown.addOption(key, t(key));
            }
            dropdown.setValue(this.plugin.settings.imgFullScreenMode);
            dropdown.onChange((option) => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.imgFullScreenMode = option;
                yield this.plugin.saveSettings();
            }));
        }));
        new obsidian.Setting(containerEl)
            .setName(t("IMG_VIEW_BACKGROUND_COLOR_NAME"))
            .addColorPicker(picker => {
            picker
                .setValue(this.plugin.settings.imgViewBackgroundColor || DEFAULT_SETTINGS.imgViewBackgroundColor)
                .onChange((value) => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.imgViewBackgroundColor = value;
                yield this.plugin.saveSettings();
            }));
        })
            .addExtraButton(button => {
            button.setIcon('rotate-ccw')
                .setTooltip(t('RESET'))
                .onClick(() => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.imgViewBackgroundColor = DEFAULT_SETTINGS.imgViewBackgroundColor;
                yield this.plugin.saveSettings();
                this.display();
            }));
        });
        //endregion
        //region >>> IMAGE_BORDER_SETTINGS
        new obsidian.Setting(containerEl).setName(t("IMAGE_BORDER_SETTINGS")).setHeading();
        new obsidian.Setting(containerEl)
            .setName(t("IMAGE_BORDER_TOGGLE_NAME"))
            .setDesc(t("IMAGE_BORDER_TOGGLE_DESC"))
            .addToggle(toggle => toggle
            .setValue(this.plugin.settings.imageBorderToggle)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            this.plugin.settings.imageBorderToggle = value;
            yield this.plugin.saveSettings();
        })));
        new obsidian.Setting(containerEl)
            .setName(t("IMAGE_BORDER_WIDTH_NAME"))
            .addDropdown((dropdown) => __awaiter(this, void 0, void 0, function* () {
            for (const key in IMG_BORDER_WIDTH) {
                // @ts-ignore
                dropdown.addOption(IMG_BORDER_WIDTH[key], t(key));
            }
            dropdown.setValue(this.plugin.settings.imageBorderWidth);
            dropdown.onChange((option) => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.imageBorderWidth = option;
                yield this.plugin.saveSettings();
            }));
        }));
        new obsidian.Setting(containerEl)
            .setName(t("IMAGE_BORDER_STYLE_NAME"))
            .addDropdown((dropdown) => __awaiter(this, void 0, void 0, function* () {
            for (const key in IMG_BORDER_STYLE) {
                // @ts-ignore
                dropdown.addOption(IMG_BORDER_STYLE[key], t(key));
            }
            dropdown.setValue(this.plugin.settings.imageBorderStyle);
            dropdown.onChange((option) => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.imageBorderStyle = option;
                yield this.plugin.saveSettings();
            }));
        }));
        new obsidian.Setting(containerEl)
            .setName(t("IMAGE_BORDER_COLOR_NAME"))
            .addDropdown((dropdown) => __awaiter(this, void 0, void 0, function* () {
            for (const key in IMG_BORDER_COLOR) {
                // @ts-ignore
                dropdown.addOption(IMG_BORDER_COLOR[key], t(key));
            }
            dropdown.setValue(this.plugin.settings.imageBorderColor);
            dropdown.onChange((option) => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.imageBorderColor = option;
                yield this.plugin.saveSettings();
            }));
        }));
        //endregion
        //region >>> GALLERY_NAVBAR_SETTINGS
        //let galleryNavbarDefaultColorSetting: Setting, galleryNavbarHoverColorSetting: Setting,
        // galleryImgBorderToggleSetting: Setting, galleryImgBorderActiveColorSetting: Setting;
        new obsidian.Setting(containerEl).setName(t("GALLERY_NAVBAR_SETTINGS")).setHeading();
        new obsidian.Setting(containerEl)
            .setName(t("GALLERY_NAVBAR_TOGGLE_NAME"))
            .setDesc(t("GALLERY_NAVBAR_TOGGLE_DESC"))
            .addToggle(toggle => toggle
            .setValue(this.plugin.settings.galleryNavbarToggle)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            this.plugin.settings.galleryNavbarToggle = value;
            this.switchSettingsDisabled(!value, galleryNavbarDefaultColorSetting, galleryNavbarHoverColorSetting, galleryImgBorderToggleSetting, galleryImgBorderActiveColorSetting);
            yield this.plugin.saveSettings();
        })));
        const galleryNavbarDefaultColorSetting = new obsidian.Setting(containerEl)
            .setName(t("GALLERY_NAVBAR_DEFAULT_COLOR_NAME"))
            .addColorPicker(picker => {
            picker
                .setValue(this.plugin.settings.galleryNavbarDefaultColor || DEFAULT_SETTINGS.galleryNavbarDefaultColor)
                .onChange((value) => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.galleryNavbarDefaultColor = value;
                yield this.plugin.saveSettings();
            }));
        })
            .addExtraButton(button => {
            button.setIcon('rotate-ccw')
                .setTooltip(t('RESET'))
                .onClick(() => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.galleryNavbarDefaultColor = DEFAULT_SETTINGS.galleryNavbarDefaultColor;
                yield this.plugin.saveSettings();
                this.display();
            }));
        });
        const galleryNavbarHoverColorSetting = new obsidian.Setting(containerEl)
            .setName(t("GALLERY_NAVBAR_HOVER_COLOR_NAME"))
            .addColorPicker(picker => {
            picker
                .setValue(this.plugin.settings.galleryNavbarHoverColor || DEFAULT_SETTINGS.galleryNavbarHoverColor)
                .onChange((value) => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.galleryNavbarHoverColor = value;
                yield this.plugin.saveSettings();
            }));
        })
            .addExtraButton(button => {
            button.setIcon('rotate-ccw')
                .setTooltip(t('RESET'))
                .onClick(() => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.galleryNavbarHoverColor = DEFAULT_SETTINGS.galleryNavbarHoverColor;
                yield this.plugin.saveSettings();
                this.display();
            }));
        });
        const galleryImgBorderToggleSetting = new obsidian.Setting(containerEl)
            .setName(t("GALLERY_IMG_BORDER_TOGGLE_NAME"))
            .setDesc(t("GALLERY_IMG_BORDER_TOGGLE_DESC"))
            .addToggle(toggle => toggle
            .setValue(this.plugin.settings.galleryImgBorderActive)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            this.plugin.settings.galleryImgBorderActive = value;
            yield this.plugin.saveSettings();
        })));
        const galleryImgBorderActiveColorSetting = new obsidian.Setting(containerEl)
            .setName(t("GALLERY_IMG_BORDER_ACTIVE_COLOR_NAME"))
            .addColorPicker(picker => {
            picker.setValue(this.plugin.settings.galleryImgBorderActiveColor || DEFAULT_SETTINGS.galleryImgBorderActiveColor)
                .onChange((value) => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.galleryImgBorderActiveColor = value;
                yield this.plugin.saveSettings();
            }));
        })
            .addExtraButton(button => {
            button.setIcon('rotate-ccw')
                .setTooltip(t('RESET'))
                .onClick(() => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.imgViewBackgroundColor = DEFAULT_SETTINGS.galleryImgBorderActiveColor;
                yield this.plugin.saveSettings();
                this.display();
            }));
        });
        this.switchSettingsDisabled(!this.plugin.settings.galleryNavbarToggle, galleryNavbarDefaultColorSetting, galleryNavbarHoverColorSetting, galleryImgBorderToggleSetting, galleryImgBorderActiveColorSetting);
        //endregion
        //region >>> HOTKEYS_SETTINGS
        new obsidian.Setting(containerEl).setName(t("HOTKEY_SETTINGS")).setDesc(t("HOTKEY_SETTINGS_DESC")).setHeading();
        if (this.plugin.settings.moveTheImageHotkey === this.plugin.settings.switchTheImageHotkey) {
            this.plugin.settings.moveTheImageHotkey = MOVE_THE_IMAGE.DEFAULT_HOTKEY;
        }
        const moveTheImageSetting = new obsidian.Setting(containerEl)
            .setName(t("MOVE_THE_IMAGE_NAME"))
            .setDesc(t("MOVE_THE_IMAGE_DESC"))
            .addDropdown((dropdown) => __awaiter(this, void 0, void 0, function* () {
            dropdown.addOptions(this.getDropdownOptions());
            dropdown.setValue(this.plugin.settings.moveTheImageHotkey);
            dropdown.onChange((option) => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.moveTheImageHotkey = option;
                this.checkDropdownOptions(MOVE_THE_IMAGE.CODE, switchTheImageSetting);
                yield this.plugin.saveSettings();
            }));
        })).then((setting) => {
            setting.addExtraButton(button => {
                button.setIcon('plus').setDisabled(true);
            });
            setting.controlEl.appendChild(obsidian.sanitizeHTMLToDom(MOVE_THE_IMAGE.SVG));
        });
        if (this.plugin.settings.switchTheImageHotkey === this.plugin.settings.moveTheImageHotkey) {
            this.plugin.settings.switchTheImageHotkey = SWITCH_THE_IMAGE.DEFAULT_HOTKEY;
        }
        const switchTheImageSetting = new obsidian.Setting(containerEl)
            .setName(t("SWITCH_THE_IMAGE_NAME"))
            .setDesc(t("SWITCH_THE_IMAGE_DESC"))
            .addDropdown((dropdown) => __awaiter(this, void 0, void 0, function* () {
            dropdown.addOptions(this.getDropdownOptions());
            dropdown.setValue(this.plugin.settings.switchTheImageHotkey);
            dropdown.onChange((option) => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.switchTheImageHotkey = option;
                this.checkDropdownOptions(SWITCH_THE_IMAGE.CODE, moveTheImageSetting);
                yield this.plugin.saveSettings();
            }));
        })).then((setting) => {
            setting.addExtraButton(button => {
                button.setIcon('plus').setDisabled(true);
            });
            setting.controlEl.appendChild(obsidian.sanitizeHTMLToDom(SWITCH_THE_IMAGE.SVG));
        });
        if (switchTheImageSetting) {
            this.checkDropdownOptions(MOVE_THE_IMAGE.CODE, switchTheImageSetting);
        }
        if (moveTheImageSetting) {
            this.checkDropdownOptions(SWITCH_THE_IMAGE.CODE, moveTheImageSetting);
        }
        new obsidian.Setting(containerEl)
            .setName(t("DOUBLE_CLICK_TOOLBAR_NAME"))
            .addDropdown((dropdown) => __awaiter(this, void 0, void 0, function* () {
            for (const conf of TOOLBAR_CONF) {
                if (!conf.enableHotKey)
                    continue;
                // @ts-ignore
                dropdown.addOption(conf.class, t(conf.title));
            }
            dropdown.setValue(this.plugin.settings.doubleClickToolbar);
            dropdown.onChange((option) => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.doubleClickToolbar = option;
                yield this.plugin.saveSettings();
            }));
        }));
        new obsidian.Setting(containerEl)
            .setName(t("VIEW_TRIGGER_HOTKEY_NAME"))
            .setDesc(t("VIEW_TRIGGER_HOTKEY_DESC"))
            .addDropdown((dropdown) => __awaiter(this, void 0, void 0, function* () {
            dropdown.addOptions(this.getDropdownOptions());
            dropdown.setValue(this.plugin.settings.viewTriggerHotkey);
            dropdown.onChange((option) => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.viewTriggerHotkey = option;
                yield this.plugin.saveSettings();
            }));
        }));
        //endregion
    }
    displayCommonSettings(containerEl) {
        new obsidian.Setting(containerEl)
            .setName(t("VIEW_MODE_NAME"))
            .addDropdown((dropdown) => __awaiter(this, void 0, void 0, function* () {
            for (const key in ViewMode) {
                // @ts-ignore
                dropdown.addOption(key, t('VIEW_MODE_' + key.toUpperCase()));
            }
            dropdown.setValue(this.plugin.settings.viewMode);
            dropdown.onChange((option) => __awaiter(this, void 0, void 0, function* () {
                yield this.plugin.switchViewMode(option);
            }));
        }));
    }
    displayNoteImageLayoutSettings(containerEl) {
        new obsidian.Setting(containerEl).setName(t("NOTE_IMAGE_LAYOUT_SETTINGS")).setHeading();
        let defaultWidthSetting, imagesPerRowSetting, imageGapSetting, centerSetting, uniformSetting;
        new obsidian.Setting(containerEl)
            .setName(t("NOTE_IMAGE_LAYOUT_ENABLED_NAME"))
            .setDesc(t("NOTE_IMAGE_LAYOUT_ENABLED_DESC"))
            .addToggle(toggle => toggle
            .setValue(this.plugin.settings.noteImageLayoutEnabled)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            this.plugin.settings.noteImageLayoutEnabled = value;
            this.switchSettingsDisabled(!value, defaultWidthSetting, imagesPerRowSetting, imageGapSetting, centerSetting, uniformSetting);
            yield this.plugin.saveSettings();
            this.plugin.noteImageLayout?.refreshAll();
        })));
        let defaultWidthText;
        defaultWidthSetting = new obsidian.Setting(containerEl)
            .setName(t("DEFAULT_IMAGE_WIDTH_NAME"))
            .setDesc(t("DEFAULT_IMAGE_WIDTH_DESC"))
            .addSlider(slider => slider
            .setLimits(120, 700, 5)
            .setValue(this.plugin.settings.defaultImageWidth)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            defaultWidthText.innerText = " " + value + "px";
            this.plugin.settings.defaultImageWidth = value;
            yield this.plugin.saveSettings();
            this.plugin.noteImageLayout?.refreshAll();
        })))
            .addExtraButton(button => {
            button.setIcon('rotate-ccw')
                .setTooltip(t('RESET'))
                .onClick(() => __awaiter(this, void 0, void 0, function* () {
                this.plugin.settings.defaultImageWidth = DEFAULT_SETTINGS.defaultImageWidth;
                yield this.plugin.saveSettings();
                this.plugin.noteImageLayout?.refreshAll();
                this.display();
            }));
        });
        defaultWidthSetting.settingEl.createDiv('', (el) => {
            defaultWidthText = el;
            el.setCssStyles({ minWidth: "3.6em", textAlign: "right" });
            el.innerText = " " + this.plugin.settings.defaultImageWidth + "px";
        });
        let imagesPerRowText;
        imagesPerRowSetting = new obsidian.Setting(containerEl)
            .setName(t("IMAGES_PER_ROW_NAME"))
            .setDesc(t("IMAGES_PER_ROW_DESC"))
            .addSlider(slider => slider
            .setLimits(1, 6, 1)
            .setValue(this.plugin.settings.imagesPerRow)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            imagesPerRowText.innerText = " " + value;
            this.plugin.settings.imagesPerRow = value;
            yield this.plugin.saveSettings();
            this.plugin.noteImageLayout?.refreshAll();
        })));
        imagesPerRowSetting.settingEl.createDiv('', (el) => {
            imagesPerRowText = el;
            el.setCssStyles({ minWidth: "2.3em", textAlign: "right" });
            el.innerText = " " + this.plugin.settings.imagesPerRow;
        });
        let imageGapText;
        imageGapSetting = new obsidian.Setting(containerEl)
            .setName(t("IMAGE_GRID_GAP_NAME"))
            .setDesc(t("IMAGE_GRID_GAP_DESC"))
            .addSlider(slider => slider
            .setLimits(0, 40, 2)
            .setValue(this.plugin.settings.imageGridGap)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            imageGapText.innerText = " " + value + "px";
            this.plugin.settings.imageGridGap = value;
            yield this.plugin.saveSettings();
            this.plugin.noteImageLayout?.refreshAll();
        })));
        imageGapSetting.settingEl.createDiv('', (el) => {
            imageGapText = el;
            el.setCssStyles({ minWidth: "3.2em", textAlign: "right" });
            el.innerText = " " + this.plugin.settings.imageGridGap + "px";
        });
        centerSetting = new obsidian.Setting(containerEl)
            .setName(t("CENTER_NOTE_IMAGES_NAME"))
            .setDesc(t("CENTER_NOTE_IMAGES_DESC"))
            .addToggle(toggle => toggle
            .setValue(this.plugin.settings.centerNoteImages)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            this.plugin.settings.centerNoteImages = value;
            yield this.plugin.saveSettings();
            this.plugin.noteImageLayout?.refreshAll();
        })));
        uniformSetting = new obsidian.Setting(containerEl)
            .setName(t("UNIFORM_GRID_WIDTH_NAME"))
            .setDesc(t("UNIFORM_GRID_WIDTH_DESC"))
            .addToggle(toggle => toggle
            .setValue(this.plugin.settings.uniformGridWidth)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            this.plugin.settings.uniformGridWidth = value;
            yield this.plugin.saveSettings();
            this.plugin.noteImageLayout?.refreshAll();
        })));
        this.switchSettingsDisabled(!this.plugin.settings.noteImageLayoutEnabled, defaultWidthSetting, imagesPerRowSetting, imageGapSetting, centerSetting, uniformSetting);
    }
    displayViewTriggerSettings(containerEl) {
        new obsidian.Setting(containerEl).setName(t("VIEW_TRIGGER_SETTINGS")).setHeading();
        new obsidian.Setting(containerEl)
            .setName(t("VIEW_IMAGE_IN_EDITOR_NAME"))
            .setDesc(t("VIEW_IMAGE_IN_EDITOR_DESC"))
            .addToggle(toggle => toggle
            .setValue(this.plugin.settings.viewImageInEditor)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            this.plugin.settings.viewImageInEditor = value;
            this.plugin.refreshViewTrigger();
            yield this.plugin.saveSettings();
        })));
        new obsidian.Setting(containerEl)
            .setName(t("VIEW_IMAGE_IN_CPB_NAME"))
            .setDesc(t("VIEW_IMAGE_IN_CPB_DESC"))
            .addToggle(toggle => toggle
            .setValue(this.plugin.settings.viewImageInCPB)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            this.plugin.settings.viewImageInCPB = value;
            this.plugin.refreshViewTrigger();
            yield this.plugin.saveSettings();
        })));
        new obsidian.Setting(containerEl)
            .setName(t("VIEW_IMAGE_WITH_A_LINK_NAME"))
            .setDesc(t("VIEW_IMAGE_WITH_A_LINK_DESC"))
            .addToggle(toggle => toggle
            .setValue(this.plugin.settings.viewImageWithLink)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            this.plugin.settings.viewImageWithLink = value;
            this.plugin.refreshViewTrigger();
            yield this.plugin.saveSettings();
        })));
        new obsidian.Setting(containerEl)
            .setName(t("VIEW_IMAGE_OTHER_NAME"))
            .setDesc(t("VIEW_IMAGE_OTHER_DESC"))
            .addToggle(toggle => toggle
            .setValue(this.plugin.settings.viewImageOther)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            this.plugin.settings.viewImageOther = value;
            this.plugin.refreshViewTrigger();
            yield this.plugin.saveSettings();
        })));
    }
    displayPinModeSettings(containerEl) {
        //region >>> PIN_MODE_SETTINGS
        let pinMaximumSetting;
        new obsidian.Setting(containerEl).setName(t("PIN_MODE_SETTINGS")).setHeading();
        /*new Setting(containerEl)
          .setName(t("PIN_MODE_NAME"))
          .setDesc(t("PIN_MODE_DESC"))
          .addToggle(toggle => toggle
            .setValue(this.plugin.settings.pinMode)
            .onChange(async (value) => {
              this.plugin.settings.pinMode = value;
              this.switchSettingsDisabled(!value, pinMaximumSetting, pinCoverSetting);
              //this.plugin.togglePinMode(value);
              await this.plugin.saveSettings();
            }));*/
        let pinMaximumScaleText;
        pinMaximumSetting = new obsidian.Setting(containerEl)
            .setName(t("PIN_MAXIMUM_NAME"))
            .addSlider(slider => slider
            .setLimits(1, 5, 1)
            .setValue(this.plugin.settings.pinMaximum)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            pinMaximumScaleText.innerText = " " + value.toString();
            this.plugin.settings.pinMaximum = value;
            // this.plugin.containerView?.setPinMaximum(value);
            this.plugin.saveSettings();
        })));
        pinMaximumSetting.settingEl.createDiv('', (el) => {
            pinMaximumScaleText = el;
            el.setCssStyles({ minWidth: "2.3em", textAlign: "right" });
            el.innerText = " " + this.plugin.settings.pinMaximum.toString();
        });
        new obsidian.Setting(containerEl)
            .setName(t("PIN_COVER_NAME"))
            .setDesc(t("PIN_COVER_DESC"))
            .addToggle(toggle => toggle
            .setValue(this.plugin.settings.pinCoverMode)
            .onChange((value) => __awaiter(this, void 0, void 0, function* () {
            this.plugin.settings.pinCoverMode = value;
            yield this.plugin.saveSettings();
        })));
        //this.switchSettingsDisabled(!this.plugin.settings.pinMode, pinMaximumSetting, pinCoverSetting);
        //endregion
    }
    switchSettingsDisabled(disabled, ...settings) {
        for (const setting of settings) {
            setting === null || setting === void 0 ? void 0 : setting.setDisabled(disabled);
        }
    }
    getDropdownOptions() {
        let options = {};
        for (const key in MODIFIER_HOTKEYS) {
            //@ts-ignore
            options[key] = t(key);
        }
        return options;
    }
    checkDropdownOptions(code, setting) {
        if (!setting || !setting.controlEl)
            return;
        const optionElList = setting.controlEl.getElementsByClassName('dropdown')[0].getElementsByTagName('option');
        for (let i = 0, size = optionElList.length; i < size; i++) {
            if (code === MOVE_THE_IMAGE.CODE) {
                optionElList[i].disabled = optionElList[i].value === this.plugin.settings.moveTheImageHotkey;
            }
            else if (code === SWITCH_THE_IMAGE.CODE) {
                optionElList[i].disabled = optionElList[i].value === this.plugin.settings.switchTheImageHotkey;
            }
        }
    }
}

/**
 * ts class object: image operating status
 */
class ImgStatusCto {
    constructor() {
        // true: the popup layer of viewing image is displayed
        this.popup = false;
        // whether the image is being dragged
        this.dragging = false;
        // keybord pressing status
        this.arrowUp = false;
        this.arrowDown = false;
        this.arrowLeft = false;
        this.arrowRight = false;
        this.fullScreen = false;
        this.activeImgZIndex = 0; /*--layer-status-bar*/
        this.clickCount = 0;
    }
}
/**
 * ts class object: image information including all html elements
 */
class ImgInfoCto {
    constructor() {
        this.imgList = new Array();
        this.getPopupImgNum = () => {
            let num = 0;
            for (const imgCto of this.imgList) {
                if (imgCto.popup)
                    num++;
            }
            return num;
        };
    }
}
class ImgCto {
    constructor(index, mtime, imgViewEl) {
        this.popup = false;
        this.zIndex = 0;
        this.curWidth = 0; // image's current width
        this.curHeight = 0;
        this.realWidth = 0; // image's real width
        this.realHeight = 0;
        this.left = 0; // margin-left
        this.top = 0; // margin-top
        this.moveX = 0; // 鼠标相对于图片的位置
        this.moveY = 0;
        this.rotate = 0; // rotateDeg
        this.invertColor = false;
        this.scaleX = false; // scaleX(-1)
        this.scaleY = false; // scaleY(-1)
        this.fullScreen = false; // whether the image is being previewed in full-screen mode
        this.defaultImgStyle = {
            transform: 'none',
            filter: 'none',
            mixBlendMode: 'normal',
            borderWidth: '',
            borderStyle: '',
            borderColor: ''
        };
        this.index = index;
        this.mtime = mtime;
        this.imgViewEl = imgViewEl;
    }
}

/**
 * Image utility class
 */
class ImgUtil {
    static copyText(text) {
        navigator.clipboard.writeText(text)
            .then(() => {
            //console.log('copyText:', copyText);
        })
            .catch(err => {
            console.error('copy text error', err);
        });
    }
    static parseImageEmbed(text) {
        if (!text) return null;
        text = text.trim();
        const wiki = text.match(/^!\[\[([^\]|#]+)(?:[|#][^\]]*)?\]\]$/);
        if (wiki) return decodeURIComponent(wiki[1].trim());
        const md = text.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+[^)]+)?\)$/);
        if (md) return decodeURIComponent(md[2].trim());
        return null;
    }
    static isOnlyImageEmbeds(text) {
        if (!text) return true;
        const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
        return lines.length > 0 && lines.every(l => !!ImgUtil.parseImageEmbed(l));
    }
    static parseFirstImageEmbed(text) {
        if (!text) return null;
        for (const line of text.split(/\r?\n/)) {
            const parsed = ImgUtil.parseImageEmbed(line.trim());
            if (parsed) return parsed;
        }
        return null;
    }
    static copyImage(imgEle, width, height, noticeMsg) {
        if (!imgEle) return;
        const now = Date.now();
        if (ImgUtil.lastCopyTimestamp && (now - ImgUtil.lastCopyTimestamp) < 800) {
            return;
        }
        ImgUtil.lastCopyTimestamp = now;

        const src = imgEle.src || imgEle.currentSrc || '';
        const isSvg = src.includes('.svg') || src.startsWith('data:image/svg+xml');

        if (isSvg) {
            (() => __awaiter(this, void 0, void 0, function* () {
                try {
                    let svgText = '';
                    if (src.startsWith('data:image/svg+xml')) {
                        if (src.includes(';base64,')) {
                            svgText = atob(src.split(';base64,')[1]);
                        } else {
                            svgText = decodeURIComponent(src.split(',')[1]);
                        }
                    } else {
                        const res = yield fetch(src);
                        svgText = yield res.text();
                    }

                    if (svgText && svgText.includes('<svg')) {
                        const parser = new DOMParser();
                        const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
                        const svgEl = svgDoc.documentElement;

                        let baseW = imgEle.clientWidth || width || 0;
                        let baseH = imgEle.clientHeight || height || 0;

                        const vb = svgEl.getAttribute('viewBox');
                        if (vb) {
                            const parts = vb.trim().split(/[\s,]+/).map(Number);
                            if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
                                if (!baseW || !baseH) {
                                    baseW = parts[2];
                                    baseH = parts[3];
                                }
                            }
                        }

                        if (!baseW || baseW <= 0) baseW = 800;
                        if (!baseH || baseH <= 0) baseH = 400;

                        const aspect = baseW / baseH;
                        let targetW = Math.max(Math.round(baseW * 2.5), 2400);
                        let targetH = Math.round(targetW / aspect);

                        svgEl.setAttribute('width', targetW + 'px');
                        svgEl.setAttribute('height', targetH + 'px');

                        const serialized = new XMLSerializer().serializeToString(svgEl);
                        const svgBlob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
                        const blobUrl = URL.createObjectURL(svgBlob);

                        const highResImg = new Image();
                        yield new Promise((resolve, reject) => {
                            highResImg.onload = resolve;
                            highResImg.onerror = reject;
                            highResImg.src = blobUrl;
                        });

                        const canvas = document.createElement('canvas');
                        canvas.width = targetW;
                        canvas.height = targetH;
                        const ctx = canvas.getContext('2d');
                        ctx.imageSmoothingEnabled = true;
                        ctx.imageSmoothingQuality = 'high';
                        ctx.drawImage(highResImg, 0, 0, targetW, targetH);
                        URL.revokeObjectURL(blobUrl);

                        let copiedViaElectron = false;
                        try {
                            const electron = require('electron');
                            if (electron && electron.clipboard && electron.nativeImage) {
                                const dataUrl = canvas.toDataURL('image/png');
                                const nativeImg = electron.nativeImage.createFromDataURL(dataUrl);
                                electron.clipboard.writeImage(nativeImg);
                                copiedViaElectron = true;
                            }
                        } catch (e) {}

                        try {
                            canvas.toBlob((blob) => __awaiter(this, void 0, void 0, function* () {
                                try {
                                    if (blob && navigator.clipboard && navigator.clipboard.write) {
                                        yield navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
                                    }
                                    new obsidian.Notice(noticeMsg || t('COPY_IMAGE_SUCCESS'));
                                } catch (err) {
                                    if (copiedViaElectron) {
                                        new obsidian.Notice(noticeMsg || t('COPY_IMAGE_SUCCESS'));
                                    } else {
                                        new obsidian.Notice(noticeMsg ? t('CUT_IMAGE_ERROR') : t('COPY_IMAGE_ERROR'));
                                        console.error(err);
                                    }
                                }
                            }));
                        } catch (error) {
                            if (copiedViaElectron) {
                                new obsidian.Notice(noticeMsg || t('COPY_IMAGE_SUCCESS'));
                            } else {
                                new obsidian.Notice(noticeMsg ? t('CUT_IMAGE_ERROR') : t('COPY_IMAGE_ERROR'));
                                console.error(error);
                            }
                        }
                        return;
                    }
                } catch (svgErr) {
                    console.warn('High-res SVG copy fallback', svgErr);
                }
                doCopy(imgEle);
            }))();
            return;
        }

        const doCopy = (imgSource) => {
            try {
                const canvas = document.createElement('canvas');
                canvas.width = imgSource.naturalWidth || imgSource.width;
                canvas.height = imgSource.naturalHeight || imgSource.height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(imgSource, 0, 0);

                let copiedViaElectron = false;
                try {
                    const electron = require('electron');
                    if (electron && electron.clipboard && electron.nativeImage) {
                        const dataUrl = canvas.toDataURL('image/png');
                        const nativeImg = electron.nativeImage.createFromDataURL(dataUrl);
                        electron.clipboard.writeImage(nativeImg);
                        copiedViaElectron = true;
                    }
                } catch (e) {}

                try {
                    canvas.toBlob((blob) => __awaiter(this, void 0, void 0, function* () {
                        try {
                            if (blob && navigator.clipboard && navigator.clipboard.write) {
                                yield navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
                            }
                            new obsidian.Notice(noticeMsg || t("COPY_IMAGE_SUCCESS"));
                        } catch (err) {
                            if (copiedViaElectron) {
                                new obsidian.Notice(noticeMsg || t("COPY_IMAGE_SUCCESS"));
                            } else {
                                new obsidian.Notice(noticeMsg ? t("CUT_IMAGE_ERROR") : t("COPY_IMAGE_ERROR"));
                                console.error(err);
                            }
                        }
                    }));
                } catch (error) {
                    if (copiedViaElectron) {
                        new obsidian.Notice(noticeMsg || t("COPY_IMAGE_SUCCESS"));
                    } else {
                        new obsidian.Notice(noticeMsg ? t("CUT_IMAGE_ERROR") : t("COPY_IMAGE_ERROR"));
                        console.error(error);
                    }
                }
            } catch (err) {
                new obsidian.Notice(noticeMsg ? t("CUT_IMAGE_ERROR") : t("COPY_IMAGE_ERROR"));
                console.error('copyImage error', err);
            }
        };

        if (imgEle.complete && (imgEle.naturalWidth || imgEle.width)) {
            doCopy(imgEle);
        } else {
            let image = new Image();
            image.crossOrigin = 'anonymous';
            image.src = imgEle.src;
            image.onload = () => doCopy(image);
            image.onerror = () => {
                new obsidian.Notice(t("COPY_IMAGE_ERROR"));
            };
        }
    }
}
ImgUtil.calculateImgZoomSize = (realImg, imgCto, windowWidth, windowHeight) => {
    if (!windowWidth) {
        windowWidth = document.documentElement.clientWidth || document.body.clientWidth;
    }
    if (!windowHeight) {
        windowHeight = (document.documentElement.clientHeight || document.body.clientHeight) - 100;
    }
    const windowZoomWidth = windowWidth * 0.85;
    const windowZoomHeight = windowHeight * 0.85;

    let origEl = imgCto.targetOriginalImgEl;
    let realW = realImg.width;
    let realH = realImg.height;

    // Detect true aspect ratio and dimensions, especially for SVGs where Chromium defaults to 300x150
    if (origEl) {
        if (origEl.naturalWidth && origEl.naturalHeight && !(origEl.naturalWidth === 300 && origEl.naturalHeight === 150 && (origEl.src || '').includes('.svg'))) {
            realW = origEl.naturalWidth;
            realH = origEl.naturalHeight;
        } else if (origEl.clientWidth && origEl.clientHeight) {
            if ((realW === 300 && realH === 150 && (origEl.src || '').includes('.svg')) || realW <= 0) {
                realW = origEl.clientWidth;
                realH = origEl.clientHeight;
            }
        }
    }

    if (!realW || realW <= 0) realW = 800;
    if (!realH || realH <= 0) realH = 600;

    // Scale to fit window zoom area comfortably (default to expanded view)
    let fitScale = Math.min(windowZoomWidth / realW, windowZoomHeight / realH);
    // Don't blow up tiny icons excessively (< 48px)
    if (realW < 48 && realH < 48 && (!origEl || origEl.clientWidth < 48)) {
        fitScale = Math.min(fitScale, 2.0);
    }

    let tempWidth = Math.round(realW * fitScale);
    let tempHeight = Math.round(realH * fitScale);

    // cache image info: curWidth, curHeight, realWidth, realHeight, left, top
    imgCto.left = (windowWidth - tempWidth) / 2;
    imgCto.top = (windowHeight - tempHeight) / 2;
    imgCto.curWidth = tempWidth;
    imgCto.curHeight = tempHeight;
    imgCto.realWidth = realW;
    imgCto.realHeight = realH;
    return imgCto;
};
/**
 * zoom an image
 * @param ratio
 * @param targetImgInfo
 * @param offsetSize
 * @param actualSize
 * @returns
 */
ImgUtil.zoom = (ratio, targetImgInfo, offsetSize, actualSize) => {
    let zoomRatio;
    if (!actualSize) {
        const zoomInFlag = ratio > 0;
        ratio = zoomInFlag ? 1 + ratio : 1 / (1 - ratio);
        zoomRatio = targetImgInfo.curWidth * ratio / targetImgInfo.realWidth;
    }
    // Snap to 100% zoom when we pass over it
    const curRatio = targetImgInfo.curWidth / targetImgInfo.realWidth;
    if (actualSize || (curRatio < 1 && zoomRatio > 1) || (curRatio > 1 && zoomRatio < 1)) {
        // set zoom ratio to 100%
        zoomRatio = 1;
        // reduce snap offset ratio accordingly
        ratio = 1 / curRatio;
    }
    let newWidth = targetImgInfo.realWidth * zoomRatio;
    let newHeight = targetImgInfo.realHeight * zoomRatio;
    if (IMG_VIEW_MIN >= newWidth || IMG_VIEW_MIN >= newHeight) {
        // set minimum width or height
        if (IMG_VIEW_MIN >= newWidth) {
            newWidth = IMG_VIEW_MIN;
            newHeight = (newWidth * targetImgInfo.realHeight) / targetImgInfo.realWidth;
        }
        else {
            newHeight = IMG_VIEW_MIN;
            newWidth = (newHeight * targetImgInfo.realWidth) / targetImgInfo.realHeight;
        }
        ratio = 1;
    }
    const left = targetImgInfo.left + offsetSize.offsetX * (1 - ratio);
    const top = targetImgInfo.top + offsetSize.offsetY * (1 - ratio);
    // cache image info: curWidth, curHeight, left, top
    targetImgInfo.curWidth = newWidth;
    targetImgInfo.curHeight = newHeight;
    targetImgInfo.left = left;
    targetImgInfo.top = top;
    // return { newWidth, left, top };
    return targetImgInfo;
};
ImgUtil.transform = (targetImgInfo) => {
    let transform = 'rotate(' + targetImgInfo.rotate + 'deg)';
    if (targetImgInfo.scaleX) {
        transform += ' scaleX(-1)';
    }
    if (targetImgInfo.scaleY) {
        transform += ' scaleY(-1)';
    }
    targetImgInfo.imgViewEl.style.setProperty('transform', transform);
};
ImgUtil.rotate = (degree, targetImgInfo) => {
    targetImgInfo.imgViewEl.style.setProperty('transform', 'rotate(' + (targetImgInfo.rotate += degree) + 'deg)');
};
ImgUtil.invertImgColor = (imgEle, open) => {
    if (open) {
        imgEle.style.setProperty('filter', 'invert(1) hue-rotate(180deg)');
        imgEle.style.setProperty('mix-blend-mode', 'screen');
    }
    else {
        imgEle.style.setProperty('filter', 'none');
        imgEle.style.setProperty('mix-blend-mode', 'normal');
    }
    // open ? imgEle.addClass('image-toolkit-img-invert') : imgEle.removeClass('image-toolkit-img-invert');
};

class ContainerView {
    constructor(plugin) {
        this.lastClickedImgDefaultStyle = {
            borderWidth: '',
            borderStyle: '',
            borderColor: ''
        };
        this.imgGlobalStatus = new ImgStatusCto();
        this.imgInfo = new ImgInfoCto();
        this.getViewMode = () => {
            return this.plugin.settings.viewMode;
        };
        this.isPinMode = () => {
            return ViewMode.Pin === this.getViewMode();
        };
        this.isNormalMode = () => {
            return ViewMode.Normal === this.getViewMode();
        };
        this.setMenuView = (menuView) => {
            this.menuView = menuView;
        };
        this.getPlugin = () => {
            return this.plugin;
        };
        this.getLastClickedImgEl = () => {
            return this.lastClickedImgEl;
        };
        this.getActiveImg = () => {
            return this.imgGlobalStatus.activeImg;
        };
        this.getDoc = () => {
            return this.doc;
        };
        /*public setPinMaximum = (val: number) => {
          this.pinMaximum = val;
        }*/
        this.getOitContainerViewEl = () => {
            return this.imgInfo.imgContainerEl;
        };
        this.getParentContainerEl = (targetEl) => {
            if (!targetEl) {
                return this.parentContainerEl;
            }
            if (!this.parentContainerEl) {
                this.parentContainerEl = targetEl.matchParent('body');
                this.doc = this.parentContainerEl.ownerDocument;
            }
            return this.parentContainerEl;
        };
        //region ================== Container View & Init ========================
        /**
         * Render when clicking an image (core step)
         * @param targetEl clicked image's element
         * @returns
         */
        this.renderContainer = (targetEl) => {
            if (!this.checkStatus())
                return;
            const matchedImg = this.initContainerView(targetEl, this.getParentContainerEl(targetEl));
            if (!matchedImg)
                return;
            this.openOitContainerView(matchedImg);
            this.renderGalleryNavbar();
            this.refreshImg(matchedImg, targetEl.src, targetEl.alt);
            matchedImg.mtime = new Date().getTime();
        };
        /**
         * initContainerDom ->
         * @param targetEl
         * @param parentContainerEl  targetEl's body
         */
        this.initContainerView = (targetEl, parentContainerEl) => {
            const matchedImg = this.initContainerDom(parentContainerEl);
            if (!matchedImg)
                return null;
            matchedImg.targetOriginalImgEl = targetEl;
            this.restoreBorderForLastClickedImg();
            this.initDefaultData(matchedImg, window.getComputedStyle(targetEl));
            this.addBorderForLastClickedImg(targetEl);
            this.addOrRemoveEvents(matchedImg, true); // add events
            return matchedImg;
        };
        this.removeOitContainerView = () => {
            var _a;
            this.restoreBorderForLastClickedImg();
            this.removeGalleryNavbar();
            (_a = this.imgInfo.oitContainerEl) === null || _a === void 0 ? void 0 : _a.remove();
            this.imgInfo.oitContainerEl = null;
            this.imgInfo.imgContainerEl = null;
            this.imgGlobalStatus.dragging = false;
            this.imgGlobalStatus.popup = false;
            this.imgGlobalStatus.activeImgZIndex = 0;
            this.imgGlobalStatus.fullScreen = false;
            this.imgGlobalStatus.activeImg = null;
            // clear imgList
            this.imgInfo.imgList.length = 0;
        };
        this.checkStatus = () => {
            const viewMode = this.plugin.getViewMode();
            if (!viewMode)
                return false;
            // none of popped-up-images
            if (!this.imgGlobalStatus.popup)
                return true;
            // Pin mode && Cover mode
            if (this.isPinMode() && this.plugin.settings.pinCoverMode)
                return true;
            // configured max images > current pop-up images
            if (this.getConfiguredPinMaximum() > this.imgInfo.getPopupImgNum())
                return true;
            new obsidian.Notice(t("PIN_MAXIMUM_NOTICE"));
            return false;
        };
        this.getConfiguredPinMaximum = () => {
            if (this.isPinMode())
                return this.plugin.settings.pinMaximum;
            return 1;
        };
        this.initDefaultData = (matchedImg, targetImgStyle) => {
            if (targetImgStyle) {
                matchedImg.defaultImgStyle.transform = 'none';
                matchedImg.defaultImgStyle.filter = targetImgStyle.filter;
                matchedImg.defaultImgStyle.mixBlendMode = targetImgStyle.mixBlendMode;
                matchedImg.defaultImgStyle.borderWidth = targetImgStyle.borderWidth;
                matchedImg.defaultImgStyle.borderStyle = targetImgStyle.borderStyle;
                matchedImg.defaultImgStyle.borderColor = targetImgStyle.borderColor;
                this.lastClickedImgDefaultStyle.borderWidth = targetImgStyle.borderWidth;
                this.lastClickedImgDefaultStyle.borderStyle = targetImgStyle.borderStyle;
                this.lastClickedImgDefaultStyle.borderColor = targetImgStyle.borderColor;
            }
            this.imgGlobalStatus.dragging = false;
            this.imgGlobalStatus.arrowUp = false;
            this.imgGlobalStatus.arrowDown = false;
            this.imgGlobalStatus.arrowLeft = false;
            this.imgGlobalStatus.arrowRight = false;
            matchedImg.invertColor = false;
            matchedImg.scaleX = false;
            matchedImg.scaleY = false;
            matchedImg.fullScreen = false;
            if (!this.imgGlobalStatus.popup) {
                this.resetClickTimer();
            }
        };
        /**
         * set 'data-oit-target' and lastClickedImgEl
         * @param targetEl
         */
        this.setLastClickedImg = (targetEl) => {
            if (!targetEl)
                return;
            // 'data-oit-target' is set for locating current image
            targetEl.setAttribute('data-oit-target', '1');
            this.lastClickedImgEl = targetEl;
        };
        //endregion
        //region ================== (Original) Image Border ========================
        this.addBorderForLastClickedImg = (targetEl) => {
            this.setLastClickedImg(targetEl);
            if (!targetEl || !this.plugin.settings.imageBorderToggle)
                return;
            const lastClickedImgStyle = targetEl === null || targetEl === void 0 ? void 0 : targetEl.style;
            if (!lastClickedImgStyle)
                return;
            lastClickedImgStyle.setProperty('border-width', this.plugin.settings.imageBorderWidth);
            lastClickedImgStyle.setProperty('border-style', this.plugin.settings.imageBorderStyle);
            lastClickedImgStyle.setProperty('border-color', this.plugin.settings.imageBorderColor);
        };
        /**
         * remove 'data-oit-target'
         * restore default border style
         */
        this.restoreBorderForLastClickedImg = () => {
            if (!this.lastClickedImgEl)
                return;
            this.lastClickedImgEl.removeAttribute('data-oit-target');
            const lastClickedImgStyle = this.lastClickedImgEl.style;
            if (lastClickedImgStyle) {
                lastClickedImgStyle.setProperty('border-width', this.lastClickedImgDefaultStyle.borderWidth);
                lastClickedImgStyle.setProperty('border-style', this.lastClickedImgDefaultStyle.borderStyle);
                lastClickedImgStyle.setProperty('border-color', this.lastClickedImgDefaultStyle.borderColor);
            }
        };
        //endregion
        //region ================== Image ========================
        this.updateImgViewElAndList = (imgInfo) => {
            if (!(imgInfo === null || imgInfo === void 0 ? void 0 : imgInfo.imgContainerEl))
                return;
            const pinMaximum = this.getConfiguredPinMaximum();
            const imgNum = this.imgInfo.imgList.length;
            if (pinMaximum < imgNum) {
                // remove all imgViewEl and imgList
                imgInfo.imgContainerEl.innerHTML = '';
                // clear imgList
                imgInfo.imgList.length = 0;
            }
            // let isUpdate: boolean = false;
            const curTime = new Date().getTime();
            for (let i = imgNum; i < pinMaximum; i++) {
                // <div class="oit-img-container"> `<img class='oit-img-view' data-index='0' src='' alt=''>` </div>
                let imgViewEl = createEl('img');
                imgViewEl.addClass(OIT_CLASS.IMG_VIEW);
                imgViewEl.hidden = true; // hide 'oit-img-view' for now
                imgViewEl.dataset.index = i + ''; // set data-index
                this.setImgViewDefaultBackground(imgViewEl);
                imgInfo.imgContainerEl.appendChild(imgViewEl);
                // cache imgList
                imgInfo.imgList.push(new ImgCto(i, curTime, imgViewEl));
                // isUpdate = true;
            }
        };
        this.getMatchedImg = () => {
            let earliestImg;
            for (const img of this.imgInfo.imgList) {
                if (!earliestImg || earliestImg.mtime > img.mtime)
                    earliestImg = img;
                if (img.popup)
                    continue;
                return img;
            }
            if (this.plugin.settings.pinCoverMode) {
                return earliestImg;
            }
            return null;
        };
        /**
         * it may from: renderContainerView(), switch GalleryNavbarView, click toolbar_refresh
         * @param imgCto
         * @param imgSrc
         * @param imgAlt
         * @param imgTitleIndex
         */
        this.refreshImg = (imgCto, imgSrc, imgAlt, imgTitleIndex) => {
            if (!imgSrc)
                imgSrc = imgCto.imgViewEl.src;
            if (!imgAlt)
                imgAlt = imgCto.imgViewEl.alt;
            this.renderImgTitle(imgAlt, imgTitleIndex);
            if (imgSrc) {
                if (imgCto.refreshImgInterval) {
                    clearInterval(imgCto.refreshImgInterval);
                    imgCto.refreshImgInterval = null;
                }
                let realImg = new Image();
                realImg.src = imgSrc;
                imgCto.refreshImgInterval = setInterval((realImg) => {
                    var _a, _b;
                    if (realImg.width > 0 || realImg.height > 0) {
                        clearInterval(imgCto.refreshImgInterval);
                        imgCto.refreshImgInterval = null;
                        this.setImgViewPosition(ImgUtil.calculateImgZoomSize(realImg, imgCto, (_a = this.parentContainerEl) === null || _a === void 0 ? void 0 : _a.clientWidth, (_b = this.parentContainerEl) === null || _b === void 0 ? void 0 : _b.clientHeight), 0);
                        this.renderImgView(imgCto.imgViewEl, imgSrc, imgAlt);
                        this.renderImgTip(imgCto);
                        imgCto.imgViewEl.style.setProperty('transform', imgCto.defaultImgStyle.transform);
                        imgCto.imgViewEl.style.setProperty('filter', imgCto.defaultImgStyle.filter);
                        imgCto.imgViewEl.style.setProperty('mix-blend-mode', imgCto.defaultImgStyle.mixBlendMode);
                    }
                }, 40, realImg);
            }
        };
        this.renderImgTitle = (name, index) => {
        };
        this.setImgViewPosition = (imgZoomSize, rotate) => {
            const imgViewEl = imgZoomSize.imgViewEl;
            if (!imgViewEl)
                return;
            if (imgZoomSize) {
                imgViewEl.setAttribute('width', imgZoomSize.curWidth + 'px');
                imgViewEl.style.setProperty('margin-top', imgZoomSize.top + 'px', 'important');
                imgViewEl.style.setProperty('margin-left', imgZoomSize.left + 'px', 'important');
            }
            const rotateDeg = rotate ? rotate : 0;
            imgViewEl.style.setProperty('transform', 'rotate(' + rotateDeg + 'deg)');
            imgZoomSize.rotate = rotateDeg;
        };
        this.renderImgView = (imgViewEl, src, alt) => {
            if (!imgViewEl)
                return;
            imgViewEl.setAttribute('src', src);
            imgViewEl.setAttribute('alt', alt);
            imgViewEl.hidden = !src && !alt;
        };
        this.renderImgTip = (activeImg) => {
            if (!activeImg)
                activeImg = this.imgGlobalStatus.activeImg;
            if (activeImg && this.imgInfo.imgTipEl && activeImg.realWidth > 0 && activeImg.curWidth > 0) {
                if (this.imgInfo.imgTipTimeout) {
                    window.clearTimeout(this.imgInfo.imgTipTimeout);
                }
                if (this.plugin.settings.imgTipToggle) {
                    this.imgInfo.imgTipEl.hidden = false; // display 'oit-img-tip'
                    const ratio = activeImg.curWidth * 100 / activeImg.realWidth;
                    const isSingleDigit = 10 > ratio;
                    const width = isSingleDigit ? 20 : 40;
                    const left = activeImg.left + activeImg.curWidth / 2 - width / 2;
                    const top = activeImg.top + activeImg.curHeight / 2 - 10;
                    this.imgInfo.imgTipEl.style.setProperty("width", width + 'px');
                    this.imgInfo.imgTipEl.style.setProperty("font-size", isSingleDigit || 100 >= activeImg.curWidth ? 'xx-small' : 'x-small');
                    this.imgInfo.imgTipEl.style.setProperty("left", left + 'px');
                    this.imgInfo.imgTipEl.style.setProperty("top", top + 'px');
                    this.imgInfo.imgTipEl.style.setProperty("z-index", activeImg.zIndex + '');
                    this.imgInfo.imgTipEl.setText(parseInt(ratio + '') + '%');
                    this.imgInfo.imgTipTimeout = window.setTimeout(() => {
                        this.imgInfo.imgTipEl.hidden = true;
                    }, 1000);
                }
                else {
                    this.imgInfo.imgTipEl.hidden = true; // hide 'oit-img-tip'
                    this.imgInfo.imgTipTimeout = null;
                }
            }
        };
        this.setImgViewDefaultBackgroundForImgList = () => {
            for (const imgCto of this.imgInfo.imgList) {
                this.setImgViewDefaultBackground(imgCto.imgViewEl);
            }
        };
        this.setImgViewDefaultBackground = (imgViewEl) => {
            if (!imgViewEl)
                return;
            if (this.plugin.settings.imgViewBackgroundColor && IMG_DEFAULT_BACKGROUND_COLOR != this.plugin.settings.imgViewBackgroundColor) {
                imgViewEl.removeClass('img-default-background');
                imgViewEl.style.setProperty('background-color', this.plugin.settings.imgViewBackgroundColor);
            }
            else {
                imgViewEl.addClass('img-default-background');
                imgViewEl.style.removeProperty('background-color');
            }
        };
        this.setActiveImgZIndex = (activeImg) => {
        };
        //endregion
        //region ================== Gallery NavBar ========================
        this.switchImageOnGalleryNavBar = (event, next) => {
        };
        this.renderGalleryNavbar = () => {
        };
        this.removeGalleryNavbar = () => {
        };
        //endregion
        //region ================== full screen ========================
        /**
         * full-screen mode
         */
        this.showPlayerImg = (activeImg) => {
            if (!activeImg && !(activeImg = this.imgGlobalStatus.activeImg))
                return;
            this.imgGlobalStatus.fullScreen = true;
            activeImg.fullScreen = true;
            // activeImg.imgViewEl.style.setProperty('display', 'none', 'important'); // hide imgViewEl
            // this.imgInfoCto.imgFooterEl?.style.setProperty('display', 'none'); // hide 'oit-img-footer'
            // show the img-player
            this.imgInfo.imgPlayerEl.style.setProperty('display', 'block');
            this.imgInfo.imgPlayerEl.style.setProperty('z-index', (this.imgGlobalStatus.activeImgZIndex + 10) + '');
            this.imgInfo.imgPlayerEl.addEventListener('click', this.closePlayerImg);
            const windowWidth = this.doc.documentElement.clientWidth || this.doc.body.clientWidth;
            const windowHeight = this.doc.documentElement.clientHeight || this.doc.body.clientHeight;
            let newWidth, newHeight;
            let top = 0;
            if (IMG_FULL_SCREEN_MODE.STRETCH == this.plugin.settings.imgFullScreenMode) {
                newWidth = windowWidth + 'px';
                newHeight = windowHeight + 'px';
            }
            else if (IMG_FULL_SCREEN_MODE.FILL == this.plugin.settings.imgFullScreenMode) {
                newWidth = '100%';
                newHeight = '100%';
            }
            else {
                // fit
                const widthRatio = windowWidth / activeImg.realWidth;
                const heightRatio = windowHeight / activeImg.realHeight;
                if (widthRatio <= heightRatio) {
                    newWidth = windowWidth;
                    newHeight = widthRatio * activeImg.realHeight;
                }
                else {
                    newHeight = windowHeight;
                    newWidth = heightRatio * activeImg.realWidth;
                }
                top = (windowHeight - newHeight) / 2;
                newWidth = newWidth + 'px';
                newHeight = newHeight + 'px';
            }
            const imgPlayerImgViewEl = this.imgInfo.imgPlayerImgViewEl;
            if (imgPlayerImgViewEl) {
                imgPlayerImgViewEl.setAttribute('src', activeImg.imgViewEl.src);
                imgPlayerImgViewEl.setAttribute('alt', activeImg.imgViewEl.alt);
                imgPlayerImgViewEl.setAttribute('width', newWidth);
                imgPlayerImgViewEl.setAttribute('height', newHeight);
                imgPlayerImgViewEl.style.setProperty('margin-top', top + 'px');
                //this.imgInfo.imgPlayerImgViewEl.style.setProperty('margin-left', left + 'px');
                this.setImgViewDefaultBackground(imgPlayerImgViewEl);
            }
        };
        /**
         * close full screen
         */
        this.closePlayerImg = () => {
            for (const imgCto of this.imgInfo.imgList) {
                if (!imgCto.fullScreen)
                    continue;
                // show the popped up image
                // imgCto.imgViewEl?.style.setProperty('display', 'block', 'important');
                // this.imgInfoCto.imgFooterEl?.style.setProperty('display', 'block');
            }
            // hide full screen
            if (this.imgInfo.imgPlayerEl) {
                this.imgInfo.imgPlayerEl.style.setProperty('display', 'none'); // hide 'img-player'
                this.imgInfo.imgPlayerEl.removeEventListener('click', this.closePlayerImg);
            }
            if (this.imgInfo.imgPlayerImgViewEl) {
                this.imgInfo.imgPlayerImgViewEl.setAttribute('src', '');
                this.imgInfo.imgPlayerImgViewEl.setAttribute('alt', '');
            }
            this.imgGlobalStatus.fullScreen = false;
        };
        //endregion
        //region ================== events ========================
        this.addOrRemoveEvents = (matchedImg, isAdd) => {
            if (isAdd) {
                if (!this.imgGlobalStatus.popup) {
                    this.doc.addEventListener('keydown', this.triggerKeydown);
                    this.doc.addEventListener('keyup', this.triggerKeyup);
                }
                if (this.isNormalMode()) {
                    // click event: hide container view
                    this.imgInfo.oitContainerEl.addEventListener('click', this.closeContainerView);
                }
                matchedImg.imgViewEl.addEventListener('mouseenter', this.mouseenterImgView);
                matchedImg.imgViewEl.addEventListener('mouseleave', this.mouseleaveImgView);
                // drag the image via mouse
                matchedImg.imgViewEl.addEventListener('mousedown', this.mousedownImgView);
                matchedImg.imgViewEl.addEventListener('mouseup', this.mouseupImgView);
                // zoom the image via mouse wheel
                matchedImg.imgViewEl.addEventListener('mousewheel', this.mousewheelViewContainer, { passive: true });
            }
            else {
                if (!this.imgGlobalStatus.popup) {
                    this.doc.removeEventListener('keydown', this.triggerKeydown);
                    this.doc.removeEventListener('keyup', this.triggerKeyup);
                    if (this.imgGlobalStatus.clickTimer) {
                        window.clearTimeout(this.imgGlobalStatus.clickTimer);
                        this.imgGlobalStatus.clickTimer = null;
                        this.imgGlobalStatus.clickCount = 0;
                    }
                }
                if (!this.isPinMode()) {
                    this.imgInfo.oitContainerEl.removeEventListener('click', this.closeContainerView);
                }
                matchedImg.imgViewEl.removeEventListener('mouseenter', this.mouseenterImgView);
                matchedImg.imgViewEl.removeEventListener('mouseleave', this.mouseleaveImgView);
                matchedImg.imgViewEl.removeEventListener('mousedown', this.mousedownImgView);
                matchedImg.imgViewEl.removeEventListener('mouseup', this.mouseupImgView);
                matchedImg.imgViewEl.removeEventListener('mousewheel', this.mousewheelViewContainer);
                if (matchedImg.refreshImgInterval) {
                    clearInterval(matchedImg.refreshImgInterval);
                    matchedImg.refreshImgInterval = null;
                }
            }
        };
        this.triggerKeyup = (event) => {
            // console.log('keyup', event, event.key);
            const key = event.key;
            if (!key)
                return;
            if (!('Escape' === key)) {
                event.preventDefault();
                event.stopPropagation();
            }
            switch (key) {
                case 'Escape':
                    // close full screen, hide container view
                    this.imgGlobalStatus.fullScreen ? this.closePlayerImg() : this.closeContainerView();
                    break;
                case 'ArrowUp':
                    this.imgGlobalStatus.arrowUp = false;
                    break;
                case 'ArrowDown':
                    this.imgGlobalStatus.arrowDown = false;
                    break;
                case 'ArrowLeft':
                    this.imgGlobalStatus.arrowLeft = false;
                    break;
                case 'ArrowRight':
                    this.imgGlobalStatus.arrowRight = false;
                    break;
            }
        };
        /**
         * move the image by keyboard
         * @param event
         */
        this.triggerKeydown = (event) => {
            //console.log('keydown', event, event.key, this.imgStatus);
            if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && (event.key === 'c' || event.key === 'C')) {
                event.preventDefault();
                event.stopPropagation();
                const activeImg = this.getActiveImg();
                if (activeImg && activeImg.imgViewEl) {
                    ImgUtil.copyImage(activeImg.imgViewEl, activeImg.curWidth, activeImg.curHeight);
                }
                return;
            }
            if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && (event.key === 'x' || event.key === 'X')) {
                event.preventDefault();
                event.stopPropagation();
                const activeImg = this.getActiveImg();
                if (activeImg && activeImg.imgViewEl) {
                    ImgUtil.copyImage(activeImg.imgViewEl, activeImg.curWidth, activeImg.curHeight, t('CUT_IMAGE_SUCCESS'));
                    if (this.plugin && activeImg.targetOriginalImgEl) {
                        this.plugin.removeImageFromEditor(activeImg.targetOriginalImgEl);
                    }
                    this.closeContainerView();
                }
                return;
            }
            if (this.isPinMode())
                return;
            event.preventDefault();
            event.stopPropagation();
            switch (event.key) {
                case 'ArrowUp':
                    this.imgGlobalStatus.arrowUp = true;
                    this.moveImgViewByHotkey(event, 'UP');
                    break;
                case 'ArrowDown':
                    this.imgGlobalStatus.arrowDown = true;
                    this.moveImgViewByHotkey(event, 'DOWN');
                    break;
                case 'ArrowLeft':
                    this.imgGlobalStatus.arrowLeft = true;
                    this.switchImageOnGalleryNavBar(event, false);
                    break;
                case 'ArrowRight':
                    this.imgGlobalStatus.arrowRight = true;
                    this.switchImageOnGalleryNavBar(event, true);
                    break;
            }
        };
        this.moveImgViewByHotkey = (event, orientation) => {
            if (!orientation || !this.imgGlobalStatus.popup || !this.checkHotkeySettings(event, this.plugin.settings.moveTheImageHotkey))
                return;
            switch (orientation) {
                case 'UP':
                    this.mousemoveImgView(null, { offsetX: 0, offsetY: -this.plugin.settings.imageMoveSpeed });
                    break;
                case 'DOWN':
                    this.mousemoveImgView(null, { offsetX: 0, offsetY: this.plugin.settings.imageMoveSpeed });
                    break;
                case 'LEFT':
                    this.mousemoveImgView(null, { offsetX: -this.plugin.settings.imageMoveSpeed, offsetY: 0 });
                    break;
                case 'RIGHT':
                    this.mousemoveImgView(null, { offsetX: this.plugin.settings.imageMoveSpeed, offsetY: 0 });
                    break;
                case 'UP_LEFT':
                    this.mousemoveImgView(null, {
                        offsetX: -this.plugin.settings.imageMoveSpeed,
                        offsetY: -this.plugin.settings.imageMoveSpeed
                    });
                    break;
                case 'UP_RIGHT':
                    this.mousemoveImgView(null, {
                        offsetX: this.plugin.settings.imageMoveSpeed,
                        offsetY: -this.plugin.settings.imageMoveSpeed
                    });
                    break;
                case 'DOWN_LEFT':
                    this.mousemoveImgView(null, {
                        offsetX: -this.plugin.settings.imageMoveSpeed,
                        offsetY: this.plugin.settings.imageMoveSpeed
                    });
                    break;
                case 'DOWN_RIGHT':
                    this.mousemoveImgView(null, {
                        offsetX: this.plugin.settings.imageMoveSpeed,
                        offsetY: this.plugin.settings.imageMoveSpeed
                    });
                    break;
            }
        };
        this.checkHotkeySettings = (event, hotkey) => {
            // console.log("[oit] checkHotkeySettings: ", event.ctrlKey, event.altKey, event.shiftKey)
            switch (hotkey) {
                case "NONE":
                    return !event.ctrlKey && !event.altKey && !event.shiftKey;
                case "CTRL":
                    return event.ctrlKey && !event.altKey && !event.shiftKey;
                case "ALT":
                    return !event.ctrlKey && event.altKey && !event.shiftKey;
                case "SHIFT":
                    return !event.ctrlKey && !event.altKey && event.shiftKey;
                case "CTRL_ALT":
                    return event.ctrlKey && event.altKey && !event.shiftKey;
                case "CTRL_SHIFT":
                    return event.ctrlKey && !event.altKey && event.shiftKey;
                case "SHIFT_ALT":
                    return !event.ctrlKey && event.altKey && event.shiftKey;
                case "CTRL_SHIFT_ALT":
                    return event.ctrlKey && event.altKey && event.shiftKey;
            }
            return false;
        };
        this.mouseenterImgView = (event) => {
            this.resetClickTimer();
            event.stopPropagation();
            event.preventDefault();
            this.getAndUpdateActiveImg(event);
            // console.log('mouseenterImgView', event, this.imgGlobalStatus.activeImg);
        };
        this.mousedownImgView = (event) => {
            // console.log('mousedownImgView', event, this.imgGlobalStatus.activeImg, event.button);
            event.stopPropagation();
            event.preventDefault();
            const activeImg = this.getAndUpdateActiveImg(event);
            if (!activeImg)
                return;
            if (0 == event.button) { // left click
                this.setClickTimer(activeImg);
                this.setActiveImgZIndex(activeImg);
                this.imgGlobalStatus.dragging = true;
                // 鼠标相对于图片的位置
                activeImg.moveX = activeImg.imgViewEl.offsetLeft - event.clientX;
                activeImg.moveY = activeImg.imgViewEl.offsetTop - event.clientY;
                // 鼠标按下时持续触发/移动事件
                activeImg.imgViewEl.onmousemove = this.mousemoveImgView;
            }
        };
        /**
         * move the image by mouse or keyboard
         * @param event
         * @param offsetSize
         */
        this.mousemoveImgView = (event, offsetSize) => {
            // console.log('mousemoveImgView', event, this.imgGlobalStatus.activeImg);
            const activeImg = this.imgGlobalStatus.activeImg;
            if (!activeImg)
                return;
            if (event) {
                if (!this.imgGlobalStatus.dragging)
                    return;
                // drag via mouse cursor (Both Mode)
                activeImg.left = event.clientX + activeImg.moveX;
                activeImg.top = event.clientY + activeImg.moveY;
            }
            else if (offsetSize) {
                // move by arrow keys (Normal Mode)
                activeImg.left += offsetSize.offsetX;
                activeImg.top += offsetSize.offsetY;
            }
            else {
                return;
            }
            // move the image
            activeImg.imgViewEl.style.setProperty('margin-left', activeImg.left + 'px', 'important');
            activeImg.imgViewEl.style.setProperty('margin-top', activeImg.top + 'px', 'important');
        };
        this.mouseupImgView = (event) => {
            var _a;
            // console.log('mouseupImgView', event, this.imgGlobalStatus.activeImg);
            this.imgGlobalStatus.dragging = false;
            event.preventDefault();
            event.stopPropagation();
            const activeImg = this.imgGlobalStatus.activeImg;
            if (activeImg) {
                activeImg.imgViewEl.onmousemove = null;
                if (2 == event.button) { // right click
                    (_a = this.menuView) === null || _a === void 0 ? void 0 : _a.show(event, activeImg);
                }
            }
        };
        this.mouseleaveImgView = (event) => {
            // console.log('mouseleaveImgView', event, this.imgGlobalStatus.activeImg, '>>> set null');
            this.imgGlobalStatus.dragging = false;
            this.resetClickTimer();
            event.preventDefault();
            event.stopPropagation();
            const activeImg = this.imgGlobalStatus.activeImg;
            if (activeImg) {
                activeImg.imgViewEl.onmousemove = null;
                this.setActiveImgForMouseEvent(null); // for pin mode
            }
        };
        this.setClickTimer = (activeImg) => {
            ++this.imgGlobalStatus.clickCount;
            window.clearTimeout(this.imgGlobalStatus.clickTimer);
            this.imgGlobalStatus.clickTimer = window.setTimeout(() => {
                const clickCount = this.imgGlobalStatus.clickCount;
                this.resetClickTimer();
                if (2 === clickCount) { // double click
                    if (!activeImg)
                        activeImg = this.imgGlobalStatus.activeImg;
                    // console.log('mousedownImgView: double click...', activeImg.index);
                    this.clickImgToolbar(null, this.plugin.settings.doubleClickToolbar, activeImg);
                }
            }, 200);
        };
        this.resetClickTimer = () => {
            this.imgGlobalStatus.clickTimer = null;
            this.imgGlobalStatus.clickCount = 0;
        };
        this.getAndUpdateActiveImg = (event) => {
            const targetEl = event.target;
            let index;
            if (!targetEl || !(index = targetEl.dataset.index))
                return;
            const activeImg = this.imgInfo.imgList[parseInt(index)];
            if (activeImg && (!this.imgGlobalStatus.activeImg || activeImg.index !== this.imgGlobalStatus.activeImg.index)) {
                this.setActiveImgForMouseEvent(activeImg); // update activeImg
            }
            // console.log('getAndUpdateActiveImg: ', activeImg)
            return activeImg;
        };
        this.mousewheelViewContainer = (event) => {
            // event.preventDefault();
            event.stopPropagation();
            // @ts-ignore
            this.zoomAndRender(0 < event.wheelDelta ? 0.1 : -0.1, event);
        };
        this.zoomAndRender = (ratio, event, actualSize, activeImg) => {
            if (!activeImg) {
                activeImg = this.imgGlobalStatus.activeImg;
            }
            let activeImgViewEl;
            if (!activeImg || !(activeImgViewEl = activeImg.imgViewEl))
                return;
            let offsetSize = { offsetX: 0, offsetY: 0 };
            if (event) {
                offsetSize.offsetX = event.offsetX;
                offsetSize.offsetY = event.offsetY;
            }
            else {
                offsetSize.offsetX = activeImg.curWidth / 2;
                offsetSize.offsetY = activeImg.curHeight / 2;
            }
            const zoomData = ImgUtil.zoom(ratio, activeImg, offsetSize, actualSize);
            this.renderImgTip(activeImg);
            activeImgViewEl.setAttribute('width', zoomData.curWidth + 'px');
            activeImgViewEl.style.setProperty('margin-top', zoomData.top + 'px', 'important');
            activeImgViewEl.style.setProperty('margin-left', zoomData.left + 'px', 'important');
        };
        this.clickImgToolbar = (event, targetElClass, activeImg) => {
            if (!targetElClass && !activeImg) {
                if (!event)
                    return;
                // comes from clicking toolbar
                targetElClass = event.target.className;
                activeImg = this.imgGlobalStatus.activeImg;
            }
            switch (targetElClass) {
                case 'toolbar_zoom_to_100':
                    this.zoomAndRender(null, null, true, activeImg);
                    break;
                case 'toolbar_zoom_in':
                    this.zoomAndRender(0.1);
                    break;
                case 'toolbar_zoom_out':
                    this.zoomAndRender(-0.1);
                    break;
                case 'toolbar_full_screen':
                    this.showPlayerImg(activeImg);
                    break;
                case 'toolbar_refresh':
                    this.refreshImg(activeImg);
                    break;
                case 'toolbar_rotate_left':
                    activeImg.rotate -= 90;
                    ImgUtil.transform(activeImg);
                    break;
                case 'toolbar_rotate_right':
                    activeImg.rotate += 90;
                    ImgUtil.transform(activeImg);
                    break;
                case 'toolbar_scale_x':
                    activeImg.scaleX = !activeImg.scaleX;
                    ImgUtil.transform(activeImg);
                    break;
                case 'toolbar_scale_y':
                    activeImg.scaleY = !activeImg.scaleY;
                    ImgUtil.transform(activeImg);
                    break;
                case 'toolbar_invert_color':
                    activeImg.invertColor = !activeImg.invertColor;
                    ImgUtil.invertImgColor(activeImg.imgViewEl, activeImg.invertColor);
                    break;
                case 'toolbar_copy':
                    ImgUtil.copyImage(activeImg.imgViewEl, activeImg.curWidth, activeImg.curHeight);
                    break;
                case 'toolbar_close':
                    this.closeContainerView(event, activeImg);
                    break;
            }
        };
        this.plugin = plugin;
    }
}

var Md5 = /** @class */ (function () {
    function Md5() {
    }
    Md5.AddUnsigned = function (lX, lY) {
        var lX4, lY4, lX8, lY8, lResult;
        lX8 = (lX & 0x80000000);
        lY8 = (lY & 0x80000000);
        lX4 = (lX & 0x40000000);
        lY4 = (lY & 0x40000000);
        lResult = (lX & 0x3FFFFFFF) + (lY & 0x3FFFFFFF);
        if (!!(lX4 & lY4)) {
            return (lResult ^ 0x80000000 ^ lX8 ^ lY8);
        }
        if (!!(lX4 | lY4)) {
            if (!!(lResult & 0x40000000)) {
                return (lResult ^ 0xC0000000 ^ lX8 ^ lY8);
            }
            else {
                return (lResult ^ 0x40000000 ^ lX8 ^ lY8);
            }
        }
        else {
            return (lResult ^ lX8 ^ lY8);
        }
    };
    Md5.FF = function (a, b, c, d, x, s, ac) {
        a = this.AddUnsigned(a, this.AddUnsigned(this.AddUnsigned(this.F(b, c, d), x), ac));
        return this.AddUnsigned(this.RotateLeft(a, s), b);
    };
    Md5.GG = function (a, b, c, d, x, s, ac) {
        a = this.AddUnsigned(a, this.AddUnsigned(this.AddUnsigned(this.G(b, c, d), x), ac));
        return this.AddUnsigned(this.RotateLeft(a, s), b);
    };
    Md5.HH = function (a, b, c, d, x, s, ac) {
        a = this.AddUnsigned(a, this.AddUnsigned(this.AddUnsigned(this.H(b, c, d), x), ac));
        return this.AddUnsigned(this.RotateLeft(a, s), b);
    };
    Md5.II = function (a, b, c, d, x, s, ac) {
        a = this.AddUnsigned(a, this.AddUnsigned(this.AddUnsigned(this.I(b, c, d), x), ac));
        return this.AddUnsigned(this.RotateLeft(a, s), b);
    };
    Md5.ConvertToWordArray = function (string) {
        var lWordCount, lMessageLength = string.length, lNumberOfWords_temp1 = lMessageLength + 8, lNumberOfWords_temp2 = (lNumberOfWords_temp1 - (lNumberOfWords_temp1 % 64)) / 64, lNumberOfWords = (lNumberOfWords_temp2 + 1) * 16, lWordArray = Array(lNumberOfWords - 1), lBytePosition = 0, lByteCount = 0;
        while (lByteCount < lMessageLength) {
            lWordCount = (lByteCount - (lByteCount % 4)) / 4;
            lBytePosition = (lByteCount % 4) * 8;
            lWordArray[lWordCount] = (lWordArray[lWordCount] | (string.charCodeAt(lByteCount) << lBytePosition));
            lByteCount++;
        }
        lWordCount = (lByteCount - (lByteCount % 4)) / 4;
        lBytePosition = (lByteCount % 4) * 8;
        lWordArray[lWordCount] = lWordArray[lWordCount] | (0x80 << lBytePosition);
        lWordArray[lNumberOfWords - 2] = lMessageLength << 3;
        lWordArray[lNumberOfWords - 1] = lMessageLength >>> 29;
        return lWordArray;
    };
    Md5.WordToHex = function (lValue) {
        var WordToHexValue = "", WordToHexValue_temp = "", lByte, lCount;
        for (lCount = 0; lCount <= 3; lCount++) {
            lByte = (lValue >>> (lCount * 8)) & 255;
            WordToHexValue_temp = "0" + lByte.toString(16);
            WordToHexValue = WordToHexValue + WordToHexValue_temp.slice(-2);
        }
        return WordToHexValue;
    };
    Md5.Utf8Encode = function (string) {
        var utftext = "", c;
        string = string.replace(/\r\n/g, "\n");
        for (var n = 0; n < string.length; n++) {
            c = string.charCodeAt(n);
            if (c < 128) {
                utftext += String.fromCharCode(c);
            }
            else if ((c > 127) && (c < 2048)) {
                utftext += String.fromCharCode((c >> 6) | 192);
                utftext += String.fromCharCode((c & 63) | 128);
            }
            else {
                utftext += String.fromCharCode((c >> 12) | 224);
                utftext += String.fromCharCode(((c >> 6) & 63) | 128);
                utftext += String.fromCharCode((c & 63) | 128);
            }
        }
        return utftext;
    };
    Md5.init = function (string) {
        var temp;
        if (typeof string !== 'string')
            string = JSON.stringify(string);
        this._string = this.Utf8Encode(string);
        this.x = this.ConvertToWordArray(this._string);
        this.a = 0x67452301;
        this.b = 0xEFCDAB89;
        this.c = 0x98BADCFE;
        this.d = 0x10325476;
        for (this.k = 0; this.k < this.x.length; this.k += 16) {
            this.AA = this.a;
            this.BB = this.b;
            this.CC = this.c;
            this.DD = this.d;
            this.a = this.FF(this.a, this.b, this.c, this.d, this.x[this.k], this.S11, 0xD76AA478);
            this.d = this.FF(this.d, this.a, this.b, this.c, this.x[this.k + 1], this.S12, 0xE8C7B756);
            this.c = this.FF(this.c, this.d, this.a, this.b, this.x[this.k + 2], this.S13, 0x242070DB);
            this.b = this.FF(this.b, this.c, this.d, this.a, this.x[this.k + 3], this.S14, 0xC1BDCEEE);
            this.a = this.FF(this.a, this.b, this.c, this.d, this.x[this.k + 4], this.S11, 0xF57C0FAF);
            this.d = this.FF(this.d, this.a, this.b, this.c, this.x[this.k + 5], this.S12, 0x4787C62A);
            this.c = this.FF(this.c, this.d, this.a, this.b, this.x[this.k + 6], this.S13, 0xA8304613);
            this.b = this.FF(this.b, this.c, this.d, this.a, this.x[this.k + 7], this.S14, 0xFD469501);
            this.a = this.FF(this.a, this.b, this.c, this.d, this.x[this.k + 8], this.S11, 0x698098D8);
            this.d = this.FF(this.d, this.a, this.b, this.c, this.x[this.k + 9], this.S12, 0x8B44F7AF);
            this.c = this.FF(this.c, this.d, this.a, this.b, this.x[this.k + 10], this.S13, 0xFFFF5BB1);
            this.b = this.FF(this.b, this.c, this.d, this.a, this.x[this.k + 11], this.S14, 0x895CD7BE);
            this.a = this.FF(this.a, this.b, this.c, this.d, this.x[this.k + 12], this.S11, 0x6B901122);
            this.d = this.FF(this.d, this.a, this.b, this.c, this.x[this.k + 13], this.S12, 0xFD987193);
            this.c = this.FF(this.c, this.d, this.a, this.b, this.x[this.k + 14], this.S13, 0xA679438E);
            this.b = this.FF(this.b, this.c, this.d, this.a, this.x[this.k + 15], this.S14, 0x49B40821);
            this.a = this.GG(this.a, this.b, this.c, this.d, this.x[this.k + 1], this.S21, 0xF61E2562);
            this.d = this.GG(this.d, this.a, this.b, this.c, this.x[this.k + 6], this.S22, 0xC040B340);
            this.c = this.GG(this.c, this.d, this.a, this.b, this.x[this.k + 11], this.S23, 0x265E5A51);
            this.b = this.GG(this.b, this.c, this.d, this.a, this.x[this.k], this.S24, 0xE9B6C7AA);
            this.a = this.GG(this.a, this.b, this.c, this.d, this.x[this.k + 5], this.S21, 0xD62F105D);
            this.d = this.GG(this.d, this.a, this.b, this.c, this.x[this.k + 10], this.S22, 0x2441453);
            this.c = this.GG(this.c, this.d, this.a, this.b, this.x[this.k + 15], this.S23, 0xD8A1E681);
            this.b = this.GG(this.b, this.c, this.d, this.a, this.x[this.k + 4], this.S24, 0xE7D3FBC8);
            this.a = this.GG(this.a, this.b, this.c, this.d, this.x[this.k + 9], this.S21, 0x21E1CDE6);
            this.d = this.GG(this.d, this.a, this.b, this.c, this.x[this.k + 14], this.S22, 0xC33707D6);
            this.c = this.GG(this.c, this.d, this.a, this.b, this.x[this.k + 3], this.S23, 0xF4D50D87);
            this.b = this.GG(this.b, this.c, this.d, this.a, this.x[this.k + 8], this.S24, 0x455A14ED);
            this.a = this.GG(this.a, this.b, this.c, this.d, this.x[this.k + 13], this.S21, 0xA9E3E905);
            this.d = this.GG(this.d, this.a, this.b, this.c, this.x[this.k + 2], this.S22, 0xFCEFA3F8);
            this.c = this.GG(this.c, this.d, this.a, this.b, this.x[this.k + 7], this.S23, 0x676F02D9);
            this.b = this.GG(this.b, this.c, this.d, this.a, this.x[this.k + 12], this.S24, 0x8D2A4C8A);
            this.a = this.HH(this.a, this.b, this.c, this.d, this.x[this.k + 5], this.S31, 0xFFFA3942);
            this.d = this.HH(this.d, this.a, this.b, this.c, this.x[this.k + 8], this.S32, 0x8771F681);
            this.c = this.HH(this.c, this.d, this.a, this.b, this.x[this.k + 11], this.S33, 0x6D9D6122);
            this.b = this.HH(this.b, this.c, this.d, this.a, this.x[this.k + 14], this.S34, 0xFDE5380C);
            this.a = this.HH(this.a, this.b, this.c, this.d, this.x[this.k + 1], this.S31, 0xA4BEEA44);
            this.d = this.HH(this.d, this.a, this.b, this.c, this.x[this.k + 4], this.S32, 0x4BDECFA9);
            this.c = this.HH(this.c, this.d, this.a, this.b, this.x[this.k + 7], this.S33, 0xF6BB4B60);
            this.b = this.HH(this.b, this.c, this.d, this.a, this.x[this.k + 10], this.S34, 0xBEBFBC70);
            this.a = this.HH(this.a, this.b, this.c, this.d, this.x[this.k + 13], this.S31, 0x289B7EC6);
            this.d = this.HH(this.d, this.a, this.b, this.c, this.x[this.k], this.S32, 0xEAA127FA);
            this.c = this.HH(this.c, this.d, this.a, this.b, this.x[this.k + 3], this.S33, 0xD4EF3085);
            this.b = this.HH(this.b, this.c, this.d, this.a, this.x[this.k + 6], this.S34, 0x4881D05);
            this.a = this.HH(this.a, this.b, this.c, this.d, this.x[this.k + 9], this.S31, 0xD9D4D039);
            this.d = this.HH(this.d, this.a, this.b, this.c, this.x[this.k + 12], this.S32, 0xE6DB99E5);
            this.c = this.HH(this.c, this.d, this.a, this.b, this.x[this.k + 15], this.S33, 0x1FA27CF8);
            this.b = this.HH(this.b, this.c, this.d, this.a, this.x[this.k + 2], this.S34, 0xC4AC5665);
            this.a = this.II(this.a, this.b, this.c, this.d, this.x[this.k], this.S41, 0xF4292244);
            this.d = this.II(this.d, this.a, this.b, this.c, this.x[this.k + 7], this.S42, 0x432AFF97);
            this.c = this.II(this.c, this.d, this.a, this.b, this.x[this.k + 14], this.S43, 0xAB9423A7);
            this.b = this.II(this.b, this.c, this.d, this.a, this.x[this.k + 5], this.S44, 0xFC93A039);
            this.a = this.II(this.a, this.b, this.c, this.d, this.x[this.k + 12], this.S41, 0x655B59C3);
            this.d = this.II(this.d, this.a, this.b, this.c, this.x[this.k + 3], this.S42, 0x8F0CCC92);
            this.c = this.II(this.c, this.d, this.a, this.b, this.x[this.k + 10], this.S43, 0xFFEFF47D);
            this.b = this.II(this.b, this.c, this.d, this.a, this.x[this.k + 1], this.S44, 0x85845DD1);
            this.a = this.II(this.a, this.b, this.c, this.d, this.x[this.k + 8], this.S41, 0x6FA87E4F);
            this.d = this.II(this.d, this.a, this.b, this.c, this.x[this.k + 15], this.S42, 0xFE2CE6E0);
            this.c = this.II(this.c, this.d, this.a, this.b, this.x[this.k + 6], this.S43, 0xA3014314);
            this.b = this.II(this.b, this.c, this.d, this.a, this.x[this.k + 13], this.S44, 0x4E0811A1);
            this.a = this.II(this.a, this.b, this.c, this.d, this.x[this.k + 4], this.S41, 0xF7537E82);
            this.d = this.II(this.d, this.a, this.b, this.c, this.x[this.k + 11], this.S42, 0xBD3AF235);
            this.c = this.II(this.c, this.d, this.a, this.b, this.x[this.k + 2], this.S43, 0x2AD7D2BB);
            this.b = this.II(this.b, this.c, this.d, this.a, this.x[this.k + 9], this.S44, 0xEB86D391);
            this.a = this.AddUnsigned(this.a, this.AA);
            this.b = this.AddUnsigned(this.b, this.BB);
            this.c = this.AddUnsigned(this.c, this.CC);
            this.d = this.AddUnsigned(this.d, this.DD);
        }
        temp = this.WordToHex(this.a) + this.WordToHex(this.b) + this.WordToHex(this.c) + this.WordToHex(this.d);
        return temp.toLowerCase();
    };
    Md5.x = Array();
    Md5.S11 = 7;
    Md5.S12 = 12;
    Md5.S13 = 17;
    Md5.S14 = 22;
    Md5.S21 = 5;
    Md5.S22 = 9;
    Md5.S23 = 14;
    Md5.S24 = 20;
    Md5.S31 = 4;
    Md5.S32 = 11;
    Md5.S33 = 16;
    Md5.S34 = 23;
    Md5.S41 = 6;
    Md5.S42 = 10;
    Md5.S43 = 15;
    Md5.S44 = 21;
    Md5.RotateLeft = function (lValue, iShiftBits) { return (lValue << iShiftBits) | (lValue >>> (32 - iShiftBits)); };
    Md5.F = function (x, y, z) { return (x & y) | ((~x) & z); };
    Md5.G = function (x, y, z) { return (x & z) | (y & (~z)); };
    Md5.H = function (x, y, z) { return (x ^ y ^ z); };
    Md5.I = function (x, y, z) { return (y ^ (x | (~z))); };
    return Md5;
}());

class GalleryImgCto {
    constructor(alt, src) {
        this.alt = alt;
        this.src = src;
    }
}
class GalleryImgCacheCto {
    constructor(file, galleryImgList, mtime) {
        this.file = file;
        this.galleryImgList = galleryImgList;
        this.mtime = mtime;
    }
}

class FileCto {
    constructor(path, ctime, mtime) {
        this.path = path;
        this.ctime = ctime;
        this.mtime = mtime;
    }
}

/* // const imgList: Array<GalleryImg> = parseMarkDown(plugin, activeView.sourceMode?.cmEditor, activeView.file.path);
export const parseMarkDown = (plugin: ImageToolkitPlugin, cm: CodeMirror.Editor, filePath: string) => {
    let line, lineText;
    for (let i = 0, lastLine = cm.lastLine(); i <= lastLine; i++) {
        if (!(line = cm.lineInfo(i))) continue;
        if (!(lineText = line.text)) continue;
        console.debug((i + 1) + ' line: ' + lineText);
    }
} */
const parseActiveViewData = (plugin, lines, file) => {
    if (!lines || 0 >= lines.length)
        return null;
    let lineText;
    let isCodeArea = false;
    let textArr;
    const imgList = new Array();
    for (let i = 0, len = lines.length; i < len; i++) {
        if (!(lineText = lines[i]))
            continue;
        // console.log((i + 1) + ' line: ' + lineText);
        if (lineText.startsWith('```')) {
            isCodeArea = !isCodeArea;
            continue;
        }
        if (isCodeArea)
            continue;
        if (textArr = getNonCodeAreaTexts(lineText)) {
            for (const text of textArr) {
                extractImage(text, imgList);
            }
        }
        else {
            extractImage(lineText, imgList);
        }
    }
    const filePath = file.path;
    for (let i = 0, len = imgList.length; i < len; i++) {
        const img = imgList[i];
        if (img.convert) {
            const imageFile = plugin.app.metadataCache.getFirstLinkpathDest(decodeURIComponent(img.src), filePath);
            img.src = imageFile ? plugin.app.vault.getResourcePath(imageFile) : '';
        }
        img.hash = md5Img(img.alt, img.src);
        img.match = null;
        img.name = null;
    }
    return new GalleryImgCacheCto(new FileCto(file.path, file.stat.ctime, file.stat.mtime), imgList, new Date().getTime());
};
const getNonCodeAreaTexts = (lineText) => {
    let textArr = [];
    const idx1 = lineText.indexOf('`');
    if (0 > idx1)
        return null;
    const idx2 = lineText.lastIndexOf('`');
    if (idx1 === idx2)
        return null;
    if (idx1 > 0)
        textArr.push(lineText.substring(0, idx1));
    if (lineText.length - 1 > idx2)
        textArr.push(lineText.substring(idx2 + 1));
    return textArr;
};
const IMAGE_LINK_REGEX1 = /\[\s*?(!\[(.*?)\]\((.*?)\))\s*?\]\(.*?\)/; // 1-link: [ ![alt1|alt2|...|altn|width](src) ](https://...)
// markdown: `![alt1|alt2|...|altn|width](src)` -> 1: alt (alt+width), 2: src
const RE_MARKDOWN_IMAGE = /!\[(.*?)\]\(\s*(.*?\.(jpe?g|png|svg|gif|bmp|webp))\s*\)/i; // 1: ![alt1|alt2|...|altn|width](src)
const IMAGE_LINK_REGEX2 = /\[\s*?(!\[\[(.*?[jpe?g|png|gif|svg|bmp].*?)\]\])\s*?\]\(.*?\)/i; // 2-link: [ ![[src|alt1|alt2|width]] ](https://...)
// RE_WIKILINK_IMAGE wikilink: `![[bird.png|alt1|alt2|2.1|50]]` -> 1: src+alt+width
const RE_WIKILINK_IMAGE = /!\[\[(.*?\.(jpe?g|png|svg|gif|bmp|webp).*?)\]\]/i; // 2: ![[src|alt1|alt2|width]]
const SRC_LINK_REGEX = /[a-z][a-z0-9+\-.]+:\/.*/i; // match link: http://, file://, app:// 
const SRC_IMG_REGREX = /.*?\.jpe?g|png|gif|svg|bmp/i; // match image ext: .jpg/.jpeg/.png/.gif/.svg/.bmp
const IMG_TAG_LINK_SRC_REGEX = /<a.*?(<img.*?src=[\'"](.*?)[\'"].*?\/?>).*?\/a>/i; // 3-a-img-src: <a> <img ... src=''/> </a>
const IMG_TAG_SRC_REGEX = /<img.*?src=[\'"](.*?)[\'"].*?\/?>/i; // 3-img-src: <img ... src='' />
const IMG_TAG_ALT_REGEX = /<img.*?alt=[\'"](.*?)[\'"].*?\/?>/i; // 3-img-alt: <img ... alt='' />
const FULL_PATH_REGEX = /^[a-z]\:.*?[jpe?g|png|gif|svg|bmp]/i;
const BLOCKQUOTE_PREFIX = `#^`;
const IMG_MATCH_MIN_LEN = 7;
const extractImage = (text, imgList) => {
    text = text.replace('\\|', '|');
    let img;
    if (!(img = matchImage1(text))) {
        if (!(img = matchImage2(text))) {
            if (!(img = matchImageTag(text))) {
                return;
            }
        }
    }
    imgList.push(img);
    if (img.match) {
        const idx = img.match.index + img.match[0].length;
        if (idx > text.length - IMG_MATCH_MIN_LEN)
            return;
        extractImage(text.substring(idx), imgList);
    }
};
/**
 * ![alt1|alt2|...|altn|width](src)
 * @param text
 * @returns
 */
const matchImage1 = (text) => {
    var _a;
    let match = text.match(IMAGE_LINK_REGEX1); // 1-link: [ ![alt1|alt2|...|altn|width](src) ](https://...)
    let link = false;
    let alt, src;
    if (match) {
        link = true;
        alt = match[2];
        src = match[3];
    }
    else {
        match = text.match(RE_MARKDOWN_IMAGE); // 1: ![alt1|alt2|...|altn|width](src)
        if (match) {
            if (alt = match[1]) {
                if (0 <= alt.indexOf('[') && 0 <= alt.indexOf(']'))
                    return;
            }
            src = match[2];
            if (src && src.startsWith(BLOCKQUOTE_PREFIX))
                return;
        }
    }
    if (!match)
        return null;
    const img = new GalleryImgCto();
    img.link = link;
    img.match = match;
    img.alt = alt;
    img.src = src;
    let width;
    if (img.src) {
        if (SRC_LINK_REGEX.test(img.src)) { // 1.2: match link: http://, file://, app://local/
            if (img.src.startsWith('file://')) {
                img.src = img.src.replace(/^file:\/+/, 'app://local/');
            }
        }
        else if (SRC_IMG_REGREX.test(img.src)) { // 1.3: match image ext: .jpg/.jpeg/.png/.gif/.svg/.bmp
            const srcArr = img.src.split('/');
            if (srcArr && 0 < srcArr.length) {
                img.name = srcArr[srcArr.length - 1];
            }
            img.convert = true;
        }
    }
    const altArr = (_a = img.alt) === null || _a === void 0 ? void 0 : _a.split('\|'); // match[1] = alt1|alt2|...|altn|width
    if (altArr && 1 < altArr.length) {
        if (/\d+/.test(width = altArr[altArr.length - 1])) {
            img.alt = img.alt.substring(0, img.alt.length - width.length - 1);
        }
    }
    return img;
};
/**
 * ![[src|alt1|alt2|width]]
 * @param text
 * @returns
 */
const matchImage2 = (text) => {
    let match = text.match(IMAGE_LINK_REGEX2); // 2-link: [ ![[src|alt1|alt2|width]] ](https://...)
    let link = false;
    let content;
    if (match) {
        link = true;
        content = match[2];
    }
    else {
        match = text.match(RE_WIKILINK_IMAGE); // 2: ![[src|alt1|alt2|width]]
        content = match ? match[1] : null;
        if (content && content.startsWith(BLOCKQUOTE_PREFIX))
            return;
    }
    if (!match)
        return null;
    const img = new GalleryImgCto();
    img.link = link;
    img.match = match;
    const contentArr = content === null || content === void 0 ? void 0 : content.split('|');
    if (contentArr && 0 < contentArr.length && (img.src = contentArr[0].trim())) {
        const srcArr = img.src.split('/');
        if (srcArr && 0 < srcArr.length) {
            img.name = srcArr[srcArr.length - 1];
        }
        if (1 == contentArr.length) {
            img.alt = img.src;
        }
        else {
            img.alt = '';
            for (let i = 1; i < contentArr.length; i++) {
                if (i == contentArr.length - 1 && /\d+/.test(contentArr[i]))
                    break;
                if (img.alt)
                    img.alt += '|';
                img.alt += contentArr[i];
            }
        }
        img.convert = true;
    }
    return img;
};
const matchImageTag = (text) => {
    let match = text.match(IMG_TAG_LINK_SRC_REGEX); // 3-a-img-src: <a> <img ... src=''/> </a>
    let link = false;
    if (match) {
        link = true;
    }
    else {
        match = text.match(IMG_TAG_SRC_REGEX); // 3-img-src: <img ... src='' />
    }
    if (!match)
        return null;
    const img = new GalleryImgCto();
    img.link = link;
    img.match = match;
    img.src = img.link ? match[2] : match[1];
    if (img.src) {
        if (img.src.startsWith('file://')) {
            img.src = img.src.replace(/^file:\/+/, 'app://local/');
        }
        else if (FULL_PATH_REGEX.test(img.src)) {
            img.src = 'app://local/' + img.src;
        }
    }
    const matchAlt = text.match(IMG_TAG_ALT_REGEX);
    img.alt = matchAlt ? matchAlt[1] : '';
    return img;
};
const md5Img = (alt, src) => {
    return Md5.init((alt ? alt : '') + '_' + src);
};

class GalleryNavbarView {
    constructor(mainContainerView, plugin) {
        // whether to display gallery navbar
        this.state = false;
        this.galleryNavbarEl = null;
        this.galleryListEl = null;
        this.galleryIsMousingDown = false;
        this.galleryMouseDownClientX = 0;
        this.galleryTranslateX = 0;
        this.CACHE_LIMIT = 10;
        this.CLICK_TIME = 150;
        this.renderGalleryImg = (imgFooterEl) => __awaiter(this, void 0, void 0, function* () {
            var _a;
            if (this.state)
                return;
            // get all of images on the current editor
            const activeView = this.plugin.app.workspace.getActiveViewOfType(obsidian.MarkdownView);
            if (!activeView
                || 'markdown' !== activeView.getViewType()
                // modal-container: community plugin, flashcards (Space Repetition)
                || 0 < this.mainContainerView.getDoc().getElementsByClassName('modal-container').length) {
                if (this.galleryNavbarEl)
                    this.galleryNavbarEl.hidden = true;
                if (this.galleryListEl)
                    this.galleryListEl.innerHTML = '';
                return;
            }
            // <div class="gallery-navbar"> <ul class="gallery-list"> <li> <img src='' alt=''> </li> <li...> <ul> </div>
            this.initGalleryNavbar(imgFooterEl);
            const activeFile = activeView.file;
            let galleryImg = this.getGalleryImgCache(activeFile);
            // let hitCache: boolean = true;
            if (!galleryImg) {
                // hitCache = false;
                galleryImg = parseActiveViewData(this.plugin, (_a = activeView.data) === null || _a === void 0 ? void 0 : _a.split('\n'), activeFile);
                this.setGalleryImgCache(galleryImg);
            }
            // console.log('oit-gallery-navbar: ' + (hitCache ? 'hit cache' : 'miss cache') + '!', galleryImg);
            const imgList = galleryImg.galleryImgList;
            const imgContextHash = this.getTargetImgContextHash(this.mainContainerView.getLastClickedImgEl(), activeView.containerEl, this.plugin.imgSelector);
            let liEl, imgEl, liElActive;
            let imgListEl = new Array();
            let targetImageIdx = -1, targetRealIdx = 0;
            let isAddGalleryActive = false;
            let prevHash, nextHash;
            const viewImageWithLink = this.plugin.settings.viewImageWithLink;
            for (let i = 0, len = imgList.length; i < len; i++) {
                const img = imgList[i];
                if (!viewImageWithLink && img.link)
                    continue;
                // <li> <img class='gallery-img' src='' alt=''> </li>
                this.galleryListEl.append(liEl = createEl('li'));
                liEl.append(imgEl = createEl('img'));
                imgEl.addClass('gallery-img', 'oit-img');
                imgEl.setAttr('alt', img.alt);
                imgEl.setAttr('src', img.src);
                imgListEl.push(imgEl);
                this.mainContainerView.setImgViewDefaultBackground(imgEl);
                // find the target image (which image is just clicked)
                if (!imgContextHash || isAddGalleryActive)
                    continue;
                if (imgContextHash[1] == img.hash) {
                    if (0 > targetImageIdx) {
                        targetImageIdx = i;
                        liElActive = liEl;
                        targetRealIdx = imgListEl.length;
                    }
                    if (0 == i) {
                        prevHash = null;
                        nextHash = 1 < len ? imgList[i + 1].hash : null;
                    }
                    else if (len - 1 == i) {
                        prevHash = imgList[i - 1].hash;
                        nextHash = null;
                    }
                    else {
                        prevHash = imgList[i - 1].hash;
                        nextHash = imgList[i + 1].hash;
                    }
                    if (imgContextHash[0] == prevHash && imgContextHash[2] == nextHash) {
                        isAddGalleryActive = true;
                        liElActive = liEl;
                    }
                }
            }
            const realTotalNum = imgListEl.length;
            this.mainContainerView.renderImgTitle(null, '[' + targetRealIdx + '/' + realTotalNum + ']');
            imgListEl.forEach((value, index) => {
                value.dataset.index = '[' + (index + 1) + '/' + realTotalNum + ']';
            });
            if (0 <= targetImageIdx) {
                if (liElActive) {
                    liElActive.addClass('gallery-active');
                    if (this.settings.galleryImgBorderActive) {
                        liElActive.addClass('img-border-active');
                        liElActive.style.setProperty('border-color', this.settings.galleryImgBorderActiveColor);
                    }
                }
                this.galleryTranslateX = (this.mainContainerView.getDoc().documentElement.clientWidth || this.mainContainerView.getDoc().body.clientWidth) / 2.5 - targetImageIdx * 52;
                this.galleryListEl.style.setProperty('transform', 'translateX(' + this.galleryTranslateX + 'px)');
            }
        });
        this.initDefaultData = () => {
            this.galleryMouseDownClientX = 0;
            this.galleryTranslateX = 0;
            if (this.galleryListEl) {
                this.galleryListEl.style.setProperty('transform', 'translateX(0px)');
                // remove all childs (li) of gallery-list
                this.galleryListEl.innerHTML = '';
            }
        };
        this.initGalleryNavbar = (imgFooterEl) => {
            // <div class="gallery-navbar">
            if (!this.galleryNavbarEl) {
                // imgInfo.imgFooterEl.append(galleryNavbarEl = createDiv());
                imgFooterEl.append(this.galleryNavbarEl = createDiv());
                this.galleryNavbarEl.addClass('gallery-navbar');
                this.galleryNavbarEl.onmouseover = () => {
                    this.galleryNavbarEl.style.setProperty('background-color', this.settings.galleryNavbarHoverColor);
                };
                this.galleryNavbarEl.onmouseout = () => {
                    this.galleryNavbarEl.style.setProperty('background-color', this.settings.galleryNavbarDefaultColor);
                };
                // add events
                this.galleryNavbarEl.addEventListener('mousedown', this.mouseDownGallery);
                this.galleryNavbarEl.addEventListener('mousemove', this.mouseMoveGallery);
                this.galleryNavbarEl.addEventListener('mouseup', this.mouseUpGallery);
                this.galleryNavbarEl.addEventListener('mouseleave', this.mouseLeaveGallery);
            }
            this.galleryNavbarEl.style.setProperty('background-color', this.settings.galleryNavbarDefaultColor);
            if (!this.galleryListEl) {
                this.galleryNavbarEl.append(this.galleryListEl = createEl('ul')); // <ul class="gallery-list">
                this.galleryListEl.addClass('gallery-list');
            }
            this.initDefaultData();
            this.galleryNavbarEl.hidden = false; // display 'gallery-navbar'
            this.state = true;
        };
        this.closeGalleryNavbar = () => {
            if (!this.state)
                return;
            this.galleryNavbarEl.hidden = true; // hide 'gallery-navbar'
            this.state = false;
            this.initDefaultData();
        };
        this.remove = () => {
            var _a, _b;
            this.state = false;
            (_a = this.galleryNavbarEl) === null || _a === void 0 ? void 0 : _a.remove();
            (_b = this.galleryListEl) === null || _b === void 0 ? void 0 : _b.remove();
            this.galleryNavbarEl = null;
            this.galleryListEl = null;
            this.galleryIsMousingDown = false;
            this.galleryMouseDownClientX = 0;
            this.galleryTranslateX = 0;
            this.mouseDownTime = null;
            GalleryNavbarView.GALLERY_IMG_CACHE = new Map();
            this.initDefaultData();
        };
        this.getTargetImgContextHash = (targetImgEl, containerEl, imageSelector) => {
            let imgEl;
            let targetImgHash = null;
            let targetIdx = -1;
            const imgs = containerEl.querySelectorAll(imageSelector);
            // console.log('IMAGE_SELECTOR>>', imageSelector, imgs);
            const len = imgs.length;
            for (let i = 0; i < len; i++) {
                if ((imgEl = imgs[i])) {
                    if ('1' == imgEl.getAttribute('data-oit-target')) {
                        targetIdx = i;
                        targetImgHash = md5Img(imgEl.alt, imgEl.src);
                        break;
                    }
                }
            }
            if (0 > targetIdx)
                targetImgHash = md5Img(targetImgEl.alt, targetImgEl.src);
            let prevHash, nextHash;
            if (0 == targetIdx) {
                prevHash = null;
                nextHash = 1 < len ? md5Img(imgs[1].alt, imgs[1].src) : null;
            }
            else if (len - 1 == targetIdx) {
                prevHash = md5Img(imgs[targetIdx - 1].alt, imgs[targetIdx - 1].src);
                nextHash = null;
            }
            else {
                prevHash = md5Img(imgs[targetIdx - 1].alt, imgs[targetIdx - 1].src);
                nextHash = md5Img(imgs[targetIdx + 1].alt, imgs[targetIdx + 1].src);
            }
            return [prevHash, targetImgHash, nextHash];
        };
        this.activateImage = (liEl, imgEL) => {
            if (!liEl || 'LI' !== liEl.tagName)
                return;
            if (!imgEL) {
                const imgELList = liEl.getElementsByTagName('img');
                if (imgELList && 0 < imgELList.length) {
                    imgEL = imgELList[0];
                }
            }
            if (imgEL) {
                const activeImg = this.mainContainerView.getActiveImg();
                this.mainContainerView.initDefaultData(activeImg, imgEL.style);
                this.mainContainerView.refreshImg(activeImg, imgEL.src, imgEL.alt || '', imgEL.dataset.index);
            }
            liEl.addClass('gallery-active');
            if (this.settings.galleryImgBorderActive) {
                liEl.addClass('img-border-active');
                liEl.style.setProperty('border-color', this.settings.galleryImgBorderActiveColor);
            }
        };
        this.deactivateImage = (liEl) => {
            if (!liEl)
                return;
            liEl.removeClass('gallery-active');
            if (liEl.hasClass('img-border-active')) {
                liEl.removeClass('img-border-active');
                liEl.style.removeProperty('border-color');
            }
        };
        this.clickGalleryImg = (event) => {
            const targetEl = event.target;
            if (!targetEl || 'IMG' !== targetEl.tagName)
                return;
            if (this.galleryListEl) {
                const liElList = this.galleryListEl.getElementsByClassName('gallery-active');
                for (let i = 0, len = liElList.length; i < len; i++) {
                    this.deactivateImage(liElList[i]);
                }
            }
            this.activateImage(targetEl.parentElement, targetEl);
        };
        /**
         * switch the image on the gallery navbar
         * @param next true: switch to the next image; false: switch to the previous image
         */
        this.switchImage = (next) => {
            if (!this.state || !this.galleryListEl)
                return;
            const liElList = this.galleryListEl.getElementsByTagName('li');
            if (!liElList || 0 >= liElList.length)
                return;
            let liEl;
            let toSwitchIdx = -1;
            for (let i = 0, len = liElList.length; i < len; i++) {
                if (!(liEl = liElList[i]))
                    continue;
                if (liEl.hasClass('gallery-active')) {
                    toSwitchIdx = next ? (len <= (i + 1) ? 0 : i + 1) : (0 == i ? len - 1 : i - 1);
                    this.deactivateImage(liEl);
                    break;
                }
            }
            if (0 >= toSwitchIdx) {
                toSwitchIdx = 0;
            }
            this.activateImage(liElList[toSwitchIdx]);
        };
        this.mouseDownGallery = (event) => {
            // console.log('mouse Down Gallery...');
            event.preventDefault();
            event.stopPropagation();
            this.mouseDownTime = new Date().getTime();
            this.galleryIsMousingDown = true;
            this.galleryMouseDownClientX = event.clientX;
        };
        this.mouseMoveGallery = (event) => {
            // console.log('mouse Move Gallery...');
            event.preventDefault();
            event.stopPropagation();
            if (!this.galleryIsMousingDown)
                return;
            let moveDistance = event.clientX - this.galleryMouseDownClientX;
            if (4 > Math.abs(moveDistance))
                return;
            this.galleryMouseDownClientX = event.clientX;
            this.galleryTranslateX += moveDistance;
            const windowWidth = this.mainContainerView.getDoc().documentElement.clientWidth || this.mainContainerView.getDoc().body.clientWidth;
            const imgLiWidth = (this.galleryListEl.childElementCount - 1) * 52;
            // console.log('move...', 'windowWidth=' + windowWidth, 'galleryTranslateX=' + galleryTranslateX, 'li count=' + imgInfo.galleryList.childElementCount);
            if (this.galleryTranslateX + 50 >= windowWidth)
                this.galleryTranslateX = windowWidth - 50;
            if (0 > this.galleryTranslateX + imgLiWidth)
                this.galleryTranslateX = -imgLiWidth;
            this.galleryListEl.style.setProperty('transform', 'translateX(' + this.galleryTranslateX + 'px)');
        };
        this.mouseUpGallery = (event) => {
            // console.log('mouse Up Gallery>>>', event.target);
            event.preventDefault();
            event.stopPropagation();
            this.galleryIsMousingDown = false;
            if (!this.mouseDownTime || this.CLICK_TIME > new Date().getTime() - this.mouseDownTime) {
                this.clickGalleryImg(event);
            }
            this.mouseDownTime = null;
        };
        this.mouseLeaveGallery = (event) => {
            // console.log('mouse Leave Gallery>>>', event.target);
            event.preventDefault();
            event.stopPropagation();
            this.galleryIsMousingDown = false;
            this.mouseDownTime = null;
        };
        this.getGalleryImgCache = (file) => {
            if (!file)
                return null;
            const md5File = this.md5File(file.path, file.stat.ctime);
            if (!md5File)
                return null;
            const galleryImgCache = GalleryNavbarView.GALLERY_IMG_CACHE.get(md5File);
            if (galleryImgCache && file.stat.mtime !== galleryImgCache.file.mtime) {
                GalleryNavbarView.GALLERY_IMG_CACHE.delete(md5File);
                return null;
            }
            return galleryImgCache;
        };
        this.setGalleryImgCache = (galleryImg) => {
            const md5File = this.md5File(galleryImg.file.path, galleryImg.file.ctime);
            if (!md5File)
                return;
            this.trimGalleryImgCache();
            GalleryNavbarView.GALLERY_IMG_CACHE.set(md5File, galleryImg);
        };
        this.trimGalleryImgCache = () => {
            if (GalleryNavbarView.GALLERY_IMG_CACHE.size < this.CACHE_LIMIT)
                return;
            let earliestMtime, earliestKey;
            GalleryNavbarView.GALLERY_IMG_CACHE.forEach((value, key) => {
                if (!earliestMtime) {
                    earliestMtime = value.mtime;
                    earliestKey = key;
                }
                else {
                    if (earliestMtime > value.mtime) {
                        earliestMtime = value.mtime;
                        earliestKey = key;
                    }
                }
            });
            if (earliestKey) {
                GalleryNavbarView.GALLERY_IMG_CACHE.delete(earliestKey);
            }
        };
        this.md5File = (path, ctime) => {
            if (!path || !ctime)
                return;
            return Md5.init(path + '_' + ctime);
        };
        this.mainContainerView = mainContainerView;
        this.plugin = plugin;
        this.settings = plugin.settings;
    }
}
GalleryNavbarView.GALLERY_IMG_CACHE = new Map();

class NormalContainerView extends ContainerView {
    constructor(plugin) {
        super(plugin);
        //region ================== Container View ========================
        this.initContainerDom = (parentContainerEl) => {
            let imgCto;
            if (!this.imgInfo.oitContainerEl) {
                // init `oit-normal` dom at first time
                // <div class="oit oit-normal"> ... <div>
                (this.imgInfo.oitContainerEl = createDiv()).addClass(OIT_CLASS.CONTAINER_ROOT, OIT_CLASS.CONTAINER_NORMAL);
                parentContainerEl.appendChild(this.imgInfo.oitContainerEl);
                // 1. <div class="oit-img-container">...</div>
                this.imgInfo.oitContainerEl.append(this.imgInfo.imgContainerEl = createDiv(OIT_CLASS.IMG_CONTAINER));
                // 1.1. <div class="oit-img-container"> `<img class="oit-img-view" src="" alt="">` </div>
                this.updateImgViewElAndList(this.imgInfo);
                // 2. <div class="oit-img-tip"></div>
                this.imgInfo.oitContainerEl.appendChild(this.imgInfo.imgTipEl = createDiv(OIT_CLASS.IMG_TTP));
                this.imgInfo.imgTipEl.hidden = true;
                // 3. <div class="oit-img-footer"> ... <div>
                this.imgInfo.oitContainerEl.appendChild(this.imgInfo.imgFooterEl = createDiv(OIT_CLASS.IMG_FOOTER));
                // 3.1. <div class="oit-img-title"></div>
                this.imgInfo.imgFooterEl.appendChild(this.imgInfo.imgTitleEl = createDiv(OIT_CLASS.IMG_TITLE));
                // <span class="oit-img-title-name"></span>
                this.imgInfo.imgTitleEl.appendChild(this.imgInfo.imgTitleNameEl = createSpan(OIT_CLASS.IMG_TITLE_NAME));
                // <span class="oit-img-title-index"></span>
                this.imgInfo.imgTitleEl.appendChild(this.imgInfo.imgTitleIndexEl = createSpan(OIT_CLASS.IMG_TITLE_INDEX));
                // 3.2. <ul class="oit-img-toolbar">
                const imgToolbarUlEL = createEl('ul');
                imgToolbarUlEL.addClass(OIT_CLASS.IMG_TOOLBAR);
                this.imgInfo.imgFooterEl.appendChild(imgToolbarUlEL);
                let toolbarLi;
                for (const toolbar of TOOLBAR_CONF) {
                    if (!toolbar.enableToolbarIcon)
                        continue;
                    imgToolbarUlEL.appendChild(toolbarLi = createEl('li'));
                    toolbarLi.addClass(toolbar.class);
                    toolbarLi.setAttribute('alt', toolbar.title);
                    // @ts-ignore
                    toolbarLi.setAttribute('title', t(toolbar.title));
                }
                // add event: for oit-img-toolbar ul
                imgToolbarUlEL.addEventListener('click', this.clickImgToolbar);
                // <div class="img-player"> <img class='img-fullscreen' src=''> </div>
                this.imgInfo.oitContainerEl.appendChild(this.imgInfo.imgPlayerEl = createDiv(OIT_CLASS.IMG_PLAYER)); // img-player for full screen mode
                this.imgInfo.imgPlayerEl.appendChild(this.imgInfo.imgPlayerImgViewEl = createEl('img'));
                this.imgInfo.imgPlayerImgViewEl.addClass(OIT_CLASS.IMG_FULLSCREEN);
            }
            imgCto = this.imgInfo.imgList[0];
            this.imgGlobalStatus.activeImg = imgCto;
            return imgCto;
        };
        this.openOitContainerView = (matchedImg) => {
            if (!this.imgInfo.oitContainerEl) {
                console.error('obsidian-image-toolkit: oit-*-container-view has not been initialized!');
                return;
            }
            matchedImg.popup = true;
            this.imgGlobalStatus.popup = true;
            // display 'oit-normal'
            this.imgInfo.oitContainerEl.style.setProperty('display', 'block');
        };
        this.closeContainerView = (event, activeImg) => {
            if (event) {
                const target = event.target;
                if (!target || !(target.hasClass(OIT_CLASS.CONTAINER_ROOT) || target.hasClass(OIT_CLASS.IMG_CONTAINER)))
                    return;
            }
            if (!activeImg && !(activeImg = this.imgGlobalStatus.activeImg))
                return;
            if (this.imgInfo.oitContainerEl) {
                this.imgInfo.oitContainerEl.style.setProperty('display', 'none'); // hide 'oit-normal'
                this.renderImgTitle('', '');
                this.renderImgView(activeImg.imgViewEl, '', '');
                // remove events
                this.imgGlobalStatus.popup = false;
                activeImg.popup = false;
                activeImg.mtime = 0;
                this.addOrRemoveEvents(activeImg, false);
            }
            if (this.plugin.settings.galleryNavbarToggle && this.galleryNavbarView) {
                this.galleryNavbarView.closeGalleryNavbar();
            }
        };
        //endregion
        //region ================== Gallery Navbar ========================
        this.renderGalleryNavbar = () => {
            // <div class="gallery-navbar"> <ul class="gallery-list"> <li> <img src='' alt=''> </li> <li...> <ul> </div>
            if (!this.plugin.settings.galleryNavbarToggle)
                return;
            if (!this.galleryNavbarView) {
                this.galleryNavbarView = new GalleryNavbarView(this, this.plugin);
            }
            this.galleryNavbarView.renderGalleryImg(this.imgInfo.imgFooterEl);
        };
        this.removeGalleryNavbar = () => {
            if (!this.galleryNavbarView)
                return;
            this.galleryNavbarView.remove();
            this.galleryNavbarView = null;
        };
        //endregion
        this.renderImgTitle = (name, index) => {
            var _a, _b;
            if (undefined !== name && null !== name)
                (_a = this.imgInfo.imgTitleNameEl) === null || _a === void 0 ? void 0 : _a.setText(name);
            if (undefined !== index && null !== index)
                (_b = this.imgInfo.imgTitleIndexEl) === null || _b === void 0 ? void 0 : _b.setText(' ' + index);
        };
        this.switchImageOnGalleryNavBar = (event, next) => {
            var _a;
            (_a = this.galleryNavbarView) === null || _a === void 0 ? void 0 : _a.switchImage(next);
        };
    }
    setActiveImgForMouseEvent(imgCto) {
    }
}

/**
 * Right click menu
 */
class MenuView {
    constructor(pinContainerView) {
        this.init = () => {
            if (this.menu)
                return;
            this.menu = new obsidian.Menu();
            for (const itemConf of TOOLBAR_CONF) {
                if (!itemConf.enableMenu)
                    continue;
                if (SEPARATOR_SYMBOL === itemConf.title) {
                    this.menu.addSeparator();
                    continue;
                }
                this.menu.addItem(item => {
                    if (itemConf.icon)
                        item.setIcon(itemConf.icon);
                    // @ts-ignore
                    item.setTitle(t(itemConf.title))
                        .onClick(() => {
                        this.pinContainerView.clickImgToolbar(null, itemConf.class, MenuView.activeImg);
                    });
                });
            }
        };
        this.show = (event, activeImg) => {
            MenuView.activeImg = activeImg;
            this.init();
            this.menu.showAtPosition({ x: event.clientX, y: event.clientY });
        };
        this.pinContainerView = pinContainerView;
    }
}

/**
 * PinContainerView: Pin an image on the top
 * @Support: move an image by mouse; close an image by Esc
 * @Nonsupport: move an image by keyboard; display gallery navbar
 */
class PinContainerView extends ContainerView {
    constructor(plugin /*, viewMode: ViewMode*/) {
        super(plugin /*, viewMode, plugin.settings.pinMaximum*/);
        //region ================== Container View ========================
        this.initContainerDom = (parentContainerEl) => {
            /*
            <div class="oit-pin-container-view">
              <div class="oit-img-container">
                <img class="oit-img-view" data-index='0' src="" alt="">
                <img class="oit-img-view" data-index='1' src="" alt="">
                ...
              </div>
            </div>
             */
            if (!this.imgInfo.oitContainerEl) { // init at first time
                // create: <div class="oit oit-pin">
                (this.imgInfo.oitContainerEl = createDiv()).addClass(OIT_CLASS.CONTAINER_ROOT, OIT_CLASS.CONTAINER_PIN);
                parentContainerEl.appendChild(this.imgInfo.oitContainerEl);
                // <div class="oit oit-pin"> <div class="oit-img-container"/> </div>
                this.imgInfo.oitContainerEl.append(this.imgInfo.imgContainerEl = createDiv(OIT_CLASS.IMG_CONTAINER));
                // <div class="oit-img-tip"></div>
                this.imgInfo.oitContainerEl.appendChild(this.imgInfo.imgTipEl = createDiv(OIT_CLASS.IMG_TTP)); // oit-img-tip
                this.imgInfo.imgTipEl.hidden = true; // hide 'oit-img-tip'
                // <div class="img-player"> <img class='img-fullscreen' src=''> </div>
                this.imgInfo.oitContainerEl.appendChild(this.imgInfo.imgPlayerEl = createDiv(OIT_CLASS.IMG_PLAYER)); // img-player for full screen mode
                this.imgInfo.imgPlayerEl.appendChild(this.imgInfo.imgPlayerImgViewEl = createEl('img'));
                this.imgInfo.imgPlayerImgViewEl.addClass(OIT_CLASS.IMG_FULLSCREEN);
            }
            // <div class="oit-img-container"> <img class="oit-img-view" src="" alt=""> </div>
            this.updateImgViewElAndList(this.imgInfo);
            return this.getMatchedImg();
        };
        this.openOitContainerView = (matchedImg) => {
            if (!this.imgInfo.oitContainerEl) {
                console.error('obsidian-image-toolkit: oit-*-container-view has not been initialized!');
                return;
            }
            matchedImg.popup = true;
            if (!this.imgGlobalStatus.popup) {
                this.imgGlobalStatus.popup = true;
                this.imgGlobalStatus.activeImgZIndex = 0;
                this.imgInfo.imgList.forEach(value => {
                    value.zIndex = 0;
                });
            }
            else {
                matchedImg.zIndex = (++this.imgGlobalStatus.activeImgZIndex);
            }
            matchedImg.imgViewEl.style.setProperty('z-index', matchedImg.zIndex + '');
            // display 'oit-pin-container-view'
            this.imgInfo.oitContainerEl.style.setProperty('display', 'block');
        };
        /**
         * hide container view
         * @param event not null: click event; null: keyboard event (Esc)
         * @param activeImg
         */
        this.closeContainerView = (event, activeImg) => {
            if (event && !activeImg) {
                // PinContainerView doesn't need click event to hide container for now
                return;
            }
            if (!this.imgInfo.oitContainerEl)
                return;
            if (!activeImg && !(activeImg = this.imgGlobalStatus.activeImg))
                return;
            // console.log('closeContainerView', event, activeImg)
            this.renderImgView(activeImg.imgViewEl, '', '');
            activeImg.popup = false;
            activeImg.mtime = 0;
            let globalPopupFlag = false;
            for (const imgCto of this.imgInfo.imgList) {
                if (imgCto.popup) {
                    globalPopupFlag = true;
                    break;
                }
            }
            if (!globalPopupFlag) {
                this.imgInfo.oitContainerEl.style.setProperty('display', 'none'); // hide 'oit-pin-container-view'
                this.imgGlobalStatus.activeImgZIndex = 0;
                this.imgInfo.imgList.forEach(value => {
                    value.zIndex = 0;
                });
            }
            this.imgGlobalStatus.popup = globalPopupFlag;
            this.addOrRemoveEvents(activeImg, false);
        };
        //endregion
        this.setActiveImgZIndex = (activeImg) => {
            var _a;
            let isUpdate = false;
            for (const imgCto of this.imgInfo.imgList) {
                if (activeImg.index !== imgCto.index && activeImg.zIndex <= imgCto.zIndex) {
                    isUpdate = true;
                    break;
                }
            }
            if (isUpdate) {
                activeImg.zIndex = (++this.imgGlobalStatus.activeImgZIndex);
                (_a = activeImg.imgViewEl) === null || _a === void 0 ? void 0 : _a.style.setProperty("z-index", activeImg.zIndex + '');
            }
        };
        this.setMenuView(new MenuView(this));
    }
    setActiveImgForMouseEvent(imgCto) {
        this.imgGlobalStatus.activeImg = imgCto;
    }
}

class ContainerFactory {
    constructor() {
        // popout window containers: hash -> ContainerView
        this.popoutContainers = new Map();
        this.setMainContainer = (container) => {
            this.mainContainer = container;
        };
        this.getMainContainer = () => {
            return this.mainContainer;
        };
        this.setPopoutContainer = (key, container) => {
            this.popoutContainers.set(key, container);
        };
        this.getPopoutContainer = (key) => {
            return this.popoutContainers.get(key);
        };
        this.getPopoutContainers = () => {
            return this.popoutContainers;
        };
        this.getContainer = (targetEl) => {
            const bodyEl = targetEl === null || targetEl === void 0 ? void 0 : targetEl.matchParent('body');
            if (!bodyEl)
                return null;
            const oitEventKey = bodyEl.getAttribute('data-oit-event');
            if (oitEventKey) {
                //popout window
                return this.getPopoutContainer(oitEventKey);
            }
            return this.mainContainer;
        };
        this.getAllContainers = () => {
            let allContainerViews = [this.mainContainer];
            for (let value of this.popoutContainers.values()) {
                allContainerViews.push(value);
            }
            return allContainerViews;
        };
        this.clearAll = () => {
            this.mainContainer = null;
            this.popoutContainers.clear();
        };
    }
}

class NoteImageLayoutManager {
    constructor(plugin) {
        this.plugin = plugin;
        this.app = plugin.app;
        this.observedEditors = new Map();
    }
    getConfig() {
        const s = this.plugin.settings || DEFAULT_SETTINGS;
        const defaultWidth = Math.max(80, Math.min(1200, Number(s.defaultImageWidth) || 325));
        const cols = Math.max(1, Math.min(6, Math.round(Number(s.imagesPerRow) || 2)));
        const gap = Math.max(0, Math.min(64, Number.isFinite(Number(s.imageGridGap)) ? Number(s.imageGridGap) : 12));
        return {
            enabled: s.noteImageLayoutEnabled !== false,
            defaultWidth,
            cols,
            gap,
            centered: s.centerNoteImages !== false,
            uniform: !!s.uniformGridWidth
        };
    }
    init() {
        this.applyBodyVars();
        this.plugin.registerMarkdownPostProcessor((el) => {
            this.processReadingElement(el);
        });
        this.plugin.registerEvent(this.app.workspace.on('layout-change', () => this.observeAllEditors()));
        this.plugin.registerEvent(this.app.workspace.on('active-leaf-change', () => this.observeAllEditors()));
        this.plugin.registerEvent(this.app.workspace.on('file-open', () => this.observeAllEditors()));
        this.plugin.registerEvent(this.app.workspace.on('editor-change', (_editor, view) => {
            const cmContent = view?.containerEl?.querySelector?.('.markdown-source-view.is-live-preview .cm-content');
            if (cmContent) this.scheduleEditorLayout(cmContent);
        }));
        this.app.workspace.onLayoutReady(() => {
            this.refreshAll();
        });
        this.observeAllEditors();
    }
    destroy() {
        for (const entry of this.observedEditors.values()) {
            if (entry.timerId) window.clearTimeout(entry.timerId);
            entry.mo.disconnect();
            entry.ro.disconnect();
        }
        this.observedEditors.clear();
        this.clearAllEditors();
        this.unwrapAllReadingGrids();
        this.removeBodyVars();
    }
    getAllBodies() {
        const bodies = new Set([document.body]);
        this.app.workspace.iterateAllLeaves((leaf) => {
            const body = leaf.view?.containerEl?.ownerDocument?.body;
            if (body) bodies.add(body);
        });
        return bodies;
    }
    applyBodyVars() {
        const cfg = this.getConfig();
        for (const body of this.getAllBodies()) {
            body.classList.toggle('oit-note-layout-enabled', cfg.enabled);
            body.classList.toggle('oit-note-layout-centered', cfg.enabled && cfg.centered);
            body.classList.toggle('oit-note-layout-uniform', cfg.enabled && cfg.uniform);
            body.setCssProps({
                '--oit-img-default-width': `${cfg.defaultWidth}px`,
                '--oit-img-grid-cols': String(cfg.cols),
                '--oit-img-grid-gap': `${cfg.gap}px`
            });
        }
    }
    removeBodyVars() {
        for (const body of this.getAllBodies()) {
            body.classList.remove('oit-note-layout-enabled', 'oit-note-layout-centered', 'oit-note-layout-uniform');
        }
    }
    refreshAll() {
        this.applyBodyVars();
        this.observeAllEditors();
        for (const cmContent of this.observedEditors.keys()) {
            this.scheduleEditorLayout(cmContent);
        }
        this.refreshAllReadingViews();
    }
    observeAllEditors() {
        for (const [cmContent, entry] of this.observedEditors.entries()) {
            if (!cmContent.isConnected) {
                if (entry.timerId) window.clearTimeout(entry.timerId);
                entry.mo.disconnect();
                entry.ro.disconnect();
                this.observedEditors.delete(cmContent);
            }
        }
        this.app.workspace.iterateAllLeaves((leaf) => {
            const containerEl = leaf.view?.containerEl;
            if (!containerEl) return;
            const cmContents = containerEl.querySelectorAll('.markdown-source-view.is-live-preview .cm-content');
            cmContents.forEach((cmContent) => {
                if (!this.observedEditors.has(cmContent)) {
                    this.attachEditorObservers(cmContent);
                }
                this.scheduleEditorLayout(cmContent);
            });
        });
    }
    attachEditorObservers(cmContent) {
        const entry = {
            mo: null,
            ro: null,
            timerId: null,
            isApplying: false
        };
        entry.mo = new MutationObserver((mutations) => {
            if (entry.isApplying) return;
            for (const m of mutations) {
                if (m.type === 'attributes' && m.target instanceof Element && m.target.classList.contains('cm-line') && m.attributeName === 'style') {
                    continue;
                }
                this.scheduleEditorLayout(cmContent);
                return;
            }
        });
        entry.mo.observe(cmContent, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['width', 'src', 'class']
        });
        entry.ro = new ResizeObserver(() => {
            this.scheduleEditorLayout(cmContent);
        });
        entry.ro.observe(cmContent);
        this.observedEditors.set(cmContent, entry);
    }
    scheduleEditorLayout(cmContent) {
        const entry = this.observedEditors.get(cmContent);
        if (!entry) {
            if (cmContent.isConnected) {
                this.attachEditorObservers(cmContent);
                this.scheduleEditorLayout(cmContent);
            }
            return;
        }
        if (entry.timerId) return;
        const win = cmContent.ownerDocument?.defaultView || window;
        entry.timerId = win.setTimeout(() => {
            entry.timerId = null;
            this.applyEditorLayout(cmContent, entry);
        }, 0);
    }
    clearAllEditors() {
        this.app.workspace.iterateAllLeaves((leaf) => {
            const cmContents = leaf.view?.containerEl?.querySelectorAll?.('.cm-content');
            cmContents?.forEach((cmContent) => this.clearEditorLayout(cmContent));
        });
    }
    clearEditorLayout(cmContent) {
        if (!cmContent) return;
        const lines = cmContent.children;
        for (let i = 0; i < lines.length; i++) {
            this.clearLineLayout(lines[i]);
        }
    }
    clearLineLayout(lineEl) {
        if (!lineEl || !lineEl.classList) return;
        if (lineEl.classList.contains('oit-img-line')) {
            lineEl.classList.remove('oit-img-line', 'oit-img-line-single', 'oit-img-line-cell', 'oit-img-line-multi', 'oit-img-in-run');
            lineEl.style.removeProperty('--oit-col-max-width');
            lineEl.style.removeProperty('--oit-cell-ml');
            lineEl.style.removeProperty('--oit-cell-mr');
            lineEl.style.removeProperty('--oit-cell-mb');
            lineEl.style.removeProperty('--oit-line-mb');
            lineEl.style.removeProperty('--oit-multi-max-w');
        }
    }
    extractLineImages(lineEl) {
        if (!lineEl || !lineEl.classList || !lineEl.classList.contains('cm-line')) return null;
        if (lineEl.matches('.HyperMD-codeblock, .HyperMD-quote, .HyperMD-table-row, .HyperMD-callout, .HyperMD-list-line, .HyperMD-header')) {
            return null;
        }
        if (lineEl.querySelector('.cm-formatting-link, .cm-formatting-image, .cm-hmd-internal-link, .cm-url')) {
            return null;
        }
        if (lineEl.querySelector('.task-image-thumbnail-container, .task-img-preview-card, [data-no-toolkit]')) {
            return null;
        }
        const items = [];
        for (let i = 0; i < lineEl.childNodes.length; i++) {
            const node = lineEl.childNodes[i];
            if (node.nodeType === 3) {
                if (node.textContent && node.textContent.trim().length > 0) return null;
                continue;
            }
            if (node.nodeType !== 1) continue;
            const el = node;
            if (el.classList.contains('cm-widgetBuffer') || el.classList.contains('cm-fold-indicator') || el.classList.contains('edit-block-button')) {
                continue;
            }
            if (el.classList.contains('internal-embed')) {
                if (!el.classList.contains('image-embed') || el.matches('.cm-embed-block:not(.image-embed)')) {
                    return null;
                }
                items.push(el);
                continue;
            }
            if (el.tagName === 'IMG') {
                if (el.classList.contains('emoji')) return null;
                items.push(el);
                continue;
            }
            if (el.tagName === 'A' && this.isPureImageAnchor(el)) {
                items.push(el);
                continue;
            }
            if (el.tagName === 'SPAN' && el.getAttribute('contenteditable') === 'false' && el.childNodes.length === 0) {
                continue;
            }
            return null;
        }
        return items.length > 0 ? items : null;
    }
    isPureImageAnchor(anchorEl) {
        let hasImg = false;
        for (let i = 0; i < anchorEl.childNodes.length; i++) {
            const n = anchorEl.childNodes[i];
            if (n.nodeType === 3) {
                if (n.textContent && n.textContent.trim().length > 0) return false;
                continue;
            }
            if (n.nodeType === 1 && n.tagName === 'IMG' && !n.classList.contains('emoji')) {
                hasImg = true;
                continue;
            }
            return false;
        }
        return hasImg;
    }
    measureItemWidth(item, cfg, maxAllowedW, cmContent) {
        const img = item.tagName === 'IMG' ? item : item.querySelector('img');
        const attrW = parseFloat(item.getAttribute('width') || img?.getAttribute('width') || '');
        if (cfg.uniform) {
            return Math.min(cfg.defaultWidth, maxAllowedW);
        }
        if (Number.isFinite(attrW) && attrW > 0) {
            return Math.min(attrW, maxAllowedW);
        }
        if (img) {
            if (img.complete && img.naturalWidth > 0) {
                return Math.min(img.naturalWidth, cfg.defaultWidth, maxAllowedW);
            }
            if (!img.dataset.oitLoadHooked) {
                img.dataset.oitLoadHooked = '1';
                img.addEventListener('load', () => {
                    if (cmContent && cmContent.isConnected) {
                        this.scheduleEditorLayout(cmContent);
                    }
                }, { once: true });
            }
        }
        return Math.min(cfg.defaultWidth, maxAllowedW);
    }
    setLineState(lineEl, desiredClasses, props) {
        const allLayoutClasses = ['oit-img-line', 'oit-img-line-single', 'oit-img-line-cell', 'oit-img-line-multi', 'oit-img-in-run'];
        for (const c of allLayoutClasses) {
            const want = desiredClasses.includes(c);
            const has = lineEl.classList.contains(c);
            if (want && !has) lineEl.classList.add(c);
            else if (!want && has) lineEl.classList.remove(c);
        }
        const allPropKeys = ['--oit-col-max-width', '--oit-cell-ml', '--oit-cell-mr', '--oit-cell-mb', '--oit-line-mb', '--oit-multi-max-w'];
        for (const k of allPropKeys) {
            const val = props[k];
            const cur = lineEl.style.getPropertyValue(k);
            if (val !== undefined) {
                if (cur !== val) lineEl.style.setProperty(k, val);
            } else if (cur) {
                lineEl.style.removeProperty(k);
            }
        }
    }
    applyEditorLayout(cmContent, entry) {
        if (!cmContent || !cmContent.isConnected) return;
        const cfg = this.getConfig();
        const isLivePreview = !!cmContent.closest('.markdown-source-view.is-live-preview');
        entry.isApplying = true;
        try {
            if (!cfg.enabled || !isLivePreview) {
                this.clearEditorLayout(cmContent);
                return;
            }
            const containerW = cmContent.clientWidth;
            if (containerW <= 0) return;

            const lineEls = Array.from(cmContent.children);
            const parsed = lineEls.map((el) => ({ el, items: this.extractLineImages(el) }));

            const colMaxW = Math.max(60, Math.floor((containerW - (cfg.cols - 1) * cfg.gap - 2) / cfg.cols));
            const multiColMaxW = Math.max(60, Math.floor((containerW - cfg.cols * cfg.gap - 2) / cfg.cols));

            let i = 0;
            while (i < parsed.length) {
                if (!parsed[i].items) {
                    this.clearLineLayout(parsed[i].el);
                    i++;
                    continue;
                }
                const runStart = i;
                let runTotalImages = 0;
                while (i < parsed.length && parsed[i].items) {
                    runTotalImages += parsed[i].items.length;
                    i++;
                }
                const run = parsed.slice(runStart, i);
                this.layoutEditorRun(run, runTotalImages, cfg, containerW, colMaxW, multiColMaxW, cmContent);
            }
        } finally {
            entry.mo.takeRecords();
            entry.isApplying = false;
        }
    }
    layoutEditorRun(run, runTotalImages, cfg, containerW, colMaxW, multiColMaxW, cmContent) {
        let idx = 0;
        while (idx < run.length) {
            if (run[idx].items.length >= 2) {
                const entry = run[idx];
                const hasMoreInRun = idx < run.length - 1;
                let multiMaxW = '100%';
                if (entry.items.length > cfg.cols) {
                    let maxSliceW = 0;
                    for (let s = 0; s < entry.items.length; s += cfg.cols) {
                        const slice = entry.items.slice(s, s + cfg.cols);
                        let sliceW = 0;
                        for (const item of slice) {
                            sliceW += this.measureItemWidth(item, cfg, multiColMaxW, cmContent) + cfg.gap;
                        }
                        if (sliceW > maxSliceW) maxSliceW = sliceW;
                    }
                    multiMaxW = `${Math.min(containerW, Math.ceil(maxSliceW) + 2)}px`;
                }
                this.setLineState(entry.el, ['oit-img-line', 'oit-img-line-multi', 'oit-img-in-run'], {
                    '--oit-col-max-width': `${multiColMaxW}px`,
                    '--oit-multi-max-w': multiMaxW,
                    '--oit-line-mb': hasMoreInRun ? `${Math.round(cfg.gap / 2)}px` : '0px'
                });
                idx++;
                continue;
            }
            const singleStart = idx;
            while (idx < run.length && run[idx].items.length === 1) {
                idx++;
            }
            const singles = run.slice(singleStart, idx);
            const hasMoreAfterSingles = idx < run.length;
            for (let s = 0; s < singles.length; s += cfg.cols) {
                const chunk = singles.slice(s, s + cfg.cols);
                const hasMoreRows = (s + cfg.cols < singles.length) || hasMoreAfterSingles;
                if (chunk.length === 1) {
                    const isMultiImageRun = runTotalImages >= 2;
                    const classes = isMultiImageRun
                        ? ['oit-img-line', 'oit-img-line-single', 'oit-img-in-run']
                        : ['oit-img-line', 'oit-img-line-single'];
                    this.setLineState(chunk[0].el, classes, {
                        '--oit-col-max-width': `${isMultiImageRun ? colMaxW : containerW}px`,
                        '--oit-line-mb': hasMoreRows ? `${cfg.gap}px` : '0px'
                    });
                } else {
                    const widths = chunk.map((c) => this.measureItemWidth(c.items[0], cfg, colMaxW, cmContent));
                    const rowContentW = Math.round(widths.reduce((a, b) => a + b, 0) + (chunk.length - 1) * cfg.gap);
                    for (let c = 0; c < chunk.length; c++) {
                        const isFirst = c === 0;
                        const isLast = c === chunk.length - 1;
                        const ml = isFirst && cfg.centered ? `max(0px, calc((100% - ${rowContentW}px) / 2))` : '0px';
                        let mr;
                        if (!isLast) {
                            mr = `${cfg.gap}px`;
                        } else if (cfg.centered) {
                            mr = `max(1px, calc((100% - ${rowContentW}px) / 2 - 2px))`;
                        } else {
                            mr = `max(1px, calc(100% - ${rowContentW}px - 2px))`;
                        }
                        this.setLineState(chunk[c].el, ['oit-img-line', 'oit-img-line-cell', 'oit-img-in-run'], {
                            '--oit-col-max-width': `${colMaxW}px`,
                            '--oit-cell-ml': ml,
                            '--oit-cell-mr': mr,
                            '--oit-cell-mb': hasMoreRows ? `${cfg.gap}px` : '0px'
                        });
                    }
                }
            }
        }
    }
    isReadingImageNode(node) {
        if (!node || node.nodeType !== 1) return false;
        const el = node;
        if (el.matches('.task-image-thumbnail-container, .task-img-preview-card, [data-no-toolkit]')) return false;
        if (el.classList.contains('internal-embed') && el.classList.contains('image-embed')) return true;
        if (el.tagName === 'IMG' && !el.classList.contains('emoji')) return true;
        if (el.tagName === 'A' && this.isPureImageAnchor(el)) return true;
        return false;
    }
    processReadingElement(rootEl) {
        const cfg = this.getConfig();
        if (!cfg.enabled || !rootEl) return;
        if (rootEl.closest?.('.oit, .modal-content, .task-image-thumbnail-container, .task-img-preview-card, [data-no-toolkit]')) return;
        const paragraphs = rootEl.tagName === 'P' ? [rootEl] : Array.from(rootEl.querySelectorAll('p'));
        for (const p of paragraphs) {
            if (p.closest('.callout, table, pre, blockquote, .oit-reading-grid, .task-image-thumbnail-container, .task-img-preview-card, [data-no-toolkit]')) {
                continue;
            }
            this.layoutReadingParagraph(p, cfg.cols);
        }
    }
    layoutReadingParagraph(p, cols) {
        const nodes = Array.from(p.childNodes);
        let i = 0;
        while (i < nodes.length) {
            if (!this.isReadingImageNode(nodes[i])) {
                i++;
                continue;
            }
            const items = [nodes[i]];
            const absorbed = [];
            let j = i + 1;
            while (j < nodes.length) {
                const n = nodes[j];
                if (this.isReadingImageNode(n)) {
                    items.push(n);
                    j++;
                } else if ((n.nodeType === 1 && n.tagName === 'BR') || (n.nodeType === 3 && (!n.textContent || n.textContent.trim().length === 0))) {
                    // Only absorb <br>/whitespace if followed by another image node in the same run
                    let look = j + 1;
                    let foundNext = false;
                    while (look < nodes.length) {
                        const ln = nodes[look];
                        if (this.isReadingImageNode(ln)) {
                            foundNext = true;
                            break;
                        }
                        if ((ln.nodeType === 1 && ln.tagName === 'BR') || (ln.nodeType === 3 && (!ln.textContent || ln.textContent.trim().length === 0))) {
                            look++;
                            continue;
                        }
                        break;
                    }
                    if (!foundNext) break;
                    absorbed.push(n);
                    j++;
                } else {
                    break;
                }
            }
            const grid = p.ownerDocument.createElement('span');
            grid.className = 'oit-reading-grid';
            grid.setAttribute('data-oit-standalone', items.length === 1 ? 'true' : 'false');
            p.insertBefore(grid, items[0]);
            for (const sep of absorbed) {
                if (sep.parentNode === p) p.removeChild(sep);
            }
            this.fillReadingGridRows(grid, items, cols);
            i = j;
        }
    }
    fillReadingGridRows(grid, items, cols) {
        while (grid.firstChild) grid.removeChild(grid.firstChild);
        grid.setAttribute('data-oit-standalone', items.length === 1 ? 'true' : 'false');
        for (let k = 0; k < items.length; k += cols) {
            const row = grid.ownerDocument.createElement('span');
            row.className = 'oit-reading-row';
            const slice = items.slice(k, k + cols);
            for (const item of slice) {
                row.appendChild(item);
            }
            grid.appendChild(row);
        }
    }
    refreshAllReadingViews() {
        const cfg = this.getConfig();
        this.app.workspace.iterateAllLeaves((leaf) => {
            const previewSections = leaf.view?.containerEl?.querySelectorAll?.('.markdown-preview-view .markdown-preview-section');
            if (!previewSections) return;
            previewSections.forEach((section) => {
                if (!cfg.enabled) {
                    this.unwrapReadingGridsIn(section);
                } else {
                    const existingGrids = section.querySelectorAll('.oit-reading-grid');
                    existingGrids.forEach((grid) => {
                        const items = Array.from(grid.querySelectorAll('.oit-reading-row > *'));
                        if (items.length > 0) {
                            this.fillReadingGridRows(grid, items, cfg.cols);
                        }
                    });
                    this.processReadingElement(section);
                }
            });
        });
    }
    unwrapAllReadingGrids() {
        this.app.workspace.iterateAllLeaves((leaf) => {
            const container = leaf.view?.containerEl;
            if (container) this.unwrapReadingGridsIn(container);
        });
    }
    unwrapReadingGridsIn(rootEl) {
        const grids = rootEl.querySelectorAll('.oit-reading-grid');
        grids.forEach((grid) => {
            const parent = grid.parentNode;
            if (!parent) return;
            const items = Array.from(grid.querySelectorAll('.oit-reading-row > *'));
            for (let i = 0; i < items.length; i++) {
                if (i > 0) {
                    parent.insertBefore(grid.ownerDocument.createElement('br'), grid);
                }
                parent.insertBefore(items[i], grid);
            }
            parent.removeChild(grid);
        });
    }
}

class ImageToolkitPlugin extends obsidian.Plugin {
    constructor() {
        super(...arguments);
        this.containerFactory = new ContainerFactory();
        this.imgSelector = ``;
        this.addIcons = () => __awaiter(this, void 0, void 0, function* () {
            for (const icon of ICONS) {
                obsidian.addIcon(icon.id, icon.svg);
            }
        });
        this.getViewMode = () => {
            return this.settings.viewMode;
        };
        this.setViewMode = (viewMode) => {
            return this.settings.viewMode = viewMode;
        };
        this.checkViewMode = (viewMode) => __awaiter(this, void 0, void 0, function* () {
            for (const key in ViewMode) {
                if (key == viewMode) {
                    return;
                }
            }
            this.setViewMode(DEFAULT_VIEW_MODE);
            console.log('[oit] Reset view mode: %s', DEFAULT_VIEW_MODE);
            yield this.saveSettings();
        });
        this.getAllContainerViews = () => {
            return this.containerFactory.getAllContainers();
        };
        this.initContainer = (viewMode, popoutWindowEventId) => __awaiter(this, void 0, void 0, function* () {
            const container = yield this.initContainerByViewMode(viewMode);
            if (!container) {
                console.error('[oit] Cannot init container');
                return;
            }
            if (popoutWindowEventId) {
                // popoutWindowEventId will be recorded into data-oit-event'of body tag
                this.containerFactory.setPopoutContainer(popoutWindowEventId, container);
            }
            else {
                this.containerFactory.setMainContainer(container);
            }
        });
        this.initContainerByViewMode = (viewMode, fromDefault) => __awaiter(this, void 0, void 0, function* () {
            switch (viewMode) {
                case ViewMode.Normal:
                    return new NormalContainerView(this);
                case ViewMode.Pin:
                    return new PinContainerView(this);
                default:
                    if (fromDefault) {
                        return null;
                    }
                    this.setViewMode(viewMode = DEFAULT_VIEW_MODE);
                    yield this.saveSettings();
                    console.log('[oit] Reset view mode to: %s', viewMode);
                    return this.initContainerByViewMode(viewMode, true);
            }
        });
        this.isImageElement = (imgEl) => {
            return imgEl && 'IMG' === imgEl.tagName;
        };
        this.isClickable = (targetEl, event) => {
            let container;
            if (this.isImageElement(targetEl)
                && (container = this.containerFactory.getContainer(targetEl))
                && container.checkHotkeySettings(event, this.settings.viewTriggerHotkey)) {
                return container;
            }
            return null;
        };
        this.switchViewMode = (viewMode) => __awaiter(this, void 0, void 0, function* () {
            this.settings.viewMode = viewMode;
            yield this.saveSettings();
            this.getAllContainerViews().forEach(container => {
                var _a;
                container.removeOitContainerView();
                this.initContainer(viewMode, (_a = container.getParentContainerEl()) === null || _a === void 0 ? void 0 : _a.getAttribute('data-oit-event'));
            });
        });
        /**
         * refresh events for main container
         */
        this.refreshViewTrigger = (doc) => {
            // .workspace-leaf-content[data-type='markdown'] img,.workspace-leaf-content[data-type='image'] img
            const viewImageInEditor = this.settings.viewImageInEditor;
            // .community-modal-details img
            const viewImageInCPB = this.settings.viewImageInCPB;
            // false: ... img:not(a img)
            const viewImageWithLink = this.settings.viewImageWithLink;
            // #sr-flashcard-view img
            const viewImageOther = this.settings.viewImageOther;
            if (!doc) {
                doc = document;
            }
            if (this.imgSelector) {
                doc.off('click', this.imgSelector, this.clickImage);
                doc.off('mouseover', this.imgSelector, this.mouseoverImg);
                doc.off('mouseout', this.imgSelector, this.mouseoutImg);
            }
            if (!viewImageOther && !viewImageInEditor && !viewImageInCPB && !viewImageWithLink) {
                return;
            }
            let selector = ``;
            if (viewImageInEditor) {
                selector += (viewImageWithLink ? VIEW_IMG_SELECTOR.EDITOR_AREAS : VIEW_IMG_SELECTOR.EDITOR_AREAS_NO_LINK);
            }
            if (viewImageInCPB) {
                selector += (1 < selector.length ? `,` : ``) + (viewImageWithLink ? VIEW_IMG_SELECTOR.CPB : VIEW_IMG_SELECTOR.CPB_NO_LINK);
            }
            if (viewImageOther) {
                selector += (1 < selector.length ? `,` : ``) + (viewImageWithLink ? VIEW_IMG_SELECTOR.OTHER : VIEW_IMG_SELECTOR.OTHER_NO_LINK);
            }
            if (selector) {
                this.imgSelector = selector;
                // Direct image clicking is disabled so it passes through to Obsidian native
                // doc.on('click', this.imgSelector, this.clickImage);
                doc.on('mouseover', this.imgSelector, this.mouseoverImg);
                doc.on('mouseout', this.imgSelector, this.mouseoutImg);
            }
        };

        this.floatingZoomBtn = null;
        this.zoomBtnHideTimeout = null;
        this.currentZoomTargetImg = null;

        this.initFloatingZoomBtn = (doc) => {
            if (!doc) doc = document;
            let btn = doc.querySelector('.oit-floating-zoom-btn');
            if (!btn) {
                btn = doc.createElement('div');
                btn.className = 'oit-floating-zoom-btn';
                btn.setAttribute('aria-label', 'Zoom in');
                btn.setAttribute('data-tooltip-position', 'bottom');
                btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon lucide-zoom-in"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>`;
                doc.body.appendChild(btn);

                btn.addEventListener('mouseenter', () => {
                    if (this.zoomBtnHideTimeout) {
                        window.clearTimeout(this.zoomBtnHideTimeout);
                        this.zoomBtnHideTimeout = null;
                    }
                });

                btn.addEventListener('mouseleave', () => {
                    this.hideFloatingZoomBtn();
                });

                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    btn.setCssStyles({ display: 'none' });
                    if (this.currentZoomTargetImg && this.currentZoomTargetImg.isConnected) {
                        const container = this.containerFactory.getContainer(this.currentZoomTargetImg);
                        if (container) {
                            container.renderContainer(this.currentZoomTargetImg);
                        }
                    }
                });
            }
            this.floatingZoomBtn = btn;
        };

        this.showFloatingZoomBtn = (targetEl) => {
            if (!targetEl || !targetEl.isConnected) return;
            const doc = targetEl.ownerDocument || document;
            if (!this.floatingZoomBtn || this.floatingZoomBtn.ownerDocument !== doc) {
                this.initFloatingZoomBtn(doc);
            }
            const btn = this.floatingZoomBtn;
            if (!btn) return;

            if (this.zoomBtnHideTimeout) {
                window.clearTimeout(this.zoomBtnHideTimeout);
                this.zoomBtnHideTimeout = null;
            }
            this.currentZoomTargetImg = targetEl;

            const rect = targetEl.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;

            const embed = targetEl.closest('.internal-embed, .cm-embed-block');
            const editBtn = embed ? embed.querySelector('.edit-block-button') : null;

            let top, left;
            if (editBtn && editBtn.offsetParent !== null) {
                const editRect = editBtn.getBoundingClientRect();
                top = editRect.top;
                left = editRect.left - 34;
            } else {
                top = rect.top + 8;
                left = rect.right - 36;
            }

            if (left < 4) left = 4;
            if (top < 4) top = 4;

            btn.setCssStyles({ top: `${top}px`, left: `${left}px`, display: 'flex' });
        };

        this.hideFloatingZoomBtn = () => {
            if (this.zoomBtnHideTimeout) {
                window.clearTimeout(this.zoomBtnHideTimeout);
            }
            this.zoomBtnHideTimeout = window.setTimeout(() => {
                if (this.floatingZoomBtn) {
                    this.floatingZoomBtn.setCssStyles({ display: 'none' });
                }
            }, 150);
        };

        this.clickImage = (event) => {
            // Disabled direct click on images; clicking images passes through to Obsidian native.
        };
        this.hoveredImg = null;
        this.mouseoverImg = (event) => {
            const targetEl = event.target;
            if (this.isImageElement(targetEl)) {
                this.hoveredImg = targetEl;
            }
            if (!this.isClickable(targetEl, event)) {
                return;
            }
            this.showFloatingZoomBtn(targetEl);
        };
        this.mouseoutImg = (event) => {
            const targetEl = event.target;
            const related = event.relatedTarget;
            if (related && (related.closest?.('.oit-floating-zoom-btn') || (targetEl && targetEl.contains?.(related)))) {
                return;
            }
            if (this.hoveredImg === targetEl) {
                this.hoveredImg = null;
            }
            this.hideFloatingZoomBtn();
        };

        this.getViewForElement = (el) => {
            if (!el) return null;
            const leafEl = el.closest ? el.closest('.workspace-leaf') : null;
            let foundView = null;
            this.app.workspace.iterateAllLeaves((leaf) => {
                if (leafEl && (leaf.containerEl === leafEl || leaf.view?.containerEl === leafEl)) {
                    foundView = leaf.view;
                } else if (leaf.view?.containerEl?.contains?.(el)) {
                    foundView = leaf.view;
                }
            });
            return foundView;
        };

        this.resolveTargetImg = (doc) => {
            if (this.hoveredImg && this.hoveredImg.isConnected) {
                if (this.hoveredImg.closest?.('.task-image-thumbnail-container, .task-img-preview-card, [data-no-toolkit]')) {
                    this.hoveredImg = null;
                } else {
                    return this.hoveredImg;
                }
            }
            const d = doc || document;
            const x = this.lastMouseX;
            const y = this.lastMouseY;
            if (typeof x === 'number' && typeof y === 'number') {
                // 1. Direct bounding box hit-test on all visible images in document (most robust)
                const candidateImgs = d.querySelectorAll('.workspace-leaf.mod-active img, .workspace-leaf-content img, .oit-img-view img');
                for (let i = 0; i < candidateImgs.length; i++) {
                    const img = candidateImgs[i];
                    if (!img.isConnected || img.closest?.('.task-image-thumbnail-container, .task-img-preview-card, [data-no-toolkit]')) continue;
                    const rect = img.getBoundingClientRect();
                    if (rect.width > 0 && rect.height > 0 && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
                        this.hoveredImg = img;
                        return img;
                    }
                }
                // 2. elementFromPoint lookup
                const el = d.elementFromPoint(x, y);
                if (el) {
                    if (el.tagName === 'IMG') {
                        if (el.closest?.('.task-image-thumbnail-container, .task-img-preview-card, [data-no-toolkit]')) return null;
                        this.hoveredImg = el;
                        return el;
                    }
                    if (el.closest?.('.oit-floating-zoom-btn') && this.currentZoomTargetImg?.isConnected) {
                        return this.currentZoomTargetImg;
                    }
                    const internalEmbed = el.closest?.('.internal-embed');
                    if (internalEmbed) {
                        const img = internalEmbed.querySelector('img');
                        if (img) {
                            this.hoveredImg = img;
                            return img;
                        }
                    }
                    const block = el.closest?.('.cm-embed-block');
                    if (block) {
                        const imgs = Array.from(block.querySelectorAll('img'));
                        if (imgs.length === 1) {
                            this.hoveredImg = imgs[0];
                            return imgs[0];
                        }
                        if (imgs.length > 1) {
                            let best = null, bestDist = Infinity;
                            for (const candidate of imgs) {
                                const r = candidate.getBoundingClientRect();
                                const dy = y < r.top ? r.top - y : (y > r.bottom ? y - r.bottom : 0);
                                const dx = x < r.left ? r.left - x : (x > r.right ? x - r.right : 0);
                                const dist = dy * 10 + dx;
                                if (dist < bestDist) { bestDist = dist; best = candidate; }
                            }
                            if (best) {
                                this.hoveredImg = best;
                                return best;
                            }
                        }
                    }
                }
                if (this.currentZoomTargetImg && this.currentZoomTargetImg.isConnected) {
                    const r = this.currentZoomTargetImg.getBoundingClientRect();
                    if (x >= r.left - 5 && x <= r.right + 5 && y >= r.top - 5 && y <= r.bottom + 5) {
                        return this.currentZoomTargetImg;
                    }
                }
            }
            return null;
        };

        this.removeImageFromEditor = (targetImg, targetView, linkpath) => {
            const view = targetView || this.getViewForElement(targetImg) || this.app.workspace.getActiveViewOfType(obsidian.MarkdownView);
            if (!view) return false;

            const internalEmbed = targetImg?.closest ? targetImg.closest('.internal-embed') : null;
            const embed = internalEmbed || (targetImg?.closest ? targetImg.closest('.cm-embed-block') : null);
            let embedSrc = internalEmbed ? (internalEmbed.getAttribute('src') || '') : '';
            if (!embedSrc && targetImg) {
                const raw = targetImg.getAttribute('src') || targetImg.src || '';
                embedSrc = decodeURIComponent(raw.split('/').pop().split('?')[0]);
            }
            if (!embedSrc && linkpath) embedSrc = linkpath;
            const filename = embedSrc ? embedSrc.split('/').pop().trim() : '';

            // Build list of target candidate strings for robust matching (encoded/decoded)
            const rawTarget = embedSrc || filename || '';
            const decodedTarget = rawTarget ? decodeURIComponent(rawTarget) : '';
            const encodedTarget = rawTarget ? encodeURI(rawTarget) : '';
            const targetCandidates = Array.from(new Set([
                rawTarget,
                decodedTarget,
                encodedTarget,
                filename,
                decodeURIComponent(filename || ''),
                encodeURI(filename || '')
            ])).filter(s => s && s.length > 0);

            const escTargets = targetCandidates.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
            const targetEmbedRegexStr = escTargets
                ? `!\\[\\[[^\\]\\r\\n]*(?:${escTargets})[^\\]\\r\\n]*\\]\\]|!\\[[^\\]\\r\\n]*\\]\\([^)\\r\\n]*(?:${escTargets})[^)\\r\\n]*\\)`
                : `!\\[\\[[^\\]\\r\\n]+\\]\\]|!\\[[^\\]\\r\\n]*\\]\\([^)\\r\\n]+\\)`;
            const singleIsolatedRegex = new RegExp(`^\\s*(?:${targetEmbedRegexStr})\\s*$`);

            if (view.editor) {
                const editor = view.editor;
                // Locate the exact single line matching targetImg/embedSrc (never delete an entire multi-line .cm-embed-block selection)
                let targetLine = -1;
                let targetPos = null;
                const cm = editor.cm || editor.editor?.cm;
                if (cm && typeof cm.posAtDOM === 'function' && targetImg) {
                    try {
                        const pos = cm.posAtDOM(internalEmbed || targetImg);
                        if (typeof pos === 'number' && pos >= 0) {
                            targetPos = editor.offsetToPos(pos);
                            targetLine = targetPos.line;
                        }
                    } catch (e) {}
                }

                const matches = (txt) => {
                    if (!txt) return false;
                    return targetCandidates.length > 0 ? targetCandidates.some(c => txt.includes(c)) : ((embedSrc && txt.includes(embedSrc)) || (filename && txt.includes(filename)));
                };

                const candidateLines = [];
                if (targetLine >= 0 && targetLine < editor.lineCount()) {
                    candidateLines.push(targetLine);
                    if (targetLine - 1 >= 0) candidateLines.push(targetLine - 1);
                    if (targetLine + 1 < editor.lineCount()) candidateLines.push(targetLine + 1);
                    if (targetLine + 2 < editor.lineCount()) candidateLines.push(targetLine + 2);
                }
                const curLine = editor.getCursor ? editor.getCursor().line : -1;
                if (curLine >= 0 && curLine < editor.lineCount() && !candidateLines.includes(curLine)) {
                    candidateLines.push(curLine);
                }

                let foundLine = candidateLines.find(l => matches(editor.getLine(l)));

                if (foundLine === undefined && (embedSrc || filename)) {
                    for (let i = 0; i < editor.lineCount(); i++) {
                        if (matches(editor.getLine(i))) { foundLine = i; break; }
                    }
                }

                if (foundLine !== undefined) {
                    const lineText = editor.getLine(foundLine);
                    const prevCursor = editor.getCursor ? editor.getCursor() : null;

                    if (singleIsolatedRegex.test(lineText)) {
                        // The line contains ONLY this single target image embed and nothing else: remove whole line
                        let from, to;
                        if (foundLine < editor.lineCount() - 1) {
                            from = { line: foundLine, ch: 0 };
                            to = { line: foundLine + 1, ch: 0 };
                        } else if (foundLine > 0) {
                            from = { line: foundLine - 1, ch: editor.getLine(foundLine - 1).length };
                            to = { line: foundLine, ch: lineText.length };
                        } else {
                            from = { line: foundLine, ch: 0 };
                            to = { line: foundLine, ch: lineText.length };
                        }
                        editor.replaceRange('', from, to);
                        if (editor.somethingSelected()) {
                            editor.setCursor(from);
                        } else if (prevCursor) {
                            if (prevCursor.line > foundLine) {
                                editor.setCursor({ line: Math.max(0, prevCursor.line - 1), ch: prevCursor.ch });
                            } else {
                                editor.setCursor(prevCursor);
                            }
                        }
                    } else {
                        // Line contains multiple images or additional text: remove ONLY the specific matching embed
                        const targetRegex = new RegExp(targetEmbedRegexStr, 'g');
                        const tokenMatches = [];
                        let match;
                        while ((match = targetRegex.exec(lineText)) !== null) {
                            tokenMatches.push({
                                text: match[0],
                                index: match.index,
                                length: match[0].length
                            });
                        }

                        // Fallback if strict escTargets didn't match: find any embed containing filename/embedSrc
                        if (tokenMatches.length === 0) {
                            const anyRegex = /!\[\[[^\]\r\n]+\]\]|!\[[^\\]\r\n]*\]\([^)\r\n]+\)/g;
                            let m;
                            while ((m = anyRegex.exec(lineText)) !== null) {
                                if ((embedSrc && m[0].includes(embedSrc)) || (filename && m[0].includes(filename))) {
                                    tokenMatches.push({ text: m[0], index: m.index, length: m[0].length });
                                }
                            }
                        }

                        if (tokenMatches.length > 0) {
                            let chosen = tokenMatches[0];
                            if (tokenMatches.length > 1) {
                                let targetCh = -1;
                                if (targetLine === foundLine && targetPos && typeof targetPos.ch === 'number') {
                                    targetCh = targetPos.ch;
                                } else if (prevCursor && prevCursor.line === foundLine) {
                                    targetCh = prevCursor.ch;
                                }
                                if (targetCh >= 0) {
                                    let bestDist = Infinity;
                                    for (const tm of tokenMatches) {
                                        const mid = tm.index + tm.length / 2;
                                        const dist = Math.abs(mid - targetCh);
                                        if (dist < bestDist) {
                                            bestDist = dist;
                                            chosen = tm;
                                        }
                                    }
                                }
                            }

                            const from = { line: foundLine, ch: chosen.index };
                            const to = { line: foundLine, ch: chosen.index + chosen.length };
                            editor.replaceRange('', from, to);

                            if (editor.somethingSelected()) {
                                editor.setCursor(from);
                            } else if (prevCursor) {
                                if (prevCursor.line === foundLine) {
                                    if (prevCursor.ch > chosen.index) {
                                        editor.setCursor({
                                            line: foundLine,
                                            ch: Math.max(chosen.index, prevCursor.ch - chosen.length)
                                        });
                                    } else {
                                        editor.setCursor(prevCursor);
                                    }
                                } else {
                                    editor.setCursor(prevCursor);
                                }
                            }
                        }
                    }
                    if (this.hoveredImg === targetImg) this.hoveredImg = null;
                    this.hideFloatingZoomBtn();
                    return true;
                }

                // Fallback only if no specific embedSrc/filename matched and a single-line image embed is selected
                if (editor.somethingSelected() && ImgUtil.parseImageEmbed(editor.getSelection())) {
                    editor.replaceSelection('');
                    if (this.hoveredImg === targetImg) this.hoveredImg = null;
                    this.hideFloatingZoomBtn();
                    return true;
                }
            } else if (view.file && (embedSrc || filename)) {
                const matches = (txt) => {
                    if (!txt) return false;
                    return targetCandidates.length > 0 ? targetCandidates.some(c => txt.includes(c)) : ((embedSrc && txt.includes(embedSrc)) || (filename && txt.includes(filename)));
                };
                this.app.vault.process(view.file, data => {
                    let removed = false;
                    const lines = data.split('\n');
                    const newLines = [];
                    for (const l of lines) {
                        if (!removed && matches(l) && (l.includes('![[') || l.includes('!['))) {
                            if (singleIsolatedRegex.test(l)) {
                                removed = true;
                                continue;
                            }
                            const m = l.match(new RegExp(targetEmbedRegexStr));
                            if (m) {
                                removed = true;
                                newLines.push(l.slice(0, m.index) + l.slice(m.index + m[0].length));
                                continue;
                            }
                        }
                        newLines.push(l);
                    }
                    return newLines.join('\n');
                });
                if (this.hoveredImg === targetImg) this.hoveredImg = null;
                this.hideFloatingZoomBtn();
                return true;
            }
            return false;
        };

        this.handleImageCut = (event, win) => {
            const doc = win?.document || document;
            let targetImg = this.resolveTargetImg(doc);
            const targetView = this.getViewForElement(targetImg) || this.app.workspace.getActiveViewOfType(obsidian.MarkdownView);
            const editor = targetView?.editor;

            let linkpath = null;

            if (targetImg && targetImg.isConnected) {
                const domSel = win?.getSelection ? win.getSelection() : window.getSelection();
                const selStr = domSel ? domSel.toString().trim() : '';
                const isRealProseSelection = domSel && !domSel.isCollapsed && selStr.length > 0 && !ImgUtil.isOnlyImageEmbeds(selStr);
                if (isRealProseSelection) return; // User selected actual prose text; let native cut handle it
                const ie = targetImg.closest?.('.internal-embed');
                linkpath = ie?.getAttribute('src') || null;
            } else if (editor) {
                const sel = editor.somethingSelected() ? editor.getSelection().trim() : '';
                if (sel && !ImgUtil.isOnlyImageEmbeds(sel)) return;
                const cursorLine = editor.getLine(editor.getCursor().line).trim();
                linkpath = ImgUtil.parseImageEmbed(cursorLine) || ImgUtil.parseFirstImageEmbed(sel);
                if (!linkpath) return; // Not targeting an image
            } else {
                return;
            }

            event.preventDefault();
            event.stopPropagation();

            if (linkpath && !targetImg && targetView?.contentEl) {
                const clean = linkpath.split('/').pop().trim();
                targetImg = targetView.contentEl.querySelector(`img[src*="${encodeURI(clean)}"], img[src*="${clean}"]`);
            }

            if (targetImg) {
                ImgUtil.copyImage(targetImg, undefined, undefined, t('CUT_IMAGE_SUCCESS'));
                this.removeImageFromEditor(targetImg, targetView, linkpath);
            } else if (linkpath && targetView) {
                const file = this.app.metadataCache.getFirstLinkpathDest(linkpath, targetView.file?.path || '');
                if (file) {
                    const tempImg = new Image();
                    tempImg.src = this.app.vault.getResourcePath(file);
                    ImgUtil.copyImage(tempImg, undefined, undefined, t('CUT_IMAGE_SUCCESS'));
                    this.removeImageFromEditor(null, targetView, linkpath);
                } else {
                    new obsidian.Notice(t('CUT_IMAGE_ERROR'));
                }
            }
        };

        this.handleImageDelete = (event, win) => {
            const doc = win?.document || document;
            if (doc.activeElement && (doc.activeElement.tagName === 'INPUT' || doc.activeElement.tagName === 'TEXTAREA')) {
                return;
            }
            let targetImg = this.resolveTargetImg(doc);
            const targetView = this.getViewForElement(targetImg) || this.app.workspace.getActiveViewOfType(obsidian.MarkdownView);
            const editor = targetView?.editor;

            let linkpath = null;

            if (targetImg && targetImg.isConnected) {
                const domSel = win?.getSelection ? win.getSelection() : window.getSelection();
                const selStr = domSel ? domSel.toString().trim() : '';
                const isRealProseSelection = domSel && !domSel.isCollapsed && selStr.length > 0 && !ImgUtil.isOnlyImageEmbeds(selStr);
                if (isRealProseSelection) return; // User selected actual prose text; let native Delete handle it
                const ie = targetImg.closest?.('.internal-embed');
                linkpath = ie?.getAttribute('src') || null;
            } else if (editor) {
                const sel = editor.somethingSelected() ? editor.getSelection().trim() : '';
                if (sel && !ImgUtil.isOnlyImageEmbeds(sel)) return;
                const cursorLine = editor.getLine(editor.getCursor().line).trim();
                linkpath = ImgUtil.parseImageEmbed(cursorLine) || ImgUtil.parseFirstImageEmbed(sel);
                if (!linkpath) return; // Not targeting an image
            } else {
                return;
            }

            event.preventDefault();
            event.stopPropagation();

            if (linkpath && !targetImg && targetView?.contentEl) {
                const clean = linkpath.split('/').pop().trim();
                targetImg = targetView.contentEl.querySelector(`img[src*="${encodeURI(clean)}"], img[src*="${clean}"]`);
            }

            const removed = this.removeImageFromEditor(targetImg, targetView, linkpath);
            if (removed) {
                new obsidian.Notice(t('DELETE_IMAGE_SUCCESS'));
            }
        };
    }
    onload() {
        this.addSettingTab(new ImageToolkitSettingTab(this.app, this));
        return __awaiter(this, void 0, void 0, function* () {
            console.log('loading %s plugin v%s ...', this.manifest.id, this.manifest.version);
            yield this.loadSettings();
            // this.registerCommands();
            yield this.initContainer(this.settings.viewMode);
            this.refreshViewTrigger();
            this.noteImageLayout = new NoteImageLayoutManager(this);
            this.noteImageLayout.init();

            this.bindHoverCopy = (doc, win) => {
                if (!doc) doc = document;
                if (!win) win = doc.defaultView || window;
                this.registerDomEvent(doc, 'mousemove', (event) => {
                    this.lastMouseX = event.clientX;
                    this.lastMouseY = event.clientY;
                }, { capture: true, passive: true });
                this.registerDomEvent(doc, 'mouseover', (event) => {
                    const target = event.target;
                    if (!target) return;
                    if (target.tagName === 'IMG') {
                        if (target.closest?.('.task-image-thumbnail-container, .task-img-preview-card, [data-no-toolkit]')) return;
                        this.hoveredImg = target;
                    } else if (target.closest?.('.oit-floating-zoom-btn') && this.currentZoomTargetImg?.isConnected) {
                        this.hoveredImg = this.currentZoomTargetImg;
                    } else {
                        const ie = target.closest?.('.internal-embed');
                        if (ie) {
                            const img = ie.querySelector('img');
                            if (img) this.hoveredImg = img;
                        }
                    }
                }, { capture: true });
                this.registerDomEvent(doc, 'mouseout', (event) => {
                    const target = event.target;
                    const related = event.relatedTarget;
                    if (related && (related.closest?.('.oit-floating-zoom-btn') || (this.hoveredImg && related.closest?.('.internal-embed')?.contains(this.hoveredImg)))) {
                        return;
                    }
                    if (this.hoveredImg === target) {
                        this.hoveredImg = null;
                    }
                }, { capture: true });
                this.registerDomEvent(win, 'keydown', (event) => {
                    if (event.repeat) return;
                    if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && (event.key === 'c' || event.key === 'C')) {
                        const domSel = win?.getSelection ? win.getSelection() : window.getSelection();
                        const selStr = domSel ? domSel.toString().trim() : '';
                        const isRealProseSelection = domSel && !domSel.isCollapsed && selStr.length > 0 && !ImgUtil.isOnlyImageEmbeds(selStr);
                        if (isRealProseSelection) {
                            return;
                        }
                        let targetImg = this.resolveTargetImg(doc);
                        if (!targetImg) {
                            const activeView = this.app.workspace.getActiveViewOfType(obsidian.MarkdownView);
                            const ed = activeView?.editor;
                            if (ed) {
                                const edSel = ed.somethingSelected() ? ed.getSelection().trim() : '';
                                if (!edSel || ImgUtil.isOnlyImageEmbeds(edSel)) {
                                    const link = ImgUtil.parseImageEmbed(ed.getLine(ed.getCursor().line).trim()) || ImgUtil.parseFirstImageEmbed(edSel);
                                    if (link && activeView?.contentEl) {
                                        const clean = link.split('/').pop().trim();
                                        targetImg = activeView.contentEl.querySelector(`img[src*="${encodeURI(clean)}"], img[src*="${clean}"]`);
                                    }
                                }
                            }
                        }
                        if (targetImg && targetImg.isConnected) {
                            event.preventDefault();
                            event.stopPropagation();
                            ImgUtil.copyImage(targetImg);
                        }
                    }
                    if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && (event.key === 'x' || event.key === 'X')) {
                        this.handleImageCut(event, win);
                    }
                    if (event.key === 'Delete' && !event.altKey && !event.ctrlKey && !event.metaKey) {
                        this.handleImageDelete(event, win);
                    }
                }, { capture: true });
            };
            this.bindHoverCopy(document, window);

            this.registerDomEvent(document, 'scroll', () => {
                if (this.floatingZoomBtn) {
                    this.floatingZoomBtn.setCssStyles({ display: 'none' });
                }
            }, { capture: true, passive: true });

            // addEventListener for opened new windows
            this.app.workspace.on('layout-change', () => {
                this.app.workspace.iterateAllLeaves((leaf) => {
                    var _a;
                    if (['markdown', 'image'].includes((_a = leaf.getViewState()) === null || _a === void 0 ? void 0 : _a.type)) {
                        const bodyEl = leaf.view.containerEl.matchParent('body');
                        if (bodyEl === null || bodyEl === void 0 ? void 0 : bodyEl.hasClass('is-popout-window')) {
                            if (!bodyEl.hasAttribute(ImageToolkitPlugin.POPOUT_WINDOW_EVENT)) {
                                console.log('popout leaf:', leaf, leaf.getDisplayText());
                                const eventId = crypto.randomUUID();
                                this.initContainer(this.settings.viewMode, eventId);
                                bodyEl.setAttr(ImageToolkitPlugin.POPOUT_WINDOW_EVENT, eventId);
                                this.refreshViewTrigger(bodyEl.ownerDocument);
                                this.bindHoverCopy(bodyEl.ownerDocument, bodyEl.ownerDocument.defaultView);
                                this.noteImageLayout?.applyBodyVars();
                                this.noteImageLayout?.observeAllEditors();
                            }
                        }
                    }
                });
            });
        });
    }
    onunload() {
        console.log('unloading ' + this.manifest.id + ' plugin...');
        this.noteImageLayout?.destroy();
        this.noteImageLayout = null;
        this.getAllContainerViews().forEach(container => {
            container.removeOitContainerView();
        });
        this.containerFactory.clearAll();
        if (this.floatingZoomBtn) {
            this.floatingZoomBtn.remove();
            this.floatingZoomBtn = null;
        }
        document.off('click', this.imgSelector, this.clickImage);
        document.off('mouseover', this.imgSelector, this.mouseoverImg);
        document.off('mouseout', this.imgSelector, this.mouseoutImg);
    }
    loadSettings() {
        return __awaiter(this, void 0, void 0, function* () {
            this.settings = Object.assign({}, DEFAULT_SETTINGS, yield this.loadData());
            yield this.checkViewMode(this.getViewMode());
            yield this.addIcons();
        });
    }
    saveSettings() {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.saveData(this.settings);
        });
    }
    registerCommands() {
        return __awaiter(this, void 0, void 0, function* () {
            /* this.addCommand({
                "id": "oit-move-up-image",
                "name": "move up the image",
                hotkeys: [{ modifiers: ["Ctrl"], key: "ArrowUp" }],
                checkCallback: (checking: boolean) => {
                    if (checking) return false;
                    this.containerView.moveImgViewByHotkey('UP');
                },
            }); */
        });
    }
}
ImageToolkitPlugin.IMG_ORIGIN_CURSOR = 'data-oit-origin-cursor';
// data-oit-event: 标识new window是否已addEventListener for click
ImageToolkitPlugin.POPOUT_WINDOW_EVENT = 'data-oit-event';

module.exports = ImageToolkitPlugin;


/* nosourcemap */