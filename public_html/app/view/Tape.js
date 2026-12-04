/**
 * The machine's tape: one button per symbol of the input.
 */
Ext.define("TM.view.Tape", {
    extend: "Ext.container.Container",
    alias: "widget.tm_container",

    /** The input written on the tape, one cell per character. */
    tmValue: "",

    layout: {
        type: "hbox",
        align: "stretch"
    },

    initComponent: function() {
        this.items = this.tmValue.split("").map(function(symbol) {
            return {
                xtype: "button",
                text: symbol,
                style: { backgroundColor: "blue" },
                amISelected: false
            };
        });

        this.callParent(arguments);
    }
});
