$(function () {
    echart_1();
    echart_2();
    echart_3();
    echart_4();
    echart_map();
    echart_5();

    //echart_1河南货物收入
    function echart_1() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('chart_1'));
        option = {
            tooltip: {
                trigger: 'item',
                formatter: "{a} <br/>{b} : {c}万元"
            },
            legend: {
                x: 'center',
                y: '15%',
                data: ['郑州', '开封', '洛阳', '平顶山', '安阳', '鹤壁', '新乡', '焦作', '濮阳', '许昌', '漯河', '三门峡', '南阳', '商丘', '信阳', '周口', '驻马店', '济源'],
                icon: 'circle',
                textStyle: {
                    color: '#fff',
                }
            },
            calculable: true,
            series: [{
                name: '',
                type: 'pie',
                //起始角度，支持范围[0, 360]
                startAngle: 0,
                //饼图的半径，数组的第一项是内半径，第二项是外半径
                radius: [41, 100.75],
                //支持设置成百分比，设置成百分比时第一项是相对于容器宽度，第二项是相对于容器高度
                center: ['50%', '40%'],
                //是否展示成南丁格尔图，通过半径区分数据大小。可选择两种模式：
                // 'radius' 面积展现数据的百分比，半径展现数据的大小。
                //  'area' 所有扇区面积相同，仅通过半径展现数据大小
                roseType: 'area',
                //是否启用防止标签重叠策略，默认开启，圆环图这个例子中需要强制所有标签放在中心位置，可以将该值设为 false。
                avoidLabelOverlap: false,
                label: {
                    normal: {
                        show: true,
                        formatter: '{c}万元'
                    },
                    emphasis: {
                        show: true
                    }
                },
                labelLine: {
                    normal: {
                        show: true,
                        length2: 1,
                    },
                    emphasis: {
                        show: true
                    }
                },
                data: [{
                    value: 2054.58,
                    name: '郑州',
                    itemStyle: {
                        normal: {
                            color: '#f845f1'
                        }
                    }
                },
                    {
                        value: 1100.58,
                        name: '开封',
                        itemStyle: {
                            normal: {
                                color: '#ad46f3'
                            }
                        }
                    },
                    {
                        value: 1905.58,
                        name: '洛阳',
                        itemStyle: {
                            normal: {
                                color: '#5045f6'
                            }
                        }
                    },
                    {
                        value: 1300.58,
                        name: '平顶山',
                        itemStyle: {
                            normal: {
                                color: '#4777f5'
                            }
                        }
                    },
                    {
                        value: 1400.58,
                        name: '安阳',
                        itemStyle: {
                            normal: {
                                color: '#44aff0'
                            }
                        }
                    },
                    {
                        value: 1500.58,
                        name: '鹤壁',
                        itemStyle: {
                            normal: {
                                color: '#45dbf7'
                            }
                        }
                    },
                    {
                        value: 1500.58,
                        name: '新乡',
                        itemStyle: {
                            normal: {
                                color: '#f6d54a'
                            }
                        }
                    },
                    {
                        value: 1600.58,
                        name: '焦作',
                        itemStyle: {
                            normal: {
                                color: '#f69846'
                            }
                        }
                    },
                    {
                        value: 1800,
                        name: '濮阳',
                        itemStyle: {
                            normal: {
                                color: '#ff4343'
                            }
                        }
                    },
                    {
                        value: 1300,
                        name: '许昌',
                        itemStyle: {
                            normal: {
                                color: '#58f646'
                            }
                        },
                        label: {
                            show: false
                        },
                        labelLine: {
                            show: false
                        }
                    },
                    {
                        value: 1250,
                        name: "漯河",
                        itemStyle: {
                            normal: {
                                color: '#466ff6'
                            }
                        },
                        label: {
                            show: false
                        },
                        labelLine: {
                            show: false
                        }
                    },
                    {
                        value: 1532,
                        name: "三门峡",
                        itemStyle: {
                            normal: {
                                color: '#7846f6'
                            }
                        },
                        label: {
                            show: false
                        },
                        labelLine: {
                            show: false
                        }
                    },
                    {
                        value: 1856,
                        name: "南阳",
                        itemStyle: {
                            normal: {
                                color: '#46f6e1'
                            }
                        },
                        label: {
                            show: false
                        },
                        labelLine: {
                            show: false
                        }
                    },
                    {
                        value: 1482,
                        name: "商丘",
                        itemStyle: {
                            normal: {
                                color: '#b0f646'
                            }
                        },
                        label: {
                            show: false
                        },
                        labelLine: {
                            show: false
                        }
                    },
                    {
                        value: 1584,
                        name: "信阳",
                        itemStyle: {
                            normal: {
                                color: '#8146f6'
                            }
                        },
                        label: {
                            show: false
                        },
                        labelLine: {
                            show: false
                        }
                    },
                    {
                        value: 1514,
                        name: "周口",
                        itemStyle: {
                            normal: {
                                color: '#f68446'
                            }
                        },
                        label: {
                            show: false
                        },
                        labelLine: {
                            show: false
                        }
                    },
                    {
                        value: 1256,
                        name: "驻马店",
                        itemStyle: {
                            normal: {
                                color: '#f66046'
                            }
                        },
                        label: {
                            show: false
                        },
                        labelLine: {
                            show: false
                        }
                    },
                    {
                        value: 856,
                        name: "济源",
                        itemStyle: {
                            normal: {
                                color: '#f6467b'
                            }
                        },
                        label: {
                            show: false
                        },
                        labelLine: {
                            show: false
                        }
                    },
                    {
                        value: 0,
                        name: "",
                        itemStyle: {
                            normal: {
                                color: 'transparent'
                            }
                        },
                        label: {
                            show: false
                        },
                        labelLine: {
                            show: false
                        }
                    },
                    {
                        value: 0,
                        name: "",
                        itemStyle: {
                            normal: {
                                color: 'transparent'
                            }
                        },
                        label: {
                            show: false
                        },
                        labelLine: {
                            show: false
                        }
                    },
                    {
                        value: 0,
                        name: "",
                        itemStyle: {
                            normal: {
                                color: 'transparent'
                            }
                        },
                        label: {
                            show: false
                        },
                        labelLine: {
                            show: false
                        }
                    }
                ]
            }]
        };
        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize", function () {
            myChart.resize();
        });
    }

    //echart_2河南省地图
    function echart_2() {
           // 基于准备好的dom，初始化echarts实例
           var myChart = echarts.init(document.getElementById('chart_2'));
           function showProvince() {
                   myChart.setOption(option = {
                       // backgroundColor: '#ffffff',
                       visualMap: {
                           show: false,
                           min: 0,
                           max: 100,
                           left: 'left',
                           top: 'bottom',
                           text: ['高', '低'], // 文本，默认为数值文本
                           calculable: true,
                           inRange: {
                               color: ['yellow', 'lightskyblue', 'orangered']
                           }
                       },
                       series: [{
                           type: 'map',
                           mapType: 'henan',
                           roam: true,
                           label: {
                               normal: {
                                   show: true
                               },
                               emphasis: {
                                   textStyle: {
                                       color: '#fff'
                                   }
                               }
                           },
                           itemStyle: {
                               normal: {
                                   borderColor: '#389BB7',
                                   areaColor: '#fff',
                               },
                               emphasis: {
                                   areaColor: '#389BB7',
                                   borderWidth: 0
                               }
                           },
                           animation: false,
                           data: [
                               {
                                   name: '郑州市',
                                   value:  110
                               },
                               {
                                   name: '开封市',
                                   value: 88
                               },
                               {
                                   name: '洛阳市',
                                   value: 102
                               },
                               {
                                   name: '平顶山市',
                                   value: 78
                               },
                               {
                                   name: '安阳市',
                                   value: 86
                               },
                               {
                                   name: '鹤壁市',
                                   value: 62
                               },
                               {
                                   name: '新乡市',
                                   value: 95
                               },
                               {
                                   name: '焦作市',
                                   value: 80
                               },
                               {
                                   name: '濮阳市',
                                   value: 70
                               },
                               {
                                   name: '许昌市',
                                   value: 84
                               },
                               {
                                   name: '漯河市',
                                   value: 65
                               },
                               {
                                   name: '三门峡市',
                                   value: 58
                               },
                               {
                                   name: '南阳市',
                                   value: 92
                               },
                               {
                                   name: '商丘市',
                                   value: 76
                               },
                               {
                                   name: '信阳市',
                                   value: 30
                               },
                               {
                                   name: '周口市',
                                   value: 68
                               },
                               {
                                   name: '驻马店市',
                                   value: 55
                               },
                               {
                                   name: '济源市',
                                   value: 48
                               }
                           ]
                       }]
                   });
           }
   
           var currentIdx = 0;
           showProvince();
           // 使用刚指定的配置项和数据显示图表。
           window.addEventListener("resize", function () {
               myChart.resize();
           });
    }

    // echart_map中国地图
    function echart_map() {
        // 创建地图实例
        var map = new AMap.Map('chart_map', {
            zoom: 5,
            center: [113.625721, 34.746515], // 初始中心点设为郑州
            viewMode: '3D'
        });

        // 添加地图控件
        AMap.plugin(['AMap.ToolBar', 'AMap.Scale', 'AMap.HawkEye'], function() {
            map.addControl(new AMap.ToolBar());
            map.addControl(new AMap.Scale());
            map.addControl(new AMap.HawkEye());
        });

        // 城市坐标数据（添加全称）
        var cityFullNameMap = {
            '郑州': '郑州',
            '福州': '福州',
            '长春': '长春',
            '重庆': '重庆',
            '西安': '西安',
            '成都': '成都',
            '常州': '常州',
            '北京': '北京',
            '北海': '北海',
            '海口': '海口',
            '长沙': '长沙',
            '上海': '上海',
            '内蒙古': '内蒙古'
        };

        var geoCoordMap = {
            '郑州': [113.625721, 34.746515],
            '福州': [119.4543, 25.9222],
            '长春': [125.8154, 44.2584],
            '重庆': [107.7539, 30.1904],
            '西安': [109.1162, 34.2004],
            '成都': [103.9526, 30.7617],
            '常州': [119.4543, 31.5582],
            '北京': [116.4551, 40.2539],
            '北海': [109.314, 21.6211],
            '海口': [110.3893, 19.8516],
            '长沙': [113.019455, 28.200103],
            '上海': [121.40, 31.73],
            '内蒙古': [106.82, 39.67]
        };

        // 连接数据
        var GZData = [
            [{name: '郑州'}, {name: '福州', value: 95}],
            [{name: '郑州'}, {name: '长春', value: 80}],
            [{name: '郑州'}, {name: '重庆', value: 70}],
            [{name: '郑州'}, {name: '西安', value: 60}],
            [{name: '郑州'}, {name: '成都', value: 50}],
            [{name: '郑州'}, {name: '常州', value: 40}],
            [{name: '郑州'}, {name: '北京', value: 30}],
            [{name: '郑州'}, {name: '北海', value: 20}],
            [{name: '郑州'}, {name: '海口', value: 10}],
            [{name: '郑州'}, {name: '上海', value: 80}],
            [{name: '郑州'}, {name: '内蒙古', value: 80}]
        ];

        // 创建标记点和连接线
        var markers = [];
        var lines = [];

        // 添加郑州中心点
        var zhengzhouPos = geoCoordMap['郑州'];
        var zhengzhouMarker = new AMap.Marker({
            position: zhengzhouPos,
            map: map,
            content: createMarkerContent('郑州', '#c5f80e'),
            offset: new AMap.Pixel(-15, -15)
        });
        markers.push(zhengzhouMarker);

        // 添加其他城市标记点和连接线
        GZData.forEach(function(item, index) {
            var toCity = item[1].name;
            var toValue = item[1].value;
            var toPos = geoCoordMap[toCity];

            // 添加目标城市标记点
            var marker = new AMap.Marker({
                position: toPos,
                map: map,
                content: createMarkerContent(toCity, getColorByValue(toValue)),
                offset: new AMap.Pixel(-15, -15),
                extData: { fullName: cityFullNameMap[toCity] } // 添加全称数据
            });
            markers.push(marker);

            // 添加连接线
            var line = new AMap.Polyline({
                path: [zhengzhouPos, toPos],
                strokeColor: getColorByValue(toValue),
                strokeWeight: 2,
                strokeOpacity: 0.6,
                lineJoin: 'round',
                map: map
            });
            lines.push(line);

            // 添加动画效果
            setTimeout(function() {
                addAnimation(zhengzhouPos, toPos, getColorByValue(toValue), toValue, index);
            }, index * 200); // 延迟添加动画，避免同时启动
        });

        // 创建自定义标记点内容（修改显示文字）
        function createMarkerContent(name, color) {
            // 根据名称长度调整大小
            var size = Math.max(30, name.length * 8);
            var fontSize = Math.max(10, 12 - (name.length - 2));

            return '<div style="background-color: ' + color + '; width: ' + size + 'px; height: ' + size + 'px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: ' + fontSize + 'px; box-shadow: 0 0 10px rgba(0,0,0,0.3); text-align: center; word-break: break-word;">' +
                name +
                '</div>';
        }

        // 根据值获取颜色
        function getColorByValue(value) {
            var colors = [
                '#5a0d0d', '#0048ff', '#13612f', '#2f0f61',
                '#332b0a', '#6c6c13', '#3b470c', '#144161',
                '#2f5e11', '#215c12', '#466ff6'
            ];
            var index = Math.min(Math.floor(value / 10), 10);
            return colors[index] || '#c5f80e';
        }

        // 添加动画效果
        function addAnimation(fromPos, toPos, color, value, index) {
            // 计算方向向量
            var dx = toPos[0] - fromPos[0];
            var dy = toPos[1] - fromPos[1];
            var distance = Math.sqrt(dx * dx + dy * dy);
            var normalizedDx = dx / distance;
            var normalizedDy = dy / distance;

            // 创建动画标记点
            var animatedMarker = new AMap.Marker({
                position: fromPos,
                map: map,
                content: '<div style="width: 8px; height: 8px; background-color: ' + color + '; border-radius: 50%; box-shadow: 0 0 10px ' + color + ';"></div>',
                offset: new AMap.Pixel(-4, -4)
            });

            // 动画参数
            var duration = 2000; // 动画持续时间(毫秒)
            var startTime = Date.now();
            var endTime = startTime + duration;
            var steps = 30;
            var currentStep = 0;

            // 动画函数
            function animate() {
                var now = Date.now();
                if (now >= endTime) {
                    if (animatedMarker && animatedMarker.setMap) {
                        animatedMarker.setMap(null); // 动画结束移除标记点
                    }
                    return;
                }

                var progress = (now - startTime) / duration;
                var currentX = fromPos[0] + dx * progress;
                var currentY = fromPos[1] + dy * progress;

                // 添加一些随机偏移使动画更自然
                var randomOffsetX = (Math.random() - 0.5) * 0.2 * normalizedDx;
                var randomOffsetY = (Math.random() - 0.5) * 0.2 * normalizedDy;

                if (animatedMarker && animatedMarker.setPosition) {
                    animatedMarker.setPosition([
                        currentX + randomOffsetX,
                        currentY + randomOffsetY
                    ]);

                    requestAnimationFrame(animate);
                }
            }

            // 开始动画
            animate();
        }

        // 添加信息窗口（修改为显示全称）
        markers.forEach(function(marker) {
            marker.on('click', function(e) {
                // 从标记点获取城市名称
                var cityName = e.target.getContent().match(/>(.*)</)[1];
                // 获取全称（如果是郑州显示"郑州"，其他显示城市全称）
                var fullName = cityName === '郑' ? '郑州' : cityFullNameMap[cityName] || cityName;

                var content = '<div class="info-window" style="padding: 10px; background: white; border-radius: 5px; box-shadow: 0 3px 14px rgba(0,0,0,0.2);"><strong>' +
                    fullName + '</strong></div>';
                var infoWindow = new AMap.InfoWindow({
                    content: content,
                    offset: new AMap.Pixel(0, -30)
                });
                infoWindow.open(map, e.target.getPosition());
            });
        });

        // 响应窗口大小变化
        window.addEventListener("resize", function() {
            map.setFitView();
        });
    }

    //echart_3货物周转量
    function echart_3() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('chart_3'));
        myChart.clear();
        option = {
            title: {
                text: ''
            },
            tooltip: {
                trigger: 'axis'
            },
            legend: {
                data:['铁路货物','国家铁路货物','地方铁路货物','合资铁路货物','公路货物','水运货物'],
                textStyle:{
                    color: '#fff'
                },
                top: '8%'
            },
            grid: {
                top: '40%',
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            color: ['#FF4949','#FFA74D','#FFEA51','#4BF0FF','#44AFF0','#4E82FF','#584BFF','#BE4DFF','#F845F1'],
            xAxis: {
                type: 'category',
                boundaryGap: false,
                data: ['2020年','2021年','2022年','2023年','2024年','2025年(预测)'],
                splitLine: {
                    show: false
                },
                axisLine: {
                    lineStyle: {
                        color: '#fff'
                    }
                }
            },
            yAxis: {
                name: '亿吨公里',
                type: 'value',
                splitLine: {
                    show: false
                },
                axisLine: {
                    lineStyle: {
                        color: '#fff'
                    }
                }
            },
            series: [
                {
                    name:'铁路货物',
                    type:'line',
                    data:[3961.88, 4233.63, 4183.14, 3633.01, 3704.47,3608.59]
                },
                {
                    name:'国家铁路货物',
                    type:'line',
                    data:[3374.76, 3364.76, 3274.76, 3371.82, 3259.87,3262.37]
                },
                {
                    name:'地方铁路货物',
                    type:'line',
                    data:[14.77, 15.17, 13.17, 14.56, 15.84,15.161]
                },
                {
                    name:'合资铁路货物',
                    type:'line',
                    data:[686.17,847.26,895.22,865.28,886.72,961.87]
                },
                {
                    name:'公路货物',
                    type:'line',
                    data:[6133.47, 6577.89, 7019.56,6821.48,7294.59,7539.15]
                },
                {
                    name:'水运货物',
                    type:'line',
                    data:[509.60, 862.54, 1481.77,1552.79,1333.62,1849.55]
                }
            ]
        };
        myChart.setOption(option);
    }
    //河南高速公路
    function echart_4() {
          // 基于准备好的dom，初始化echarts实例
          var myChart = echarts.init(document.getElementById('chart_4'));

          myChart.setOption({
              series: [{
                  type: 'map',
                  mapType: 'henan'
              }]
          });

        var geoCoordMap = {
            '郑州': [113.625721, 34.746515],
            '洛阳': [112.443883, 34.648874],
            '开封': [114.340779, 34.798692],
            '安阳': [114.350636, 36.103447],
            '新乡': [113.870065, 35.300143],
            '焦作': [113.232544, 35.249323],
            '许昌': [113.834343, 34.016327],
            '漯河': [114.026199, 33.586076],
            '南阳': [112.543739, 33.004016],
            '商丘': [115.639206, 34.443447],
            '信阳': [114.082702, 32.134156],
            '周口': [114.637397, 33.621931],
            '驻马店': [114.022334, 32.982741],
            '濮阳': [115.054054, 35.767473]
        };

        var goData = [
            [{
                name: '郑州'
            }, {
                id: 1,
                name: '开封',
                value: 80
            }],
            [{
                name: '郑州'
            }, {
                id: 1,
                name: '洛阳',
                value: 90
            }],
            [{
                name: '洛阳'
            }, {
                id: 1,
                name: '焦作',
                value: 70
            }],
            [{
                name: '新乡'
            }, {
                id: 1,
                name: '郑州',
                value: 75
            }],
            [{
                name: '许昌'
            }, {
                id: 1,
                name: '郑州',
                value: 85
            }],
            [{
                name: '漯河'
            }, {
                id: 1,
                name: '许昌',
                value: 70
            }],
            [{
                name: '南阳'
            }, {
                id: 1,
                name: '漯河',
                value: 80
            }],
            [{
                name: '商丘'
            }, {
                id: 1,
                name: '开封',
                value: 75
            }],
            [{
                name: '信阳'
            }, {
                id: 1,
                name: '驻马店',
                value: 70
            }],
            [{
                name: '周口'
            }, {
                id: 1,
                name: '漯河',
                value: 75
            }],
            [{
                name: '驻马店'
            }, {
                id: 1,
                name: '周口',
                value: 60
            }],
            [{
                name: '濮阳'
            }, {
                id: 1,
                name: '安阳',
                value: 70
            }],
            [{
                name: '安阳'
            }, {
                id: 1,
                name: '新乡',
                value: 75
            }],
            [{
                name: '三门峡'
            }, {
                id: 1,
                name: '洛阳',
                value: 60
            }],
            [{
                name: '鹤壁'
            }, {
                id: 1,
                name: '安阳',
                value: 50
            }],
            [{
                name: '平顶山'
            }, {
                id: 1,
                name: '许昌',
                value: 65
            }],
            [{
                name: '济源'
            }, {
                id: 1,
                name: '焦作',
                value: 40
            }]
        ];
//值控制圆点大小
        var backData = [
            [{
                name: '开封'
            }, {
                id: 1,
                name: '郑州',
                value: 80
            }],
            [{
                name: '洛阳'
            }, {
                id: 1,
                name: '郑州',
                value: 90
            }],
            [{
                name: '焦作'
            }, {
                id: 1,
                name: '洛阳',
                value: 70
            }],
            [{
                name: '郑州'
            }, {
                id: 1,
                name: '新乡',
                value: 75
            }],
            [{
                name: '郑州'
            }, {
                id: 1,
                name: '许昌',
                value: 85
            }],
            [{
                name: '许昌'
            }, {
                id: 1,
                name: '漯河',
                value: 70
            }],
            [{
                name: '漯河'
            }, {
                id: 1,
                name: '南阳',
                value: 80
            }],
            [{
                name: '开封'
            }, {
                id: 1,
                name: '商丘',
                value: 75
            }],
            [{
                name: '驻马店'
            }, {
                id: 1,
                name: '信阳',
                value: 70
            }],
            [{
                name: '漯河'
            }, {
                id: 1,
                name: '周口',
                value: 75
            }],
            [{
                name: '周口'
            }, {
                id: 1,
                name: '驻马店',
                value: 60
            }],
            [{
                name: '安阳'
            }, {
                id: 1,
                name: '濮阳',
                value: 70
            }],
            [{
                name: '新乡'
            }, {
                id: 1,
                name: '安阳',
                value: 75
            }]
        ];

          var planePath = 'path://M1705.06,1318.313v-89.254l-319.9-221.799l0.073-208.063c0.521-84.662-26.629-121.796-63.961-121.491c-37.332-0.305-64.482,36.829-63.961,121.491l0.073,208.063l-319.9,221.799v89.254l330.343-157.288l12.238,241.308l-134.449,92.931l0.531,42.034l175.125-42.917l175.125,42.917l0.531-42.034l-134.449-92.931l12.238-241.308L1705.06,1318.313z';
          var arcAngle = function(data) {
              var j, k;
              for (var i = 0; i < data.length; i++) {
                  var dataItem = data[i];
                  if (dataItem[1].id == 1) {
                      j = 0.2;
                      return j;
                  } else if (dataItem[1].id == 2) {
                      k = -0.2;
                      return k;
                  }
              }
          }

          var convertData = function(data) {
              var res = [];
              for (var i = 0; i < data.length; i++) {
                  var dataItem = data[i];
                  var fromCoord = geoCoordMap[dataItem[0].name];
                  var toCoord = geoCoordMap[dataItem[1].name];
                  if (dataItem[1].id == 1) {
                      if (fromCoord && toCoord) {
                          res.push([{
                              coord: fromCoord,
                          }, {
                              coord: toCoord,
                              value: dataItem[1].value //线条颜色

                          }]);
                      }
                  } else if (dataItem[1].id == 2) {
                      if (fromCoord && toCoord) {
                          res.push([{
                              coord: fromCoord,
                          }, {
                              coord: toCoord
                          }]);
                      }
                  }
              }
              return res;
          };

          var color = ['#fff', '#FF1493', '#0000FF'];
          var series = [];
          [
              ['1', goData],
              ['2', backData]
          ].forEach(function(item, i) {
              series.push({
                  name: item[0],
                  type: 'lines',
                  zlevel: 2,
                  symbol: ['arrow', 'arrow'],
                  //线特效配置
                  effect: {
                      show: true,
                      period: 6,
                      trailLength: 0.1,
                      symbol: 'arrow', //标记类型
                      symbolSize: 5
                  },
                  lineStyle: {
                      normal: {
                          width: 1,
                          opacity: 0.4,
                          curveness: arcAngle(item[1]), //弧线角度
                          color: '#fff'
                      }
                  },
                  edgeLabel: {
                      normal: {
                          show: true,
                          textStyle: {
                              fontSize: 14
                          },
                          formatter: function(params) {
                              var txt = '';
                              if (params.data.speed !== undefined) {
                                  txt = params.data.speed;
                              }
                              return txt;
                          },
                      }
                  },
                  data: convertData(item[1])
              }, {
                  type: 'effectScatter',
                  coordinateSystem: 'geo',
                  zlevel: 2,
                  //波纹效果
                  rippleEffect: {
                      period: 2,
                      brushType: 'stroke',
                      scale: 3
                  },
                  label: {
                      normal: {
                          show: true,
                          color: '#fff',
                          position: 'right',
                          formatter: '{b}'
                      }
                  },
                  //终点形象
                  symbol: 'circle',
                  //圆点大小
                  symbolSize: function(val) {
                      return val[2] / 8;
                  },
                  itemStyle: {
                      normal: {
                          show: true
                      }
                  },
                  data: item[1].map(function(dataItem) {
                      return {
                          name: dataItem[1].name,
                          value: geoCoordMap[dataItem[1].name].concat([dataItem[1].value])
                      };
                  })

              });

          });

          option = {
              title: {
                  text: '',
                  subtext: '',
                  left: 'center',
                  textStyle: {
                      color: '#fff'
                  }
              },
              tooltip: {
                  trigger: 'item',
                  formatter: '{b}'
              },
              //线颜色及飞行轨道颜色
              visualMap: {
                  show: false,
                  min: 0,
                  max: 100,
                  color: ['#31A031','#31A031']
              },
              //地图相关设置
              geo: {
                  map: 'henan',
                  //视角缩放比例
                  zoom: 1,
                  //显示文本样式
                  label: {
                      normal: {
                          show: false,
                          textStyle: {
                              color: '#fff'
                          }
                      },
                      emphasis: {
                          textStyle: {
                              color: '#fff'
                          }
                      }
                  },
                  //鼠标缩放和平移
                  roam: true,
                  itemStyle: {
                      normal: {
                          //          	color: '#ddd',
                          borderColor: 'rgba(147, 235, 248, 1)',
                          borderWidth: 1,
                          areaColor: {
                              type: 'radial',
                              x: 0.5,
                              y: 0.5,
                              r: 0.8,
                              colorStops: [{
                                  offset: 0,
                                  color: 'rgba(175,238,238, 0)' // 0% 处的颜色
                              }, {
                                  offset: 1,
                                  color: 'rgba(	47,79,79, .2)' // 100% 处的颜色
                              }],
                              globalCoord: false // 缺省为 false
                          },
                          shadowColor: 'rgba(128, 217, 248, 1)',
                          // shadowColor: 'rgba(255, 255, 255, 1)',
                          shadowOffsetX: -2,
                          shadowOffsetY: 2,
                          shadowBlur: 10
                      },
                      emphasis: {
                          areaColor: '#389BB7',
                          borderWidth: 0
                      }
                  }
              },
              series: series
          };
          myChart.setOption(option);

    }
    //河南省飞机场
    function echart_5() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('chart_5'));

        function showProvince() {
                var geoCoordMap = {
                    '郑州新郑国际机场': [113.841515, 34.519632],
                    '洛阳北郊机场': [112.379997, 34.733666],
                    '南阳姜营机场': [112.614559, 32.987383],
                    '安阳豫东北机场': [115.114479, 36.317131],
                    '信阳明港机场': [114.190132, 32.430744]
                };
                var data = [
                    {
                        name: '郑州新郑国际机场',
                        value: 100
                    },
                    {
                        name: '洛阳北郊机场',
                        value: 100
                    },
                    {
                        name: '南阳姜营机场',
                        value: 100
                    },
                    {
                        name: '安阳豫东北机场',
                        value: 100
                    },
                    {
                        name: '信阳明港机场',
                        value: 100
                    }
                ];
                var max = 480,
                    min = 9; // todo 
                var maxSize4Pin = 100,
                    minSize4Pin = 20;
                var convertData = function (data) {
                    var res = [];
                    for (var i = 0; i < data.length; i++) {
                        var geoCoord = geoCoordMap[data[i].name];
                        if (geoCoord) {
                            res.push({
                                name: data[i].name,
                                value: geoCoord.concat(data[i].value)
                            });
                        }
                    }
                    return res;
                };

                myChart.setOption(option = {
                    title: {
                        top: 20,
                        text: '',
                        subtext: '',
                        x: 'center',
                        textStyle: {
                            color: '#ccc'
                        }
                    },
                    legend: {
                        orient: 'vertical',
                        y: 'bottom',
                        x: 'right',
                        data: ['pm2.5'],
                        textStyle: {
                            color: '#fff'
                        }
                    },
                    visualMap: {
                        show: false,
                        min: 0,
                        max: 500,
                        left: 'left',
                        top: 'bottom',
                        text: ['高', '低'], // 文本，默认为数值文本
                        calculable: true,
                        seriesIndex: [1],
                        inRange: {
                        }
                    },
                    geo: {
                        show: true,
                        map:'henan',
                        mapType: 'henan',
                        label: {
                            normal: {
                            },
                            //鼠标移入后查看效果
                            emphasis: {
                                textStyle: {
                                    color: '#fff'
                                }
                            }
                        },
                        //鼠标缩放和平移
                        roam: true,
                        itemStyle: {
                            normal: {
                                //          	color: '#ddd',
                                borderColor: 'rgba(147, 235, 248, 1)',
                                borderWidth: 1,
                                areaColor: {
                                    type: 'radial',
                                    x: 0.5,
                                    y: 0.5,
                                    r: 0.8,
                                    colorStops: [{
                                        offset: 0,
                                        color: 'rgba(175,238,238, 0)' // 0% 处的颜色
                                    }, {
                                        offset: 1,
                                        color: 'rgba(	47,79,79, .2)' // 100% 处的颜色
                                    }],
                                    globalCoord: false // 缺省为 false
                                },
                                shadowColor: 'rgba(128, 217, 248, 1)',
                                shadowOffsetX: -2,
                                shadowOffsetY: 2,
                                shadowBlur: 10
                            },
                            emphasis: {
                                areaColor: '#389BB7',
                                borderWidth: 0
                            }
                        }
                    },
                    series: [{
                            name: 'light',
                            type: 'map',
                            coordinateSystem: 'geo',
                            data: convertData(data),
                            itemStyle: {
                                normal: {
                                    color: '#F4E925'
                                }
                            }
                        },
                        {
                            name: '点',
                            type: 'scatter',
                            coordinateSystem: 'geo',
                            symbol: 'pin',
                            symbolSize: function(val) {
                                var a = (maxSize4Pin - minSize4Pin) / (max - min);
                                var b = minSize4Pin - a * min;
                                b = maxSize4Pin - a * max;
                                return a * val[2] + b;
                            },
                            label: {
                                normal: {
                                    // show: true,
                                    // textStyle: {
                                    //     color: '#fff',
                                    //     fontSize: 9,
                                    // }
                                }
                            },
                            itemStyle: {
                                normal: {
                                    color: '#F62157', //标志颜色
                                }
                            },
                            zlevel: 6,
                            data: convertData(data),
                        },
                        {  
                            name: 'light',
                            type: 'map',
                            mapType: 'henan',
                            geoIndex: 0,
                            aspectScale: 0.75, //长宽比
                            showLegendSymbol: false, // 存在legend时显示
                            label: {
                                normal: {
                                    show: false
                                },
                                emphasis: {
                                    show: false,
                                    textStyle: {
                                        color: '#fff'
                                    }
                                }
                            },
                            roam: true,
                            itemStyle: {
                                normal: {
                                    areaColor: '#031525',
                                    borderColor: '#FFFFFF',
                                },
                                emphasis: {
                                    areaColor: '#2B91B7'
                                }
                            },
                            animation: false,
                            data: data
                        },
                        {
                            name: ' ',
                            type: 'effectScatter',
                            coordinateSystem: 'geo',
                            data: convertData(data.sort(function (a, b) {
                                return b.value - a.value;
                            }).slice(0, 5)),
                            symbolSize: function (val) {
                                return val[2] / 10;
                            },
                            showEffectOn: 'render',
                            rippleEffect: {
                                brushType: 'stroke'
                            },
                            hoverAnimation: true,
                            label: {
                                normal: {
                                    formatter: '{b}',
                                    position: 'right',
                                    show: true
                                }
                            },
                            itemStyle: {
                                normal: {
                                    color: '#05C3F9',
                                    shadowBlur: 10,
                                    shadowColor: '#05C3F9'
                                }
                            },
                            zlevel: 1
                        },

                    ]
                });
        }
        showProvince();

        // 使用刚指定的配置项和数据显示图表。
        // myChart.setOption(option);
        window.addEventListener("resize", function () {
            myChart.resize();
        });
    }
    //点击跳转
    // $('#chart_map').click(function(){
    //     window.location.href = './page/index.html';
    // });
    $('.t_btn2').click(function(){
        window.location.href = "./page/index.html?id=2";
    });
    $('.t_btn3').click(function(){
        window.location.href = "./page/index.html?id=3";
    });
    $('.t_btn4').click(function(){
        window.location.href = "./page/index.html?id=4";
    });
    $('.t_btn5').click(function(){
        window.location.href = "./page/index.html?id=5";
    });
    $('.t_btn6').click(function(){
        window.location.href = "./page/index.html?id=6";
    });
    $('.t_btn7').click(function(){
        window.location.href = "./page/index.html?id=7";
    });
    $('.t_btn8').click(function(){
        window.location.href = "./page/index.html?id=8";
    });
    $('.t_btn9').click(function(){
        window.location.href = "./page/index.html?id=9";
    });
});
