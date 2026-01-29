import { createNavigationContainerRef } from "@react-navigation/native";

export type RootStackParamList={
 Todos:undefined;
 AddTodos:undefined
}

export const navigationRef=createNavigationContainerRef<RootStackParamList>();

export function navigate< T extends keyof RootStackParamList>(
    name:T,
   params?: RootStackParamList[T]
){

  if(navigationRef.isReady()){
    navigationRef.navigate(name,params);
  }

}


export function goBack(){
    if(navigationRef.isReady() && navigationRef.canGoBack){
        navigationRef.goBack()
    }
}