

import {ReactElement} from "react";
import { ArchWorkspaceGroup, ArchWorkspaceProps, ArchWorkspaceZone } from "rottnest-plugin/schema/ArchWorkspace";
import { CGGraphColumn, CGNodeColumn } from "./CallGraphColumn";


/**
 * Constructs a callgraph UI group that can be used
 * TODO: Finish this
 */	
export class RunChartGroup implements ArchWorkspaceGroup {
	
	makeGroup(data: ArchWorkspaceProps): Array<ReactElement> {

		const services = data.workspaceData.architecture.getServices()
			.getComponentService();
		const { RunChartContainer}  =services.getReactExports(); 
		
		const wspace = <RunChartContainer workspaceData={data.workspaceData} />;
			
		const group = [
			<CGGraphColumn
			key={"widget_graph_column"} 
				{...data} />,
			<ArchWorkspaceZone	
				key={"widget_wz_design_space"}
				wsComponent={wspace}
				workspaceData={{
					architecture: data.workspaceData.architecture,
					archcontext: data.workspaceData.archcontext,
					stash: data.workspaceData.stash
				}} 
				/>,
			<CGNodeColumn
				key={"widget_node_column"}
				{...data} />,
		];	
		return group;
	}

}
