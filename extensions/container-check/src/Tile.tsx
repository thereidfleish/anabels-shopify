
import React, { useState } from 'react';
import {
    reactExtension,
    useApi,
    Tile,
    useCartSubscription
} from '@shopify/ui-extensions-react/point-of-sale';

const SmartGridTile = () => {
    const api = useApi();
    const cart = useCartSubscription();

    // const [showingModal, setShowingModal] = useState(false);
    //   const [missingContainers, setMissingContainers] = useState([]);

    // Define container mapping (product -> container)
    var containerMapping = {
        "Eggs": {
            "container": "Carton",
            "exempt": false 
        },
        "Bulk Rice": "Reusable Jar"
    };

    var exempt_products = []

    const products_needing_container = ["Eggs"]

    console.log(cart.properties)

    if (cart.lineItems.length < 1) {
        exempt_products = []  
    }

    // Check if products in cart need containers
    const containersNeeded = [];
    cart.lineItems.forEach((line) => {
        console.log(line);
        const productTitle = line.title;
        console.log(cart.properties)
        if (productTitle.includes(products_needing_container) && !cart.lineItems.some(item => item.title?.includes("Carton")) && !("BYO_or_No_or_SNAP_Egg_Carton" in cart.properties) ) {
            // console.log("YAY!")
            // if (showingModal === false) {
                api.action.presentModal()
                exempt_products.push(productTitle)
                // setShowingModal(true)
            // }
        }
    });

    // If containers are missing, show the prompt modal
    // if (containersNeeded.length > 0) {
    //     // setMissingContainers(containersNeeded);
    //     // setShowModal(true);
    //     // api.action.presentModal()
    //     console.log("YAY!")
    // }

    //   useEffect(() => {
    //     // Check if products in cart need containers
    //     const containersNeeded = [];
    //     cartLines.forEach((line) => {
    //       const productTitle = line.merchandise.title;
    //       if (containerMapping[productTitle]) {
    //         const containerNeeded = containerMapping[productTitle];
    //         const hasContainer = cartLines.some(item => item.merchandise.title === containerNeeded);

    //         if (!hasContainer) {
    //           containersNeeded.push(containerNeeded);
    //         }
    //       }
    //     });

    //     // If containers are missing, show the prompt modal
    //     if (containersNeeded.length > 0) {
    //       setMissingContainers(containersNeeded);
    //       setShowModal(true);
    //     }
    //   }, [cartLines]);

    //   const addContainer = async (containerTitle) => {
    //     // Add the container to the cart
    //     await applyCartLinesChange({
    //       type: 'addCartLine',
    //       quantity: 1,
    //       merchandise: {
    //         title: containerTitle,
    //         price: 1.50 // Adjust the price as needed
    //       }
    //     });
    //     toast.show(`Added ${containerTitle} to the cart.`);
    //     setShowModal(false);
    //   };

    //   const handleCloseModal = () => setShowModal(false);

    return (
        <Tile
            title="Anabel's Container Check"
            subtitle={`${cart.lineItems.length} line items in cart`}
            enabled
        />
    );
};

export default reactExtension(
    'pos.home.tile.render',
    () => <SmartGridTile />
);