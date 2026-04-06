describe("API testing-assertion", ()=>{

    it("TC01_GET istegi-assertion", ()=>{
    const rq={
        method: 'POST',
        url: "https://httpbin.org/post",

        body:{
            name: "Mrs.",
            role: "QA",
            age: 30
        },

        failOnStatusCode: false
    }
        cy.request(rq).then((response)=>{

            //Status code assertion
            assert.equal(response.status,200);
            expect(response.status).to.eq(200);
            //assert.equal(response.body.headers.Accept, "application/json");
            cy.log("response body:::::::", JSON.stringify(response.body));
            assert.equal(response.body.json.name, "Mrs.");
            assert.equal(response.body.json.role, "QA");
            assert.equal(response.body.json.age, 30);
            assert.equal(response.body.url, "https://httpbin.org/post");

            expect(response.body.json).to.deep.eq({
            name: "Mrs.",
            role: "QA",
            age: 30
             });

            expect(response.headers['content-type']).to.eq('application/json');
            expect(response.headers['content-type']).to.include('application/json');
            expect(response.duration).to.be.lessThan(300)

        })

        

    })
})