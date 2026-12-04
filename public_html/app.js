Ext.application({
    name: "TM",
    requires: ["TM.view.Home"],

    launch: function() {
        Ext.widget("home");
    }
});
