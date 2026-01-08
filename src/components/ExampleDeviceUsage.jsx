// Example: Using device detection in a component

import { useDevice } from '../components/DeviceProvider';

export default function ExampleComponent() {
    const { isTouchDevice, isMobile, isTablet, isDesktop } = useDevice();

    return (
        <div>
            {/* Conditional rendering based on device */}
            {isMobile && <p>Mobile view</p>}
            {isTablet && <p>Tablet view</p>}
            {isDesktop && <p>Desktop view</p>}

            {/* Touch-specific behavior */}
            {isTouchDevice ? (
                <button>Tap me</button>
            ) : (
                <button>Click me</button>
            )}
        </div>
    );
}
