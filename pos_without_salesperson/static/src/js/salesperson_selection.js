odoo.define('pos_without_salesperson.salesperson_selection', function (require) {
    'use strict';

    const { _t } = require('web.core');
    const PaymentScreen = require('point_of_sale.PaymentScreen');
    const ProductScreen = require('point_of_sale.ProductScreen');
    const Registries = require('point_of_sale.Registries');
    const SalespersonButton = require('pos_salesperson.SalespersonButton');

    ProductScreen.addControlButton({
        component: SalespersonButton,
        position: ['replace', SalespersonButton.name],
        condition() {
            return this.env.pos.config.salesperson_selection_enabled;
        },
    });

    const SalespersonSelectionPayment = Base => class extends Base {
        async _isOrderValid(...args) {
            const valid = await super._isOrderValid(...args);
            if (valid && this.env.pos.config.salesperson_selection_enabled
                    && !this.currentOrder.is_salesperson_set()) {
                this.showPopup('ErrorPopup', {
                    title: _t('Salesperson required'),
                    body: _t('Please select a salesperson before validating the order.'),
                });
                return false;
            }
            return valid;
        }
    };

    Registries.Component.extend(PaymentScreen, SalespersonSelectionPayment);
});
