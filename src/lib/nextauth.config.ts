import {NextAuthOptions} from "next-auth"
import Credentials from "next-auth/providers/credentials"

export const nextAuthConfig : NextAuthOptions ={
  providers:[
    Credentials({

      name: "Buytique",

      credentials :{
        email :{},
        password:{}
      },

      async authorize(credentials) {
        if (!credentials) return null

        const res = await fetch(
          process.env.NEXT_PUBLIC_BASE_URL + "/api/v1/auth/signin",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(credentials),
          }
        )

        const result = await res.json()

        if (result.message === "success") {
          return {
            id: result.user._id,
            name: result.user.name,
            email: result.user.email,
            realToken: result.token, 
          }
        }

        return null
      },
    }),
    
  ],


  callbacks:{
    jwt(params) {

      if(params.user){
        params.token.realToken = params.user.realToken
      }
      


      return params.token
    },


    session(params) {
      


      return params.session
    },
  },

  pages:{
    signIn :"/login"
  },
}