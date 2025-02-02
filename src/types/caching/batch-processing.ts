interface BatchProcessing {
    maxBatchSize: 50,       // מקסימום פריטים בבאטץ'
    batchInterval: 1000,    // מילישניות בין באטצ'ים
    priorityQueue: {
        highPriority: ['price', 'news'],
        mediumPriority: ['technicalIndicators'],
        lowPriority: ['historicalData']
    }
}