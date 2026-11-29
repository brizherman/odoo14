from odoo import fields, models


class PosConfig(models.Model):
    _inherit = "pos.config"

    salesperson_selection_enabled = fields.Boolean(
        string="Require a salesperson",
        help="Show the salesperson button and require a salesperson at checkout.",
        default=False,
    )
