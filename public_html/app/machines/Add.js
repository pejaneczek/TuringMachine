/**
 * Binary addition: adds two binary numbers written on the tape,
 * separated by a blank (e.g. "101 11").
 *
 * Each rule reads: in state `position`, if the head reads the first symbol
 * of `instruction`, write the second symbol, move the head (l/r/*)
 * and go to state `goto`. "_" is a blank, "*" matches any symbol.
 */
Ext.define("TM.machines.Add", {
    singleton: true,

    rules: [
        ["0", "_ _ r", "1"],
        ["0", "* * r", "0"],
        ["1", "_ _ l", "2"],
        ["1", "* * r", "1"],
        ["2", "0 _ l", "3x"],
        ["2", "1 _ l", "3y"],
        ["2", "_ _ l", "7"],
        ["3x", "_ _ l", "4x"],
        ["3x", "* * l", "3x"],
        ["3y", "_ _ l", "4y"],
        ["3y", "* * l", "3y"],
        ["4x", "0 x r", "0"],
        ["4x", "1 y r", "0"],
        ["4x", "_ x r", "0"],
        ["4x", "* * l", "4x"],
        ["4y", "0 1 *", "5"],
        ["4y", "1 0 l", "4y"],
        ["4y", "_ 1 *", "5"],
        ["4y", "* * l", "4y"],
        ["5", "x x l", "6"],
        ["5", "y y l", "6"],
        ["5", "_ _ l", "6"],
        ["5", "* * r", "5"],
        ["6", "0 x r", "0"],
        ["6", "1 y r", "0"],
        ["7", "x 0 l", "7"],
        ["7", "y 1 l", "7"],
        ["7", "_ _ r", "halt"],
        ["7", "* * l", "7"]
    ],

    getProgram: function() {
        return this.rules.map(function(rule, i) {
            return { step: i + 1, position: rule[0], instruction: rule[1], goto: rule[2] };
        });
    }
});
