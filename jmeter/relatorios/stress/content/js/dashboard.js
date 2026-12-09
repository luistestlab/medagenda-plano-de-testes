/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 92.73443425545372, "KoPercent": 7.265565744546273};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.8261782979061305, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.7217470483517833, 500, 1500, "02 Painel inicial"], "isController": false}, {"data": [0.8884198450208837, 500, 1500, "04 Médicos ativos"], "isController": false}, {"data": [0.8355773816517946, 500, 1500, "06 Agenda do dia (RNF03)"], "isController": false}, {"data": [0.8086591986331569, 500, 1500, "05 Horários livres (RNF03)"], "isController": false}, {"data": [0.39229166666666665, 500, 1500, "01 Login"], "isController": false}, {"data": [0.88422393600263, 500, 1500, "03 Notificações não lidas"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 730418, 53069, 7.265565744546273, 566.0252088530112, 0, 30009, 313.0, 1280.9000000000015, 1887.9500000000007, 20838.470000000085, 393.07613240699385, 662.5972946789182, 170.22193012277273], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["02 Painel inicial", 146613, 10556, 7.199907238785101, 775.5569765300387, 0, 30003, 138.0, 1591.0, 2032.9500000000007, 12209.980000000003, 78.99232829447195, 307.0924598589484, 33.16260591764945], "isController": false}, {"data": ["04 Médicos ativos", 145568, 10432, 7.166410200043965, 449.27885249505147, 0, 30003, 69.0, 414.0, 541.0, 11988.980000000003, 78.58935646758205, 115.54634380798656, 32.862138130607676], "isController": false}, {"data": ["06 Agenda do dia (RNF03)", 144679, 10269, 7.097781986328354, 517.371429163875, 0, 30003, 81.0, 667.0, 944.8000000000029, 11924.0, 78.27124734436936, 158.13728527143425, 34.05980172339406], "isController": false}, {"data": ["05 Horários livres (RNF03)", 145152, 10950, 7.543816137566138, 537.7553461199306, 0, 30009, 87.0, 742.0, 968.0, 11992.990000000002, 78.42950789201245, 51.40557961491724, 36.447945938586734], "isController": false}, {"data": ["01 Login", 2400, 332, 13.833333333333334, 3638.891666666663, 0, 16880, 502.5, 11735.400000000001, 13708.599999999999, 15334.159999999982, 1.512274946708061, 1.7976860755866526, 0.35261863107769126], "isController": false}, {"data": ["03 Notificações não lidas", 146006, 10530, 7.212032382230867, 497.8237675163991, 0, 30003, 69.0, 414.0, 553.0, 12254.950000000008, 78.71800594997407, 30.704137934595842, 33.92040324269813], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 1, 0.0018843392564397293, 1.3690790752692294E-4], "isController": false}, {"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 35518, 66.92796171022631, 4.862695059541249], "isController": false}, {"data": ["401/Unauthorized", 15948, 30.051442461700805, 2.183407309239367], "isController": false}, {"data": ["404/Not Found", 615, 1.1588686427104335, 0.08419836312905761], "isController": false}, {"data": ["Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 987, 1.859842846106013, 0.13512810472907294], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 730418, 53069, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 35518, "401/Unauthorized", 15948, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 987, "404/Not Found", 615, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 1], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["02 Painel inicial", 146613, 10556, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 7149, "401/Unauthorized", 3195, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 212, "", "", "", ""], "isController": false}, {"data": ["04 Médicos ativos", 145568, 10432, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 7042, "401/Unauthorized", 3197, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 193, "", "", "", ""], "isController": false}, {"data": ["06 Agenda do dia (RNF03)", 144679, 10269, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 6924, "401/Unauthorized", 3163, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 182, "", "", "", ""], "isController": false}, {"data": ["05 Horários livres (RNF03)", 145152, 10950, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 6939, "401/Unauthorized", 3198, "404/Not Found", 615, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 198, "", ""], "isController": false}, {"data": ["01 Login", 2400, 332, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 332, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["03 Notificações não lidas", 146006, 10530, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 7132, "401/Unauthorized", 3195, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 202, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 1, "", ""], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
