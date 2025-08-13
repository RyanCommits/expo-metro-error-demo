const t = require("@babel/types");
const parser = require("@babel/parser");

function myCustomPlugin() {
  let demoCode = "demoFunction = function() {var RN = require('react-native')}";
  let demoAST = parser.parseExpression(demoCode, {});
  return {
    visitor: {
      ClassDeclaration: function ClassDeclaration(path) {
        if (!path.node || !path.node.id || !path.node.id.name || path.node.id.name !== 'Pressability') {
          return;
        }
        
        if (!path.node.body || !path.node.body.body || !path.node.body.body || !path.node.body.body.length) {
          return;
        }
        let bodyArray = path.node.body.body;
        
        path.traverse({
          ClassMethod: function ClassMethod(classMethodPath) {
            if (classMethodPath.node.key && classMethodPath.node.key.name == '_performTransitionSideEffects') {
              bodyArray.push(t.classMethod('method', t.identifier('demoFunction'), demoAST.right.params, demoAST.right.body, false, false));
            }
          }
        });
      },
    }
  };
}

module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [myCustomPlugin],
  };
};
