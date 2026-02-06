import createDataContext from './createDataContext';
import PBTapi from '../api/client'

const busRoutesReducer = (state, action)=>{
switch(action.type){
    case 'get_Route':
        return action.payload;
    default:
        return state;
}
};

const getBusRoutes = dispatch =>async () => {
    try{const response =await PBTapi.get('/busroute');
    dispatch({type:'get_Route',payload:response.data});}
    catch(error){
        console.log("Error getting bus routes",error);
    }

};


export const {Context,Provider} = createDataContext(
    busRoutesReducer,{getBusRoutes},[]
);  