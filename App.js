import React from 'react';
import { View, Text, TouchableOpacity, TextInput, Image, ImageBackground } from 'react-native';

function App() {
  let img1 = require('./img/futebol.jpeg');
  let img2 = require('./img/bola.jpg');
  let img3 = require('./img/Ney.webp');
  let img4 = require('./img/Ronaldinho.webp');
  let corFundo = '#ffffff';
  let corBranca = '#ffffff';
  let corVerde = '#22c55e';
  let corCinza = '#7b90ad';
  let corCard = '#f8fafc';
  let corAzul = '#58a8f5';
  let OPCAO = 1;

  if (OPCAO == 2) {
    return (
      <View style={{ flex: 1, backgroundColor: corFundo, paddingHorizontal: 12, paddingTop: 12, paddingBottom: 10 }}>
        <View style={{ flex: 1, backgroundColor: corBranca, borderRadius: 34, paddingHorizontal: 12, paddingTop: 12, paddingBottom: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: '#a9c4eb', marginRight: 8 }} />
            <View style={{ flex: 1, height: 32, borderRadius: 16, backgroundColor: '#7ca3d8', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: corBranca, fontSize: 13 }}>Pesquisar</Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
            <TouchableOpacity style={{ height: 32, minWidth: 108, borderRadius: 16, backgroundColor: '#14b8e5', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14, flexDirection: 'row' }}>
              <Image source={require('./img/bola_icon.png')} style={{ width: 18, height: 18, resizeMode: 'contain', marginRight: 6 }} />
              <Text style={{ color: corBranca, fontWeight: '700', fontSize: 12 }}>Futebol</Text>
            </TouchableOpacity>
            <View style={{ flexDirection: 'row' }}>
              <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: corAzul, alignItems: 'center', justifyContent: 'center', marginLeft: 6 }}>
                <Image source={require('./img/icone1.png')} style={{ width: 14, height: 14, resizeMode: 'contain' }} />
              </View>
              <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: corAzul, alignItems: 'center', justifyContent: 'center', marginLeft: 6 }}>
                <Image source={require('./img/icone2.png')} style={{ width: 14, height: 14, resizeMode: 'contain' }} />
              </View>
              <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: corAzul, alignItems: 'center', justifyContent: 'center', marginLeft: 6 }}>
                <Image source={require('./img/icone3.png')} style={{ width: 14, height: 14, resizeMode: 'contain' }} />
              </View>
            </View>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, marginBottom: 6 }}>
            <Text style={{ color: corCinza, fontWeight: '700', fontSize: 16 }}>300 Results</Text>
            <Image source={require('./img/news.png')} style={{ width: 58, height: 18, resizeMode: 'contain' }} />
          </View>

          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            <Image source={img3} style={{ width: 128, height: 128, borderRadius: 18, backgroundColor: '#89d3ff' }} />
            <View style={{ flex: 1, marginLeft: 10, justifyContent: 'center' }}>
              <Text style={{ color: corCinza, fontWeight: '700', fontSize: 17 }}>Treino ofensivo</Text>
              <Text style={{ color: corCinza, fontSize: 13, lineHeight: 18, marginTop: 5 }}>Ataque com movimentação curta, posse rápida e finalização em sequência.</Text>
              <View style={{ marginTop: 12, height: 8, borderRadius: 8, backgroundColor: '#c9daec' }}>
                <View style={{ width: '58%', height: 8, borderRadius: 8, backgroundColor: corVerde }} />
              </View>
            </View>
          </View>

          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            <Image source={img1} style={{ width: 128, height: 128, borderRadius: 18, backgroundColor: '#89d3ff' }} />
            <View style={{ flex: 1, marginLeft: 10, justifyContent: 'center' }}>
              <Text style={{ color: corCinza, fontWeight: '700', fontSize: 17 }}>Jogo beneficente</Text>
              <Text style={{ color: corCinza, fontSize: 13, lineHeight: 18, marginTop: 5 }}>Partida solidária para arrecadar verba e fortalecer a equipe local.</Text>
              <View style={{ marginTop: 12, height: 8, borderRadius: 8, backgroundColor: '#c9daec' }}>
                <View style={{ width: '74%', height: 8, borderRadius: 8, backgroundColor: corVerde }} />
              </View>
            </View>
          </View>

          <View style={{ flex: 1, backgroundColor: '#ffffff', borderRadius: 18, padding: 10, justifyContent: 'space-between' }}>
            <Image source={img4} style={{ width: '100%', height: 252, borderRadius: 14 }} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
              <View style={{ width: '47%', backgroundColor: '#eef7ff', borderRadius: 12, padding: 12 }}>
                <Text style={{ color: '#0f4c75', fontWeight: '800', fontSize: 17 }}>Time titular</Text>
                <Text style={{ color: '#16324f', fontSize: 13, marginTop: 5, lineHeight: 18 }}>Treino fechado para definir o time do proximo confronto.</Text>
              </View>
              <View style={{ width: '47%', backgroundColor: '#eef7ff', borderRadius: 12, padding: 12 }}>
                <Text style={{ color: '#0f4c75', fontWeight: '800', fontSize: 17 }}>Campo central</Text>
                <Text style={{ color: '#16324f', fontSize: 13, marginTop: 5, lineHeight: 18 }}>Local da partida e ponto de encontro da torcida.</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  } else {
    return (
      <ImageBackground source={img2} style={{ flex: 1, width: '100%' }} imageStyle={{ opacity: 0.7 }}>
        <View style={{ flex: 1, width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 22, paddingTop: 24 }}>
            <Image source={require('./img/seta_esquerda.png')} style={{ width: 20, height: 20, resizeMode: 'contain' }} />
            <Image source={require('./img/lupa.png')} style={{ width: 18, height: 18, resizeMode: 'contain' }} />
          </View>

          <View style={{ flex: 1, width: '100%', marginTop: '45%', backgroundColor: corBranca, borderTopLeftRadius: 34, borderTopRightRadius: 34, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 22, justifyContent: 'space-between' }}>
            <View>
              <Text style={{ color: corCinza, fontSize: 16, fontWeight: '800', textAlign: 'center' }}>Rifa da bola oficial</Text>
              <Text style={{ color: corCinza, fontSize: 12, lineHeight: 17, textAlign: 'center', marginTop: 8 }}>Ajude o time comprando bilhetes para a nova bola do campeonato beneficente.</Text>

              <View style={{ marginTop: 24, alignSelf: 'center', width: 200, backgroundColor: '#eef2f7', borderRadius: 20, paddingVertical: 16, alignItems: 'center' }}>
                <Text style={{ color: corVerde, fontSize: 28, fontWeight: '900' }}>R$ 10,00</Text>
                <View style={{ marginTop: 6, width: 106, height: 2, backgroundColor: '#9eb4ca' }} />
              </View>

              <TextInput
                placeholder="Digite seu nome"
                placeholderTextColor="#94a3b8"
                style={{ marginTop: 22, borderWidth: 2, borderColor: '#d6e2ee', borderRadius: 16, paddingHorizontal: 14, paddingTop: 14, height: 82, color: '#0f172a', fontSize: 15, textAlignVertical: 'top' }}
                multiline={true}
              />

              <View style={{ marginTop: 14, backgroundColor: '#f8fafc', borderRadius: 16, padding: 12 }}>
                <Text style={{ color: corCinza, textAlign: 'center', fontSize: 12 }}>Toda ajuda aproxima o time da compra da nova bola.</Text>
              </View>
            </View>

            <TouchableOpacity style={{ backgroundColor: corVerde, borderRadius: 22, paddingVertical: 16, alignItems: 'center', marginHorizontal: 18 }}>
              <Text style={{ color: corBranca, fontSize: 22, fontWeight: '400', letterSpacing: 1 }}>COMPRAR</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    );
  }
}

export default App;
