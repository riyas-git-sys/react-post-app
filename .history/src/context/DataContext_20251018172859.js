import { createContext, useState, useEffect } from 'react';

const DataContext = createContext({});

export const DataProvider = ({children}) => {
    return (
        <DataContext.provider value={{

        }}>
            {children}
        </DataContext.provider>
    )
}

export default DataContext;