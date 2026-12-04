/**
 * Main screen: the tape on top, the program table in the middle
 * and the control menu on the right.
 */
Ext.define("TM.view.Home", {
    extend: "Ext.panel.Panel",
    alias: "widget.home",
    requires: [
        "Ext.layout.container.Border",
        "TM.machines.Add",
        "TM.controller.StepController",
        "TM.view.Tape"
    ],

    plugins: "viewport",
    layout: "border",
    bodyBorder: false,
    defaults: {
        collapsible: true,
        split: true,
        bodyPadding: 10
    },

    viewModel: {
        data: {
            nextStepDisabled: true
        }
    },

    /** Index of the tape cell currently under the head. */
    headPosition: 0,

    initComponent: function() {
        this.tapeContainer = Ext.create("Ext.container.Container");

        this.firstValue = Ext.create("Ext.form.field.Text", {
            fieldLabel: "Liczba 1",
            maskRe: /[01]/
        });

        this.secondValue = Ext.create("Ext.form.field.Text", {
            fieldLabel: "Liczba 2",
            maskRe: /[01]/
        });

        this.programStore = Ext.create("Ext.data.Store", {
            fields: [
                { name: "step", type: "int" },
                { name: "position", type: "string" },
                { name: "instruction", type: "string" },
                { name: "goto", type: "string" }
            ]
        });

        this.programGrid = Ext.create("Ext.grid.Panel", {
            title: "Program maszyny Turinga",
            region: "center",
            collapsible: false,
            margin: "5 0 0 0",
            store: this.programStore,
            columns: [
                { text: "L.p.", dataIndex: "step", flex: 1 },
                { text: "Pozycja", dataIndex: "position", flex: 2 },
                { text: "Instrukcja", dataIndex: "instruction", flex: 5 },
                { text: "Idź do", dataIndex: "goto", flex: 1 }
            ]
        });

        this.items = [
            this.createTapePanel(),
            this.createMenuPanel(),
            this.programGrid
        ];

        this.callParent(arguments);
    },

    createTapePanel: function() {
        return {
            xtype: "panel",
            title: "Taśma",
            region: "north",
            height: 100,
            layout: {
                type: "hbox",
                pack: "center",
                align: "stretch"
            },
            items: [this.tapeContainer]
        };
    },

    createMenuPanel: function() {
        var vbox = { type: "vbox", align: "stretch" };

        return {
            xtype: "panel",
            title: "Menu",
            region: "east",
            floatable: false,
            margin: "5 0 0 0",
            width: 300,
            minWidth: 300,
            maxWidth: 300,
            items: [{
                xtype: "panel",
                layout: vbox,
                defaults: { xtype: "button" },
                items: [
                    { text: "Start", disabled: true },
                    { text: "Pauza", disabled: true },
                    {
                        text: "Następny krok",
                        bind: { disabled: "{nextStepDisabled}" },
                        handler: this.onNextStep,
                        scope: this
                    },
                    { text: "Resetuj", disabled: true }
                ]
            }, {
                xtype: "label",
                text: "Dane wejściowe"
            }, {
                xtype: "panel",
                layout: vbox,
                items: [this.firstValue, this.secondValue]
            }, {
                xtype: "label",
                text: "Wybierz program"
            }, {
                xtype: "panel",
                layout: vbox,
                defaults: { xtype: "button" },
                items: [
                    { text: "Dodawanie", handler: this.onLoadAddProgram, scope: this },
                    { text: "Odejmowanie", disabled: true },
                    { text: "Mnożenie", disabled: true },
                    { text: "Dzielenie", disabled: true }
                ]
            }]
        };
    },

    /** Loads the binary addition program and writes the input on the tape. */
    onLoadAddProgram: function() {
        var first = this.firstValue.getValue(),
            second = this.secondValue.getValue();

        if (!first || !second) {
            Ext.Msg.show({
                title: "Komunikat",
                message: "Proszę uzupełnić dane wejściowe.",
                icon: Ext.Msg.INFO,
                buttons: Ext.Msg.OK
            });
            return;
        }

        this.programStore.loadData(TM.machines.Add.getProgram());
        this.programGrid.setSelection(this.programStore.getAt(0));

        this.tapeContainer.removeAll();
        this.tapeContainer.add({
            xtype: "tm_container",
            tmValue: first + " " + second
        });

        this.headPosition = 0;
        TM.controller.StepController.highlight(this.tapeContainer.getChildItemsToDisable()[0], true);
        this.getViewModel().set("nextStepDisabled", false);
    },

    /** Moves the head one cell to the right. */
    onNextStep: function() {
        var moved = TM.controller.StepController.step(this.tapeContainer, this.headPosition + 1);

        if (moved) {
            this.headPosition++;
        } else {
            this.getViewModel().set("nextStepDisabled", true);
        }
    }
});
