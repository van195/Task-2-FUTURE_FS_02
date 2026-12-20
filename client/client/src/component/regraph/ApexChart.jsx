import React, { useEffect } from 'react'
import ReactApexChart from 'react-apexcharts'

const ApexChart = () => {
  const [state, setState] = React.useState({
    series: [86],
    options: {
      chart: {
        height: 360,
        type: 'gauge',
        animations: {
          enabled: true,
          dynamicAnimation: { enabled: true, speed: 800 },
        },
      },
      colors: ['#00A86F'],
      plotOptions: {
        radialBar: {
          shape: 'needle',
          startAngle: -90,
          endAngle: 90,
          min: 0,
          max: 100,
          ticks: {
            show: true,
            major: {
              count: 11,
              length: 0,
              width: 0,
              color: 'transparent',
              placement: 'outside',
            },
            minor: {
              count: 0,
              length: 0,
              width: 0,
              color: 'transparent',
            },
            labels: {
              show: true,
              offset: 25,
              fontSize: '12px',
              fontWeight: 500,
              color: '#b9b9ba',
              formatter: function (v) {
                return v + '%'
              },
            },
          },
          needle: {
            color: '#d8d8d8',
            length: '85%',
            baseWidth: 10,
            tipWidth: 1,
            showValueArc: true,
          },
          track: {
            show: true,
            background: '#9270b1',
            strokeWidth: '100%',
            margin: 0,
          },
          hollow: {
            margin: 0,
            size: '70%',
            background: 'transparent',
          },
          dataLabels: {
            name: { show: false },
            value: {
              offsetY: 20,
              fontSize: '16px',
              fontWeight: 700,
              color: '#fdfdfd',
              formatter: function (val) {
                return val + '%'
              },
            },
          },
        },
      },
      stroke: {
        lineCap: 'butt',
      },
      labels: ['CPU Load'],
    },
  })

  useEffect(() => {
    const id = window.setInterval(() => {
      setState((s) => ({ ...s, series: [Math.floor(Math.random() * 101)] }))
    }, 2000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div>
      <div id="chart">
        <ReactApexChart
          options={state.options}
          series={state.series}
          type="gauge"
          height={360}
        />
      </div>
    </div>
  )
}

export default ApexChart
