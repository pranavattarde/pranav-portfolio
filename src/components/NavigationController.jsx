import { useDevice } from './DeviceProvider';
import DraggableNavigation from './DraggableNavigation';
import MobileNavigation from './MobileNavigation';

/**
 * NavigationController - Renders appropriate navigation based on device
 * 
 * - Desktop: Draggable 3D navigation
 * - Tablet: Draggable 3D navigation (with better touch targets)
 * - Mobile: Standard top navbar with hamburger menu
 */
export default function NavigationController() {
    const { isMobile } = useDevice();

    // Mobile gets standard navbar
    if (isMobile) {
        return <MobileNavigation />;
    }

    // Desktop and tablet get draggable navigation
    return <DraggableNavigation />;
}
