const microgear = 'microgear'; // bus_ch(0-64), bus_addr(0x20-0x27), lcd_column, lcd_row

Blockly.JavaScript['microgear.connect'] = function(block) {
	return microgear + '.connect();\n';
};

Blockly.JavaScript['microgear.publish'] = function(block) {
	return microgear + '.publish(' + block.getFieldValue('STATUS') + ');\n';
}

Blockly.JavaScript['microgear.print'] = function(block) {
	var argument0 = Blockly.JavaScript.valueToCode(block, 'VALUE', Blockly.JavaScript.ORDER_ASSIGNMENT) || '0';

	var column = parseInt(block.getFieldValue('COLUMN')) - 1;
	var row = parseInt(block.getFieldValue('ROW')) - 1;
	return microgear + '.print(' + column + ', ' + row + ', ' + argument0 + ');\n';
};
