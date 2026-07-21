import { InventoryService } from '../../services/InventoryService.js';
import { PaymentService } from '../../services/PaymentService.js';
import { ShippingService } from '../../services/ShippingService.js';

class CheckoutFacade {
    constructor() {
        this.inventoryService = new InventoryService();
        this.paymentService = new PaymentService();
        this.shippingService = new ShippingService();
    }

    placeOrder(orderDetails) {
        // TODO: Implement the Facade method.
        // This method should orchestrate the calls to the subsystem services
        // in the correct order to simplify the checkout process.
        // 1. Check if all products are in stock using `inventoryService.checkStock()`.
        const isStockAvailable = this.inventoryService.checkStock(orderDetails.productIds);
        if (!isStockAvailable){
            console.log("Checkout failed: Items out of stock.")
            return;
        }

        // 2. If they are, process the payment using `paymentService.processPayment()`.
        const isPaymentSuccessful = this.paymentService.processPayment(orderDetails.userId, orderDetails.amount);
        if (!isPaymentSuccessful){
            console.log("Checkout failed: Payment was rejected.");
            return;
        }

        // 3. If payment is successful, arrange shipping using `shippingService.arrangeShipping()`.
        this.shippingService.arrangeShipping(orderDetails.userId, orderDetails.shippingInfo);
        console.log("Checkout successful! Order is complete.")

        // 4. Log the result of each step. If a step fails, log it and stop.

    }
}

export { CheckoutFacade };
