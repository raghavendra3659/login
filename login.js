function login(){
        var email = 'bobby@gmail.com';
        var password = 123456778;
        if(email.length>0 && password.length>9){
            console.log('login successfully');
        }else{
            console.log('login fail')
        }
}

login();
