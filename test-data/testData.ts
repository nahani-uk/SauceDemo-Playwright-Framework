export const testUsers = {
    valiedUser : {
        username : 'standard_user',
        password : 'secret_sauce'
    },
    invaliedUser : {
       username : 'invalied_user',
        password : 'invalied_password' 
    },
    lockedUser : {
        username : 'locked_out_user',
        password : 'secret_sauce'
    },
    sqlInjectionUser : {
        username : `admin' OR '1'= '1`,
        password : "secret_sauce"
    },
    performanceGlitchUser :{
        username : 'performance_glitch_user',
        password : 'secret_sauce',
    }

};