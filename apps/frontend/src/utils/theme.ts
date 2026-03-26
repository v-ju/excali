    export const strokePalette = {
  light: {
    s1: "#1e1e1e",
    s2: "#e03132",
    s3: "#2f9e44",
    s4: "#1a71c2",
    s5: "#f08c01"
  },
  dark: {
    s1: "#d3d3d3",
    s2: "#ff7977",
    s3: "#308e40",
    s4: "#5799df",
    s5: "#af5900"
  }
} as const

export const canvasPalette = {
    light: {
        c1:  "#ffffff",
        c2: "#f8f9fa",
        c3: "#f5faff",
        c4: "#fffce8",
        c5: "#fdf8f6"
    },
   dark: {
        c1:"#121212",
        c2: "#13171b",
        c3: "#191604",
        c4: "#0b0c30",
        c5: "#0b0e78",
    }
}

export const fillColorPalette = {
    light: {
        c1: null,
        c2: "#ffc9c9",
        c3: "#b3f2bb",
        c4: "#a5d8ff",
        c5: "#ffec9a"
    },
    dark: {
        c1:  null,
        c2: "#5a2d2d",
        c3: "#003705",
        c4: "#0e3f5f",
        c5: "#342400"
    }
}
export const lightTheme = {
    canvas: {
        c1:  canvasPalette.light.c1,
        c2: canvasPalette.light.c2,
        c3: canvasPalette.light.c3,
        c4: canvasPalette.light.c4,
        c5: canvasPalette.light.c5
    },
    stroke: {
        s1: strokePalette.light.s1,
        s2: strokePalette.light.s2,
        s3: strokePalette.light.s3,
        s4: strokePalette.light.s4,
        s5: strokePalette.light.s5
    }
} as const

export const darkTheme = {
    canvas: {
        c1:  canvasPalette.dark.c1,
        c2: canvasPalette.dark.c2,
        c3: canvasPalette.dark.c3,
        c4: canvasPalette.dark.c4,
        c5: canvasPalette.dark.c5
    },
    stroke: {
        s1: strokePalette.dark.s1,
        s2: strokePalette.dark.s2,
        s3: strokePalette.dark.s3,
        s4: strokePalette.dark.s4,
        s5: strokePalette.dark.s5
    }
} as const

export const strokeWidth = {
    thin: 0.5,
    med: 1, 
    thick: 1.5
} as const

export const fill = {
    hachure:"hachure" , 
    crosshatch: "crosshatch",
    fill: "fill",
} as const

export const strokeStyle = {
    solid: "solid" ,
    dashed: "dashed",
    dotted: "dotted"
} as const

export const sloppiness = {
    light: 0.1,
    med: 1,
    thick: 1.5
} as const

export const themes = {
    light: lightTheme,
    dark: darkTheme
} as const  

export const newPalette = {
    
} as const