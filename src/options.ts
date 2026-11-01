import { Group, FlowchartBasicEdgeMappings } from '@visuallyjs/browser-ui';
import { INFRASTRUCTURE_SHAPES } from './infrastructure-shapes';
import { GRID_SIZE } from './constants';
export const diagramOptions = {
    shapes: [INFRASTRUCTURE_SHAPES],
    grid: {
        size: GRID_SIZE
    },
    cells: {
        rotatable: false,
        showLabels: false,
        groups: {
            elastic: true,
            padding: 20
        },
        shouldDeleteGroupMembers: () => true
    },
    edges: {
        allowUnattached: false,
        propertyMappings: FlowchartBasicEdgeMappings(),
        deleteButton: "hover",
        showLabels: true
    },
    lasso: true,
    zoomToFit: true,
    mediator: {
        canResize: (obj) => obj.objectType === "Group",
        canDrop: (obj, target) => {
            return target == null || !(obj.objectType === Group.objectType && target.objectType === Group.objectType);
        }
    }
};
