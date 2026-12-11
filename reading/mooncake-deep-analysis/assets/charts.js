(function () {
  'use strict';

  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim() || '#3DDC97';
  var accent2 = style.getPropertyValue('--accent2').trim() || '#58A6FF';
  var ink = style.getPropertyValue('--ink').trim() || '#E6EDF3';
  var muted = style.getPropertyValue('--muted').trim() || '#8B949E';
  var rule = style.getPropertyValue('--rule').trim() || '#232D3A';
  var bg2 = style.getPropertyValue('--bg2').trim() || '#0E141C';
  var bg = style.getPropertyValue('--bg').trim() || '#070A0F';

  function initChart(id, option) {
    var el = document.getElementById(id);
    if (!el || !window.echarts) return;
    var chart = echarts.init(el, null, { renderer: 'svg' });
    chart.setOption(option);
    window.addEventListener('resize', function () { chart.resize(); });
  }

  /* ===== 图 2-1：核心模块代码量 ===== */
  initChart('chart-module-loc', {
    animation: false,
    grid: { left: 124, right: 82, top: 18, bottom: 38 },
    tooltip: {
      trigger: 'axis',
      appendToBody: true,
      backgroundColor: bg2,
      borderColor: rule,
      textStyle: { color: ink, fontSize: 12 },
      axisPointer: { type: 'shadow' },
      formatter: function (params) {
        var p = params[0];
        return p.name + '<br/>' + Number(p.value).toLocaleString() + ' 行';
      }
    },
    xAxis: {
      type: 'value',
      axisLabel: {
        color: muted,
        fontSize: 11,
        formatter: function (v) { return (v / 10000).toFixed(0) + ' 万'; }
      },
      splitLine: { lineStyle: { color: rule } },
      axisLine: { show: false }
    },
    yAxis: {
      type: 'category',
      data: ['Integration', 'EP', 'Conductor', 'PG', 'Python', 'Reshard', 'Transfer Engine', 'Store'],
      axisLabel: { color: ink, fontSize: 11 },
      axisLine: { lineStyle: { color: rule } },
      axisTick: { show: false }
    },
    series: [{
      type: 'bar',
      data: [10133, 16222, 30925, 32406, 39975, 54648, 336552, 364893],
      barWidth: 14,
      itemStyle: {
        color: accent,
        borderRadius: [0, 4, 4, 0]
      },
      emphasis: { itemStyle: { color: accent2 } },
      label: {
        show: true,
        position: 'right',
        color: muted,
        fontSize: 11,
        formatter: function (p) { return Number(p.value).toLocaleString(); }
      }
    }]
  });

  /* ===== 图 2-2：语言构成 ===== */
  initChart('chart-language', {
    animation: false,
    tooltip: {
      trigger: 'item',
      appendToBody: true,
      backgroundColor: bg2,
      borderColor: rule,
      textStyle: { color: ink, fontSize: 12 },
      formatter: function (p) {
        return p.name + '<br/>' + Number(p.value).toLocaleString() + ' 行（' + p.percent + '%）';
      }
    },
    legend: {
      bottom: 0,
      textStyle: { color: muted, fontSize: 12 },
      itemWidth: 10,
      itemHeight: 10,
      itemGap: 18
    },
    series: [{
      type: 'pie',
      radius: ['46%', '70%'],
      center: ['50%', '45%'],
      avoidLabelOverlap: true,
      itemStyle: { borderColor: bg2, borderWidth: 3 },
      label: {
        color: ink,
        fontSize: 12,
        formatter: '{b}\n{d}%'
      },
      labelLine: { lineStyle: { color: rule } },
      data: [
        { value: 764327, name: 'C / C++', itemStyle: { color: accent } },
        { value: 219720, name: 'Rust', itemStyle: { color: accent2 } },
        { value: 150440, name: 'Python', itemStyle: { color: muted } },
        { value: 7568, name: 'Go', itemStyle: { color: accent + '66' } }
      ]
    }]
  });

  /* ===== Mermaid：深色主题与渲染 ===== */
  if (window.mermaid) {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      securityLevel: 'loose',
      themeVariables: {
        darkMode: true,
        background: 'transparent',
        primaryColor: '#101821',
        primaryTextColor: '#E6EDF3',
        primaryBorderColor: '#3DDC97',
        secondaryColor: '#161F2A',
        tertiaryColor: '#0B1016',
        mainBkg: '#101821',
        nodeBorder: '#30363D',
        clusterBkg: '#0B1016',
        clusterBorder: '#232D3A',
        lineColor: '#5B6B7C',
        textColor: '#E6EDF3',
        edgeLabelBackground: '#070A0F',
        actorBkg: '#101821',
        actorBorder: '#3DDC97',
        actorTextColor: '#E6EDF3',
        actorLineColor: '#30363D',
        signalColor: '#8B949E',
        signalTextColor: '#E6EDF3',
        labelBoxBkgColor: '#101821',
        labelBoxBorderColor: '#30363D',
        labelTextColor: '#E6EDF3',
        loopTextColor: '#E6EDF3',
        noteBkgColor: '#141C26',
        noteBorderColor: '#30363D',
        noteTextColor: '#E6EDF3',
        activationBkgColor: '#16231D',
        activationBorderColor: '#3DDC97',
        sequenceNumberColor: '#070A0F',
        fontFamily: 'WorkSans, PingFang SC, Hiragino Sans GB, Microsoft YaHei, sans-serif',
        fontSize: '13px'
      },
      flowchart: {
        curve: 'basis',
        htmlLabels: true,
        padding: 14,
        nodeSpacing: 42,
        rankSpacing: 52
      },
      sequence: {
        useMaxWidth: true,
        wrap: true,
        actorMargin: 56,
        messageMargin: 38,
        mirrorActors: false
      }
    });

    var run = mermaid.run ? mermaid.run({ querySelector: '.mermaid' }) : null;
    if (run && run.catch) {
      run.catch(function (err) { console.error('Mermaid render failed:', err); });
    } else if (!mermaid.run && mermaid.init) {
      mermaid.init(undefined, '.mermaid');
    }
  }
})();
