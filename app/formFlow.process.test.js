const formFlow = require("./formFlow");

test('returns object with expected keys', () => {
  const result = formFlow.process();

  const keys = Object.keys(result);

  expect(keys).toEqual(['ui','state','apiCall']);
});

test('returns state provided', () => {
  const result = formFlow.process({
    "valueA": 123
  });

  expect(result).toMatchObject({
    "state":{
      "valueA": 123
    }
  })
});

