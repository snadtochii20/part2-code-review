function calc(d) {
    var r = 0;
    for (var i = 0; i < d.length; i++) {
        if (d[i].type == 'income') { 
            r = r + d[i].amount; 
        } else { 
            r = r - d[i].amount; 
        }
    }
    return r;
}

function getSummary(data, m) {
    var result = {};
    for (var i = 0; i < data.length; i++) {
        var item = data[i];
        if (new Date(item.date).getMonth() == m) {
            if (!result[item.category]) {
                result[item.category] = 0;
            }
            result[item.category] += item.amount;
        }
    }
    return result;
}

module.exports = { calc, getSummary };