describe("HW_4 HTTP tests", ()=>{

    it("TC01_Prompts the user for authorization using HTTP Basic Auth", ()=>{

        const rq={
            method: "GET",
            url: "https://httpbin.org/basic-auth/test2/pwd123456",
            auth:{
                username: "test2",
                password: "pwd123456"
            },

            failOnStatusCode: false
        }

        cy.request(rq).then((response) => {

            cy.log('response headers ::::::',JSON.stringify(response.headers))
            cy.log('response body ::::::',JSON.stringify(response.body))
            cy.log('response duration ::::::',JSON.stringify(response.duration))
            assert.equal(response.status, 200)
            expect(response.body.authenticated).to.be.true

        })

    })
    it("TC_02 Get Request", ()=>{

        const rq={

            method: "GET",
            url: "https://httpbin.org/get",

            failOnStatuusCode: false
        }

        cy.request(rq).then((response)=>{

            cy.log("response body:::::::", JSON.stringify(response.body))

        })
    })

    it("TC_03 Patch Request", ()=>{

        const rq={

            method: "PATCH",
            url: "https://httpbin.org/patch",

            failOnStatusCode: false

        }

        cy.request(rq).then((response)=>{

            expect(response.status).to.eq(200)

        })
    })
    it("TC_04 User Agent", ()=>{

        const rq={
            method:"GET",
            url: "https://httpbin.org/user-agent",
            headers:{
                'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36'
            },
            failOnStatusCode: false

        }

        cy.request(rq).then((response)=>{
            
            cy.log("response body:::::::", JSON.stringify(response.body))
            expect(response.body['user-agent']).to.eq('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36')
        
        })   
    })

    it("TC_05 Headers", ()=>{

        const rq={
            method: "GET",
            url: "https://httpbin.org/headers",
            headers: {
                'content-type': 'application/json'
            },

            failOnStatusCode: false

        }

        cy.request(rq).then((response)=>{

            cy.log("rsponse headers :::::", JSON.stringify(response.headers))
            expect(response.headers['content-type']).to.eq('application/json')

        })

    })

    it("TC_06 post headers",()=>{

        const rq={
            method: "POST",
            url: "https://httpbin.org/response-headers?freeform=",
            qs: {
                'freeform': 'QA test'
            },

            failOnStatusCode: false
        }

        cy.request(rq).then((response)=>{

            cy.log("reponse headers::::", JSON.stringify(response.headers))
            expect(response.headers['freeform']).to.eq('QA test')

        })

        

    })
    it("TC_07 Delete freeform",()=>{

        const rq={
            method: "DELETE",
            url: "https://httpbin.org/anything",
            
        }

        cy.request(rq).then((response)=>{

            cy.log("response headers:::::", JSON.stringify(response.headers))
            cy.log("response body:::::", JSON.stringify(response.body))



        })

    })

    it("TC_08 body request", ()=>{

        const body={
            text: "Merhaba"
        }

        const rq={
            method: "POST",
            url: "https://httpbin.org/post",
            body: body,

            failOnStatusCode: false
        }

        cy.request(rq).then((response)=>{
            cy.log("response body ::::::", JSON.stringify(response.body))
            cy.log("response duration:",response.duration)
            assert.equal(response.status,200)
            expect(response.body.json.text).to.eq('Merhaba')
            expect(response.body.url).to.eq("https://httpbin.org/post")
            expect(response.duration).to.be.lessThan(250)
        })

    })

    function getRandomInt(max) {
    return Math.floor(Math.random() * max);
    }
    

    it("TC_09 random ID",()=>{

        for(let i=1; i<=10; i++){
            const randomID = getRandomInt(10000000)
            const randomText = Math.random().toString(36).substring(7)
            const randomUser = "User_" + randomText;
            const rq={
                method: "POST",
                url: "https://httpbin.org/post",
                qs:{
                    id: randomID,
                    username: randomUser,
                    status: "passive"
                },

                failOnStatusCode: false
            }

            cy.request(rq).then((response)=>{
                cy.log("response body::::", JSON.stringify(response.body))
            })
        }
    })

    it("TC_10 patch metod",()=>{

        const rq={
            method: "Patch",
            url: "https://httpbin.org/patch",
            qs:{
                id: "6526821",
                username: "User_3k51rm",
                status: "active"
            },
            failOnStatusCode:false
        }

        cy.request(rq).then((response)=>{
            cy.log("response body:::::", JSON.stringify(response.body))
        })

    })
})