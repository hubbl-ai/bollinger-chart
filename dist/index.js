import * as d3 from "d3";
(function (global) {
    const BollingerModule = {
        bollinger: function (div = "bollinger", data, size, colors = []) {
            var _a, _b;
            const width = size.width, height = size.height;
            const parsedData = data.map((d) => ({
                date: new Date(d.date),
                close: d.close,
                upper: d.upper,
                lower: d.lower,
                movingAvg: d.movingAvg,
            }));
            const dateExtent = d3.extent(parsedData, (d) => d.date);
            const validDateExtent = dateExtent[0] && dateExtent[1]
                ? [dateExtent[0], dateExtent[1]]
                : [new Date(), new Date()];
            const x = d3.scaleTime().domain(validDateExtent).range([0, width]);
            const yMin = (_a = d3.min(parsedData, (d) => Number(d.lower))) !== null && _a !== void 0 ? _a : 0;
            const yMax = (_b = d3.max(parsedData, (d) => Number(d.upper))) !== null && _b !== void 0 ? _b : 100;
            const y = d3.scaleLinear().domain([yMin, yMax]).range([height, 0]);
            const line = d3
                .line()
                .x((d) => x(d.date))
                .y((d) => y(d.movingAvg));
            const upperBand = d3
                .line()
                .x((d) => x(d.date))
                .y((d) => y(d.upper));
            const lowerBand = d3
                .line()
                .x((d) => x(d.date))
                .y((d) => y(d.lower));
            const svg = d3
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
        },
    };
    global.BollingerModule = BollingerModule;
})(globalThis);
