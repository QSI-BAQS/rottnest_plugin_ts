import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from "react";
/**
 * Workspace Tab Bar, it will list the tabs
 * that it can present
 */
class WorkspaceTabBar extends React
    .Component {
    render() {
        const data = this.props;
        const context = data.context;
        const selTab = data.selectedTab;
        const styles = data.styles;
        const avaibilities = data.availableTabs;
        const tabs = data.tabTitles.map((t, idx) => {
            const isSelected = t.toLowerCase() === selTab;
            const ctxdata = context.getData();
            const available = avaibilities[idx];
            const ctxkey = data.container.getModulesMeta()
                .getMetaKey(idx) || 'default';
            const refservice = this.props.container
                .getServices()
                .getRefreshService();
            const updateSelected = () => {
                debugger;
                if (available) {
                    context.move(ctxkey, ctxdata);
                    refservice.triggerRefresh();
                }
            };
            return (_jsx("span", { onClick: updateSelected, className: `${styles.workTab}
					${isSelected ?
                    styles.selectedTab : ''}
					${available === false ?
                    styles
                        .workTabUnavailable : ''}`, children: t }, `tab_${t}`));
        });
        return (_jsx("div", { className: styles
                .workspaceTabBar, children: tabs }));
    }
}
/**
 * Workspace Zone that is used within the rottnest ui
 */
export class ArchWorkspaceZone extends React.Component {
    static ArchStyleDefault = {
        selectedTab: '',
        workTab: '',
        workTabUnavailable: '',
        workspaceTabBar: '',
        workspaceZone: '',
    };
    state = {
        ...ArchWorkspaceZone.ArchStyleDefault
    };
    static SetArchWorkspaceZoneDefault(styleObj) {
        ArchWorkspaceZone.ArchStyleDefault = styleObj;
    }
    /**
     * Sets the style of the ArchZoneStyleMap
     */
    setWorkspaceZoneStyle(styleObj) {
        //styles = styleObj;
        this.setState(styleObj);
    }
    render() {
        const data = this.props.workspaceData;
        const selKey = data.archcontext.getCurrent();
        const moduleMeta = data.architecture.getModulesMeta();
        const component = this.props.wsComponent;
        const styles = this.state;
        const availableTabs = moduleMeta.availability;
        return (_jsxs("div", { className: styles.workspaceZone, children: [_jsx(WorkspaceTabBar, { tabTitles: moduleMeta.modules, container: data.architecture, context: data.archcontext, selectedTab: selKey, availableTabs: availableTabs, styles: styles }), component] }));
    }
}
