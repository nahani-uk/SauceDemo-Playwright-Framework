import{test,expect, request} from '@playwright/test';

test.describe('API Testing', ()=>{

  //------------------GET Request---------------------------

test('GET -Retrive posts by id', async({request})=> {

    const response = await request.get( 'https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);
    

    const responseBody = await response.json();
    expect(responseBody.id).toBe(1);
    expect(responseBody.userId).toBe(1);
    expect(responseBody.title).toBeTruthy();
    expect(responseBody.body).toBeTruthy();

});

//------------------POST Request----------------------------

test('POST -Write posts', async({request})=>{
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', 
        {
  
  data:{
    title: 'API testing : playwright',
    body: 'Learning API automation',
    userId: 1,
  }
  
  }
);
expect(response.status()).toBe(201);

const responseBody = await response.json();

expect(responseBody.id).toBeTruthy();
expect(responseBody.userId).toBe(1);
expect(responseBody.title).toBe('API testing : playwright');
expect(responseBody.body).toBe('Learning API automation');

});

//-------------------PUT Request-----------------

test('PUT- update entire record', async({request})=>{
  const Response = await request.put('https://jsonplaceholder.typicode.com/posts/1',
    {
      data:{
        id:1, 
        userId: 1,
        title: 'API testing : playwright title updated',
        body: 'Learning API automation :response body updated',
        
      }
    }

   );
     
   expect(Response.status()).toBe(200);

    const responseBody = await Response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.userId).toBe(1);
    expect(responseBody.title).toBe('API testing : playwright title updated');
    expect(responseBody.body).toBe('Learning API automation :response body updated');

  }
);

//--------------------PATCH Request------------------

test('PATCH -Partically update the post', async({request})=>{
        const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1',
          {
            data:{
              title: 'API testing : playwright title updated with PATCH',
            }
          }
        );
        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.id).toBe(1);
        expect(responseBody.title).toBe('API testing : playwright title updated with PATCH');
});
 
//-------------DELETE Request------------------------------

test('DELETE - remove the post', async({request})=>{
  const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
 
  expect(response.status()).toBe(200);
});

//-------------NEGATIVE API Test----------------------------

test('Verify response for a unavailable post', async({request})=>{
const response = await request.get('https://jsonplaceholder.typicode.com/posts/9999');

expect(response.status()).toBe(404);
})

})