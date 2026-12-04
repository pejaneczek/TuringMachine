/**
 * Moves the machine's head one cell along the tape.
 */
Ext.define("TM.controller.StepController", {
    singleton: true,

    /**
     * @param {Ext.container.Container} tape The container holding the tape cells.
     * @param {Number} position Index of the cell the head moves to.
     * @return {Boolean} false when the head is already past the last cell.
     */
    step: function(tape, position) {
        var cells = tape.getChildItemsToDisable(),
            current = cells[position - 1],
            next = cells[position];

        if (!next) {
            return false;
        }

        this.highlight(current, false);
        this.highlight(next, true);
        return true;
    },

    /** Marks a tape cell as under the head (orange) or not (blue). */
    highlight: function(cell, selected) {
        cell.amISelected = selected;
        cell.setStyle({ background: selected ? "orange" : "blue" });
    }
});
