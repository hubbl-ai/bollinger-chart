var MyChart = (function (exports, d3) {
  'use strict';

  function _interopNamespaceDefault(e) {
    var n = Object.create(null);
    if (e) {
      Object.keys(e).forEach(function (k) {
        if (k !== 'default') {
          var d = Object.getOwnPropertyDescriptor(e, k);
          Object.defineProperty(n, k, d.get ? d : {
            enumerable: true,
            get: function () { return e[k]; }
          });
        }
      });
    }
    n.default = e;
    return Object.freeze(n);
  }

  var d3__namespace = /*#__PURE__*/_interopNamespaceDefault(d3);

  function bollinger(div = "bollinger", data, size, colors = []) {
      var _a, _b;
      const width = size.width, height = size.height;
      const parsedData = data.map((d) => ({
          date: new Date(d.date),
          close: d.close,
          upper: d.upper,
          lower: d.lower,
          movingAvg: d.movingAvg,
      }));
      const dateExtent = d3__namespace.extent(parsedData, (d) => d.date);
      const validDateExtent = dateExtent[0] && dateExtent[1]
          ? [dateExtent[0], dateExtent[1]]
          : [new Date(), new Date()];
      const x = d3__namespace.scaleTime().domain(validDateExtent).range([0, width]);
      const yMin = (_a = d3__namespace.min(parsedData, (d) => Number(d.lower))) !== null && _a !== void 0 ? _a : 0;
      const yMax = (_b = d3__namespace.max(parsedData, (d) => Number(d.upper))) !== null && _b !== void 0 ? _b : 100;
      const y = d3__namespace.scaleLinear().domain([yMin, yMax]).range([height, 0]);
      const line = d3__namespace
          .line()
          .x((d) => x(d.date))
          .y((d) => y(d.movingAvg));
      const upperBand = d3__namespace
          .line()
          .x((d) => x(d.date))
          .y((d) => y(d.upper));
      const lowerBand = d3__namespace
          .line()
          .x((d) => x(d.date))
          .y((d) => y(d.lower));
      const svg = d3__namespace
          .select(`#${div}`)
          .append("svg")
          .attr("width", width)
          .attr("height", height)
          .append("g");
      svg
          .append("path")
          .datum(parsedData)
          .attr("fill", "none")
          .attr("stroke", colors[0] || "#ff0000")
          .attr("stroke-width", 1.5)
          .attr("d", upperBand);
      svg
          .append("path")
          .datum(parsedData)
          .attr("fill", "none")
          .attr("stroke", colors[1] || "#0000ff")
          .attr("stroke-width", 1.5)
          .attr("d", lowerBand);
      svg
          .append("path")
          .datum(parsedData)
          .attr("fill", "none")
          .attr("stroke", colors[2] || "#00ff00")
          .attr("stroke-width", 2)
          .attr("d", line);
  }

  exports.bollinger = bollinger;

  return exports;

})({}, d3);
