/**
  * ContextSymbol Map
  * Allows for mapping symbols to
  */
export const ArchContextSymbols = {
    Views: {
        Default: 'default',
        Designer: 'designer',
        Visualiser: 'visualiser',
        Callgraph: 'callgraph',
        RunChart: 'runchart'
    }
};
/**
  * ArchContextLiterals
  * Any errors or fixed set of data that will be
  * used within the system can refer to these literals
  */
export const ArchContextLiterals = {
    InvalidMove: {
        ErrorChangeView: "Unable to change to location",
        ErrorChangeViewHint: "Is the key correct?",
    }
};
/**
  * CapabilityLiterals
  * Using keys to hold the map of literals
  * that we can refer to and compose a class of
  */
export const ArchCapabilityLiterals = {
    CanZoom: "CanZoom",
    CanNetwork: "CanNetwork",
    CanJSON: "CanJSON",
};
