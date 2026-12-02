(function () {
  const items = window.ITEMS;
  const slots = window.AVATAR_SLOTS;
  const ink = '#3B2615', light = '#F6F6F6', gold = '#FFD45C';
  const fairSkin = '#FFD0B5';
  const redHair = { D: '#591025', R: '#B71735', H: '#F24B57' };
  // 正面素材縮繪到共用的 16×16 像素格，空格保留透明。
  const fairHead = [
    '  ######  ',
    ' #SSSSSS# ',
    ' #SSSSSS# ',
    '#SSSSSSSS#',
    '#SSSSSSSS#',
    ' #SSSSSS# ',
    '  ######  '
  ];
  const redFringe = [
    '   D H    ',
    '  DHRHHD  ',
    ' DRRHHRRHD',
    'DHR D HRH ',
    ' H      R '
  ];
  const itemById = new Map(items.map(item => [item.id, item]));
  // 原始 128×128 素材的非透明像素，每段記錄列、起點、長度及 RGBA。
  const bodyPixels =
    'HToMEwcN/xQGDf8TBgz/FAYN/xQGDP8UBg3/EwUM/xMFDP8UBQv/EwYM/xQGDP8TBgz/HjYUEgcK/wAAAP8SBw3/FwkO/yMb' +
    'F/8kHBj/IhsX/yEbF/8hGhf/IhsY/yEbF/8eGBX/HhkW/yAaF/8jHBn/IxwZ/xoJDv8TBw3/FggO/wAAAP8fNBgAAAD/AAAA' +
    '/wAAAP8AAAD/FwYO/xQIC//70Lr//My0//zMtf/8y7T//cu0//3Ntv/8zLX/+8u0//zLtP/8y7X//My1//zKtP8RCQv/GgcP' +
    '/xIGCv8AAAD/AAAA/wAAAP8gMxoAAAD/AAAA/xgJEP/80bf//Muz//zLtP/8zLX//My1//zNtv/7y7T//My1//zLs//8zLT/' +
    '/c21//vKs//8zLT//My1//vLtf/7yrX//c23//zMtf/9yrL/+8y0/xgIDv8AAAD/AAAA/yEyHAAAAP8AAAD/+cy2//vUwP/8' +
    'zLb//cy0//zMtP/9zLX/+8y0//zNtf/7y7P//My0//vLsv/8y7T/+8uz//zMs//8y7T//My0//zNtf/8zLb//Myz//vMtP/8' +
    'zLX//My1//zSwP/6ybP/EQUJ/wAAAP8iMR4AAAD/AAAA//rSvP/7y7T/+8uz//zMtf/8zLT/+8yz//zLs//7zLT/+8uz//zM' +
    'tP/7y7L//Muz//zLs//7y7L//Myz//zMtP/8zLT//Mu0//zNtP/8zLX/+8y0//vMtf/8zbb//M21//zMtf/7z7r/AAAA/wAA' +
    'AP8jMCARBQz/AAAA//vPtv/8zLT//My0//vKs//7y7X/+8yz//3MtP/8zLT/+8uz//zLs//7y7P//Muz//zLs//8zLP/+8y0' +
    '//vLsv/7zLP//M21//zMtf/7zLT//c62//zNtf/8zbX//c63//vNtf/8zbb//c23//zVvf8UBw3/EQUL/yQvIhYID/8YCQ//' +
    'EwcL//zMtP/8zLP//Muy//zMtP/7y7P//Mu0//zLs//7y7T/+8uz//zLtP/7zLT/+8uz//zMs//8zLT/+8uz//vMtP/8zLX/' +
    '+8y1//3Ntv/9zrX//My1//3Otv/9zbX//My0//vMtv/8zbf//M22//zLtv8NBQr/FwgP/xYHDf8lLyIQBQr/EgcM//zIsP/9' +
    'zbX/+8uy//vLsv/8y7P//Muz//zMs//7y7P//Muz//zMtP/8zLP//My0//zMtP/7y7P//My0//zNtf/8zbT/+8y0//zMtf/8' +
    'zbT/+8y0//zNtf/8zLX//Mu0//vMtf/8zLX//My1//vMtv/9zrj//Mqz/woECP8RBgv/Ji4kFwgO/xwJEf8eCxL/+8y1//zL' +
    's//7zLP//Myz//zMtP/8y7P//My0//vLs//8y7P//Muz//vMs//7y7P//My0//zMtP/8zLT//My0//vNtf/7zLT/+8y0//3N' +
    'tf/7zbX/+820//zMtP/8zbT/+8y0//zMtf/7zLT//M21//vMtf/8zbb/FAcN/xwIEP8YCA//Jy4kFQcN/wAAAP/8zrb//My0' +
    '//vLs//9zLT//Myz//vMs//7y7P//Myz//zMtP/8zLP//Muz//vNs//7zLP//Myz//3Ms//7zLT//M21//vMs//8y7T//My0' +
    '//zMtP/7zLX/+8y1//vMtP/8zLX/+8u0//zLs//8zLX/+8y1//vNtv/7zLb//M64/wAAAP8VBg3/KC4kAAAA/wAAAP/8y7P/' +
    '/My1//vMtP/7y7P//Muz//3Ntf/8zLX//My0//vMtP/8zbX//M21//vMtP/8zLT/+8uz//3MtP/7y7T/+8uz//zMtP/8zLT/' +
    '/My0//vMtP/8zLT//My1//3Mtf/7zLT//My0//zNtf/8zLT/+8y0//zNtv/7zLX//Mu0/wAAAP8SBgz/KS0mAAAA/wAAAP/l' +
    'vaX//My0//vMs//8y7P/+8u1//vMs//8zLT//My0//vNtP/8zLX//My0//vMtP/9zbX//Myz//zMtP/7y7P/+8y0//vMs//8' +
    'zLT//Mu0//zMs//8y7P//Muz//vLtP/8zLT//My0//vMtP/7zLX//My0//zNtP/8zbT/+8y0//vMtf/uwaz/AAAA/xcHDv8q' +
    'LSYAAAD/AAAA//zNtv/8y7P//Mu0//vMs//7zLT/+821//zMtP/8zLX/+8u0//zMtf/8zLT/+8uz//vLs//8zLP//My0//zM' +
    'tP/8zLT//My2//zMtP/7y7T//My0//zMtP/8zLT/+8y1//zMtP/7y7T//Mu0//zNtf/8zbX/+821//zMtP/8zLX//My2//zM' +
    'tv8AAAD/EwUM/yssKAAAAP8VBg3//c62//vMtP/7y7P/+8u0//zMtP/8zbX//My0//vMtP/8zLT//Muz//zMtf/8zbX//My1' +
    '//zMtP/7zLT//Mu0//vLs//8zLT//My0//vLs//7y7P//My0//zMtP/7zLT//My0//vMtP/7zLT//My1//vMtP/8zLT/+820' +
    '//vMtP/7zLX/+820//zNtf/4ybT/FgcO/wAAAP8sLCgAAAD/FQYM//vMs//8zLT/+sqy//zMs//7y7P//Myz//zMtP/8zbX/' +
    '/Muz//vLtP/7zLX//My0//zMtP/8zbT//Muz//zMs//7y7P//Mu0//zMtP/8zLT//Muz//vMtP/7y7P/+8y0//zNtf/8zLT/' +
    '/My0//zMtP/7zLT//My1//zNtP/8zbX/+8y0//zMtP/7zLP/+cy3/xYHDv8AAAD/LSwoAAAA/xUHDf/7zbX/+8yz//zMs//7' +
    'zLP//My0//vNtf/7y7T//My0//zMtP/8y7P/+8u0//vMtf/7zLT//My0//zMtf/8zLX/+8yz//vLs//7zLP/+8uz//rLsv/8' +
    'zLP/+8y0//zLs//7y7T//My0//zMtP/7zLP/+8y0//vLtP/6y7P//Myz//vLtP/7y7P/+8y0//jMtv8VBw7/AAAA/y4sKAAA' +
    'AP8AAAD/+8uz//zMs//7zLP//My0//zMtP/8zLT//My0//vMtP/8y7P//Myz//vLtP/8zLX//My0//zMtf/8zLX//Mu0//vL' +
    's//8zLT/+8uz//vMs//8zLP/+8y1//vLs//7y7T//My0//zMtP/8y7T/+8u0//zLtP/7ybP/+8u0//vLtP/8zLT//M21//zN' +
    'tP/5zLX/FQcN/wAAAP8vLCgAAAD/AAAA//zLs//8y7P//Myz//vLs//8y7P//Myz//vMtP/7y7P/+8uz//zLtP/8zLX/+8y0' +
    '//vMtP/7zLT/+8yz//zMtP/7y7P/+8uy//zMtP/7zLT/+8y0//zNtf/8zLX//My0//vMs//8zLT/+8yz//zMs//7zLT//My0' +
    '//vMtf/9zLT//M21//vMtP/8zLT/+M23/xUHDf8AAAD/MCwoAAAA/wAAAP/8zbT//Mqz//zMtP/8y7T//Muz//vLs//8zLT/' +
    '/c21//zMtP/7y7P/+8u0//zMtf/8zLX//Mu0//vMtP/7yrL//Muy//vLs//7y7P/+8uz//vLtP/8zLT//M20//zMtP/8zLT/' +
    '/My1//zMtP/7y7T//M21//zNtf/7zbX/+8y1//zNtf/8zbX//M22//jMt/8XCA//AAAA/zEsKAAAAP8AAAD/+smw//vMtP/8' +
    'y7L//Muz//zMtP/8zLP//M21//vMtP/7y7P/+8u0//vMtP/7zLT//My0//vMs//7y7P/+8u0//zLs//8zLT//Muz//zMs//8' +
    'zLT//My0//3NtP/8zbX//My1//vMtP/7y7T//My0//zMtP/8zbb/+8y0//zNtf/8zLT//M21//zOtv/4yLP/GAgP/wAAAP8y' +
    'LCgAAAD/EwYM/wAAAP/7y7P/+8uz//zMtf/8zLT//My0//zNtf/7y7P//My0//vMtP/8zbT//My0//vLtP/7y7X/+8u0//zL' +
    's//7zLP//Myz//vLs//8zLT/+8u0//zMtP/7zLT//Mu0//zMtf/8zLX//My0//vMtP/9zbb//M21//zNtf/8zbX//My2//zN' +
    'tf/8zLT/+M+8/xIGDP8AAAD/My0mFQcO/xYJEP/WsZ///My1//vLtP/8zLX//My1//zNtf/7zLT//Mu0//vMtP/8zLT//My0' +
    '//vMtf/6zLP/+8u0//vLtP/8y7T/+8y0//zMs//8y7P//My0//vLs//8zLT//My1//vLtP/8zLT/+8y1//zNtf/8zLX/+8y0' +
    '//zNtf/7zLX/+8y1//vMtP/2zrn/EQQL/wAAAP80LiQTBgz/3b6t//vKsv/8y7T//My1//zNtf/8zbT/+8uz//vLs//7y7T/' +
    '+8yz//vLs//7y7P//My1//zMs//8zLP//Muz//vLtP/7zLP//My0//zMtP/9zbX/+8y0//3Ntf/8zLX/+8y0//zMtP/8zLX/' +
    '/c21//zNtf/7y7T//M22//vLtf/7zLX/9c65/xQGDP81LCgaCRH/EQYK/xYHDv/Vs6H/+8uz//zMtf/8zLX//My1//zNtv/6' +
    'yrP/+8uz//zMs//8zLT//My0//vLtP/7zbT/+8uz//vLs//7y7L//Myz//zLs//7zLT//My0//3NtP/9zbX//My1//vMtP/8' +
    'zLT/+8u0//vMtP/7zLT/+8y1//vLtP/7zLb/+8u1//zNtv/zxbD/FgYN/xIGC/8hERb/NisqDAMH/xsIEv83Kyb/Oi0p/zAf' +
    'HP+nd2r/+8y1//zLtf/8zbb/+8y1//vLtP/7y7P/+8u0//zMtP/7zLT//My1//zMtf/8zLT/+8y1//zLs//8zLT//cy0//zN' +
    'tf/8zLT//M21//zNtf/7zLT//My0//zMtP/8zLX//Muz//zMtP/7zLT/+8y1//vLtf/8zbf/qYJ0/zIhH/8xJSP/Nykk/xkI' +
    'EP8bCxL/NysqDwUK/21WS//8zLb/+8my/9+kkP/Acmb/+8qz//vKs//7zLT/+8y0//zMtf/7zbX//My0//zNtP/8zbX//My1' +
    '//vNtf/8zLX//Mu0//3NtP/8zbb//My1//zNtf/7zLT/+820//vNtP/8zLT/+8y1//zMtP/7zLT//M21//vMtP/7zLT/+8y2' +
    '//vMtf/7zLf/vnBl/9aTgf/8yrH//M64/2ZOSP8NBQj/OCosFQYN/xUIDf/8y7P//Mu1/8FxZP/AcmX/vW9j//vKsf/8zbb/' +
    '/Mu0//zMtf/8zLX//M22//zLtP/7zbX//M21//vNtP/8zLX//M21//zNtf/7zLT//My0//zNtv/7zLX//cy2//zMtP/8zLT/' +
    '/Muz//zLtP/8zLT//My0//zNtf/7zLX//M22//vNtf/8zrf//M21/75uY/++c2j/wHJp//zKs//6ybH/HggS/xUGDf85KiwW' +
    'Bw3/DAYH//zMtf/7y7X/3JeE/9GGc/++bWD/vGtg//vMtf/8y7P//Mu1//zMtf/7y7P/+8y0//vMtf/8zbX//My2//zNtP/8' +
    'zLT//Mu0//zNtf/7zbX//My1//vNtf/7zLT//Mu0//zLtP/7zLT//M20//vMtf/8zbT//My1//zNtf/9zrX//864//vPuf+9' +
    'b2T/vGtf/82Ccf/foY3//c22//vLtP8VCA3/FAYN/zoqLBQHDf8SCAr//My1//zKs//8yLH/1op0/9OPe/+9bmH//M63//vK' +
    'sf/7y7T/+8y0//vLtP/8zLT//M21//zNtf/8zbX/+8u0//zMtP/8zLT/+821//zMtP/7zLT/+8y0//vMtP/8zLT//Myz//zM' +
    'tf/8zbT/+8y0//zMtP/8zLT//M22//3Otv/8zLX//M64/7xuYv/UkXz/2I56//zIr//8y7P/+smy/xYIDf8WBw7/OysqFQgN' +
    '//fKsv/7y7P/+8uz//S8pP/prpr/vGpf//zKsv/8zLT//My1//zMtf/7y7T//Muz//zMtP/7zLT/+8y0//vMtP/8zLX/+8y0' +
    '//vLs//7zLT//Mu0//zMtf/8zLT/+8y0//zMtP/7zLX//c21//zMtf/8zLT//My0//zNtf/8zbX//M22//zOt/+9b2P/66yY' +
    '//G6pP/7ybL//My0//bDqv8ZCA//PCsqGgsS/xEHC//5y7P/+8u0//vMtv/8yLH/9sSr/xUIDP/5zbb/+8y2//zMtP/8zLT/' +
    '+8y1//vMs//8zLT/+8y1//vMs//7y7P/+8y0//vMtP/8zLT/+8yz//zMtf/8zLT//My1//3Ntf/8zbT/+8y0//zMtP/8zLT/' +
    '/M22//zNtf/6zLX//9bA/xcJEP/3waf/+824//vLtP/6yrL/+cu1/yAHEv8UBwz/PSwoEAQK/x4KFP/5zLb/+cy2//rGrv/0' +
    'yrj/FAYM//nTwP/7yrH//Muz//vLtf/7zLT//M2z//vMs//8zLT//Mu0//vMs//8zLP//My0//vLs//7zLP/+8uz//zMtf/7' +
    'zLP//My0//zMtf/8zbT/+8y0//3Ntv/8zbX//My0//vLsv//2sf/FQgO//LPvv/5xav/+cu1//rHsP8aCBH/IxAX/z4tJhoI' +
    'Ef8VBw3/FQYN/xgIDv8VBw3/FwcO/wAAAP/8y7b//My2//zLs//7zLX//My0//zMtP/8zLT/+8yz//vMtP/7zLT/+8u0//zM' +
    'tP/7zLT/+8y1//3Ntf/8zLT//My0//zNtv/8zbX//M21//3Ntv/8y7b//c23//zNt/8AAAD/FQYN/xgIDv8UBwz/FQgN/xUH' +
    'Df8bCA//Py4DAAAA/wAAAP8AAAD/PzIcEgYL/xQHDf8AAAD/+9G7//vLs//8zLb/+8y0//3NtP/8zLT//M21//vMtP/8zbX/' +
    '+8uz//vMtP/7zLT//My0//vMtP/8zLT//My0//zMtf/7y7P//My1//zNtv/7y7P/+9C8/wAAAP8VBw7/EQYL/z9PAwAAAP8A' +
    'AAD/AAAA/0A0GBoJEP8AAAD/+8+4//zMtf/7y7T//M20//zNtf/8zbb//M21//zNtv/8zLX//My1//zNtP/7zLT//Mu0//zM' +
    'tf/8zbX//My1//zLtP/8zrj/+8uz//rNtv8bEhL/GwgQ/0E1FhQHDf8cCBH/EgUK/8aejf/7z7n//Mu0//zJsf/8zbX/+8yz' +
    '//zNt//7y7T/+sq0//vMtf/7y7P//M64//zKsf/7zLT/+864/zgtKf8SBQr/HQgR/xIGC/9CNxIAAAD/GgcP/xAHCv8WBg3/' +
    'GwcR/yQTEv/AcGX/vGlg/75tYv+9bmT/vW1i/8F0af8SCAz/EwcM/xcGDv8ZBg7/EwgM/wAAAP9DOwoUBQz/JxUX/7ttYf+9' +
    'bmT/umxh/7xuY/++bmL/vXFl/xAEC/8WBw7/RDsKEgUL/zUhIP/NhHD/z4t3/86IdP/QiXX/0o56/86Gcv8aChH/EAUK/0U3' +
    'EgAAAP8PBAn/GggQ/xEFC/8cChP/PzAv/+u1n//pq5L/66+Y/+qwmf/qrZP/67Sf/yMZHf8ZCBD/GQkQ/xgHD/8AAAD/AAAA' +
    '/0Y2FAAAAP8AAAD/8cKu/2JVWv/27u//8uLm/2pfZP/5yrL//M23//vMtf/7zLb/+s22//nNtP9vY2r/8eLl/+HT1/9iUVv/' +
    '7MOu/wAAAP8AAAD/RzUWAAAA/wAAAP/81MD/+sqz/2ZXXv/z5Of/8+bo//fs7v9pW2H/9s27//bPu//2yLP/9tPA/2VVXP/0' +
    '6ev/8uXo/+LU2f9lU13/+8qz//vSwP8AAAD/AAAA/0g0GAAAAP8AAAD/+siv//zLtP/7zbb/ZVZe//Tm6P/y5ef/8uTn//Hl' +
    '5/9lVV3/a1pi/21cZf9nVmD/8+jp//Hi5f/y5Ob/4tTZ/2pbY//8zLb/+8u1//vDq/8AAAD/AAAA/0k0GAAAAP/2yLD/+8mx' +
    '//zLtf/6yrP/al1j//fs7f/x5eb/8ePm//Hj5v/y5Of/8ePm//Hk5//y5Of/8ePm//Hk5v/x4uX/5tve/2tdZf/7ybL/+8mz' +
    '//zKtP/2yrT/AAAA/0ozGhoIEP8EAQL/+8y2//vLtf/8y7T/+8qy/3BhaP/y5ef/8uPl//Lk5v/y5Ob/8uXm//Hj5v/x5Ob/' +
    '8uTn//Hj5v/x4+b/8uTm/+XZ3f9kVV7/+8qy//vMtv/7zbb/+su1/xEIC/8AAAD/SzMaDwYG//bOuv/7y7T/+8u1//vMtf/7' +
    'zLj/Z1df//Li5f/x5Ob/8uXn//Lk5v/x4+f/8uTn//Lk5v/y5Of/8uXn//Pl6P/y5ef/4NHX/2hYYP/7z7r/+8y1//vKs//8' +
    'y7T/9cy6/xIIDP9MMhwTBgz/FwoK//zKtP/7yrT//M22//zKs/9nQj7/aV1j//Xr7f/x5ef/8uTn//Hj5v/y5eb/8uTm//Lk' +
    '5v/z5Of/8+Xn//Ll5//y5Ob/5tve/3Jma/+PYFr/+siw//vLtP/8yrT/+8my/x0KE/8UBgz/TTEeEAUK/xgJEP/6zbj/+8y1' +
    '//zMtf/7zbf/6rOg/xAFCv9BNTn/8eXo//Hk5//x5OX/8uTm//Lk5v/y5Ob/8ePm//Lk5v/z5ef/8uTn//Ll5//y5ef/jYGG' +
    '/w0FCP/6xq7/+8y1//vLtf/8zrf/+dHA/xwJEf8NAwf/TjAfGw0R/xMGDP/3zrj//Mu0//vLtf/8zLb/+syz/xYFDf8MAQT/' +
    '5Nfb//Hj5v/w4uX/8+Tn//Hk5v/y5Ob/8+Tn//Lk5//y5Of/8+Xn//Pl6P/y5Of/8uTn/5CCif8ZCBD/3ZWB//vKs//7y7T/' +
    '+8u0//vMtf/6x6z/FwcO/08wIBQIDP8WBw7/+8my//vMtf/8zbX//My0//vIsf8XBg3/AQEB/9fHzv/Zy9H/8ePm//Lk5v/x' +
    '5OX/8ePm//Lk5v/x5Ob/8uXm//Lk5v/x4+X/59nd/9jI0P+aipP/EwYM/xMKDP/8zLT/+821//vMtP/7y7T/+su0/xgID/8A' +
    'AAD/UC8iGAgQ/xwKEv/60b7//M22//vLtf/7zLX//M64/92bh/8YBw3/CwED/+nZ3v/Yx87/18nQ/+7g4//y4+b/8ePl//Lj' +
    '5v/x4+X/8uTm//Pl6P/i0dX/2MbO/9jIz//p2t7/Hxkc/xwKE//zuaH/+8uz//3MtP/8y7T/+822//rIs/8YCA//GgoP/1Eu' +
    'JBwKE/8MBAj/Ew0M//zJs//7zLX//M21//rKs//7yLL/FQkM/xMGDP8CAQL/7d/k//Ln6f/czdP/4dLX/9/S1//w4+X/8eLk' +
    '//Lj5v/x4+X/3M7T/9/S1//u4uL/7+Di/+va4P8iHB7/FgcO/8J/a//8y7L//Mu0//vNtP/6yrP/+sq1/w8MCv8LAwf/EwQM' +
    '/1ItJhIFDf8QBgv/BwIF//zIsP/8zLX//Mu0//3KtP/7y7T/67mm/xoJEf8bCRD/z73E/9nM0f/m1Nj/6dzf//Di5f/w4uX/' +
    '8OLk//Lk5f/x4+b/8eTl//Hj5f/x4+X/5tjd/+jc3//Yys//Hxgc/xgHDv8UBw3/88Ks//vKs//7y7P//Mu0//vLtP/6yLH/' +
    'FAUM/w4FCP8eDRX/Uy0mHAkR/xcQEP/8y7P/+8yz//zNtf/8y7T/+822/92ahf8LAgj/FQcO/wsKCv/x4uX/8+fq//Dg4//y' +
    '5ej/28zT/9jI0P/YydD/2MjP/9jIz//Yyc//2cnQ/9rM0f/u3uH/8OLk//Pn6v/x5Of/FAgN/xQHDf8yIR7/3pmF//zMtP/8' +
    'zLT/+8u1//zLtf/7yrT/FQ8O/xIGCv9ULSYWBw7//Myz//zMtv/9zLX/+8y0//zLtP/7y7T/umtd/xsIEP8WBg3/GAkO/+DU' +
    '2v/w4OT/8eTm//Pn6f/x4+b/8ePm//Pl5//y5Of/8uTn//Hj5v/y5Ob/8ePl//Hl5//y5ef/8eLl/+Pb3/8TBwz/FAYN/xwM' +
    'FP/Je2v//Mqz//vLtP/7zLT//M21//vLtP/9y7T/GQcP/1UsKBcHDf8WCA7//Mu0//vLtP/8zbX/+suy//zNtv/7zbj/+8u1' +
    '/w4GCf8TBgz/HQkR/2lYYf9qW2L/5tve/+XU2f/v3eD/8OHk//Hk5v/w4uX/8OLl//Dh5P/x4uX/79/i/+LW2v/k1Nf/a11k' +
    '/2RVXP8cChL/FgcO/yYeG//6zLb//M22//zNtf/8zbX/+8y1//zLtP/7zLX/FwcO/wAAAP9WLCgWBg3/EwgO//vKsv/8zbX/' +
    '/Myz//zMtf/7zrj/+863//zMtP8PBQn/FAcN/6aSm//Ftr3/x7jA/2teZv9iU1v/ZFVd/2dZX/9jVFz/ZVde/2ZYX/9mV1//' +
    'Y1Ra/2VWXf9fUVj/W05U/8S1vP/AsLj/opOb/xkJD/8lHRr//Mu0//vQuv/7z7j//M22//vMtP/8zLb/+8u1/xIFC/8YCA//' +
    'VywoEgUL/xkJEf/8zbX/+8u0//zLs//7ybH/wXRp//7Yw//7x63/FQkO/xkJD/+ei5X/o5Oc/8e5wP/Ftbz/xre+/8a2vv/F' +
    'tb3/xra9/8W1vP/Ftr3/xra+/8a2vf/FtLz/xLO7/8W2vf/Csrr/nIyX/52PmP8UBg3/JR4b//vJsf/8zbj/wnpu//zLtP/8' +
    'zLT/+8u0//rKtP8bBxH/EwYM/1gtJhoKEv/3y7X/+8y1//zLs//8y7T/+8y4/7toXP9jU03/DwYK/xUIDv/IusH/x7i+/8Oy' +
    'uf/Gtr7/x7e+/8a4vv/Ht77/xra9/8e3vv/Ht73/xra9/8W0vP/Ftr3/xra9/8W1vf/EtLz/x7rA/8Kyuv8QBQv/Fw4R/2BO' +
    'Rv++bmH//Mu0//vLs//7y7T//Mu0//XRwP8RBgv/WS0mEwUM/xcLD//31MP//Myz//3Ntv/7yLH/+smz/xsHEP8YCA//nI6W' +
    '/8S2vf/GtLv/x7e+/8a2vf/Gtb3/x7e+/8e4v//Gtr3/x7i+/8i5wP/Gtr7/x7jA/8e2vv/Htb3/xra9/8W0vP/Etb3/xba+' +
    '/8S1vP8XCA7/GwkR//zMt//8yrL//M22//rJsv/008L/DAcH/xwKEf9aLiQSBgv/EAIJ//fSwP/2yrX/9867/+67o/8VBw3/' +
    'FQcN/8Oyuf/Etbz/xra9/8a1vP/Gtr3/xba9/8e3vf/DtLv/ybrA/8i4vf/Ht73/yrvB/8Cvtv/HuMD/xrW8/8a1vP/Ftbz/' +
    'xbS8/8a1vf/HuMD/FAcM/xoJEP/3zbb/99C+//bLtv/3zbr/IgoT/xAECv9bLyIbCBH/EgUL/xUHDf8VBw3/FAYN/xMGDP8W' +
    'Bw7/w7O8/8Ozuv/Ftbz/xrW8/8W0vP/GtL3/xbW9/72stP8bDhL/FggO/xQGDP8TBwv/yLi+/8W0u//Ftb3/xbS7/8W0vP/F' +
    'tLz/xra9/8i4wP8WBw3/FQcO/xQHDf8WBw3/FAUM/xQHDf8bCBD/XDUWGQgQ/8W2vP/Csrr/w7O6/8W1vP/FtLz/xbS8/8W2' +
    'vf/Ds7v/EAUK/xkID/8bCRH/FggO/8Gvt//Etbz/xbW7/8W0vP/FtLz/xLO7/8W1vf/Ftr7/FwcO/101CxUHDf++sLb/uamw' +
    '/7yts/++sLb/va21/7yttP+7rLP/wLK2/xUHDv8TBQv/XUEKFggO/7yttP+6q7H/u6yz/8Cwtv++rrX/va20/8Cwt/+8rbT/' +
    'EQUL/141CgsDBv+QeHn/knt6/5F6ef+Se3r/l3x7/5F5eP+SeHj/oIeI/xUHDf9eQQoTBwz/l4CA/411dv+QeXf/knp4/5B4' +
    'd/+QeXn/kXd3/5F6e/8VBg3/XzUKCQQH//zJsf/7zLT//cy1//vKs//8y7X//Mu1//zMtv/+073/FAcN/19BChUGDf/1z7j/' +
    '/cy1//zLtP/8zLX/+8uz//vMtP/8y7X/+8my/xUGDP9gNAsVBw7/GgUQ//vMtP/7zLT/+8yz//vMtf/7y7T/+su1//vLtf/9' +
    '1sD/FAYM/2BBCxMHDP/428X//Muz//rKs//8y7T/+8uz//vLs//8zLX//My3/xsGD/8WBw3/YTMMEgYL/w8ECv8GBAT/+8u1' +
    '//zLtP/7y7T//My0//vLtf/8zLb//Mu0///YxP8WBw3/YUEMFggP//TOuf/7y7P/+8y0//vLsv/7y7P/+8y0//zMtf/7y7T/' +
    'CgMG/xkIEf8WCA//YjMMFwgN/xkNDv/7zLT/+8u0//rLsf/7zLT/+8y0//rLtf/8zLX/9Mey/+OWg/8UBgz/YkEMEwYN/9+e' +
    'iv/3xrD/+sqy//zLtP/8zLT/+8qy//vLs//7zLf/+8qy/xoLEf8WBw7/YzMMFAYM/x4SEv/7ybH/+8ux//vLtP/7zbT/+suz' +
    '//vMtf/9z7n/tZCC/xoIEP8aCRH/Y0EMGwgS/xcIDv+9npD/+su1//vLs//7y7T/+8yz//3Ntf/8zLT/+8u0/x0LE/8VBg3/' +
    'ZDMLFQcN/xoOD//7y7P//Myz//vMtP/7y7P//M21//zNt//7zbX/t5OG/xUGDf9kQgsVBg3/uJuM//zLtP/8yrP//Muz//zM' +
    'tP/7zLT/+8y2//zMtf8bCRD/FQcN/2UzCxQGDP8ZDg7//My0//rKtP/7zLX/+8y0//vNtP/8zbb/+821/7eRg/8VBg3/ZUIL' +
    'FQcN/8Gklv/7yrL/+8u0//zMtf/8zLT//My0//zMtf/7zLT/GwsR/xUHDv9mMwsVBw3/Gw4Q//vKs//6y7P/+821//zNtv/7' +
    'zbX/+821//zMtv+2kYT/FAYN/2ZCCxYGDf/CpJX//Muz//vLtP/8y7T//My1//vMtf/7zLP/+8u1/x0ME/8VBw7/ZzMLFQcN' +
    '/xoND//7zLX//M22//vNtv/8zbX//M21//zNtv/7y7T/uZSG/xUGDf9nQgsWBw7/xKaX//vLtP/8zLX//My0//zMtP/8zLX/' +
    '+823//vNtv8YChH/FQcN/2gzCxMGDP8dDxL/xnhq//vJsv/8zbb/+821//vNtv/7zLb/+c+4/4dlWP8TBQz/aEILFAYM/29P' +
    'QP/8073/+8qz//vLs//7zbX//M22//vLtf/Cb2D/IAwU/xIGDP9pMgsaCBL/AAAA//7Yvv/+2sX/+8y3//vLtf/7zLP/+8y1' +
    '//vNt/+Ha2L/FgcN/2lDCxcHDv+AZV7/+8y1//vLtP/8y7P//M22//zOuP//28f//tW7/wAAAP8bCRL/ajENDgUK/wAAAP/6' +
    'zrn/+8my//zMtP/8y7X/+8u1//zMt//7zLb/+8u1//nKtv8aCxH/FQgO/2pCDRQHDP8UCw7/+9K4//zLtP/7y7P//Mu0//vL' +
    'tf/9zLX//Mu0//zLs//1zr3/AAAA/xEFC/9rMA4XBw7/AAAA//fRvf/8zbb//Mu1//zMtP/6y7T//My1//vMtf/7zLX//My2' +
    '//zLtf8cDBL/FgcN/2tCDhYHDv8dCxL//Mqy//zLtP/8y7P/+8u0//vLtP/8zLX/+8y1//3Ltf/8zLX/9c+9/xAHC/8VBw7/' +
    'bDAOFgcO/wAAAP/8y7T//My2//zLtf/7zLX/+8y0//zNtf/8zbT/+8y2//vMtf/7zrn/HwwV/xcIDv9sQg4WBw7/IQwU//vN' +
    'tv/7y7T/+8uz//vKtP/8zLT/+8y1//vLtP/8y7X//My1//vJsf8NBQn/FQgN/20wDhQHDf8AAAD//M63//vMtv/8zbf/+8y2' +
    '//vMtf/7zLX/+824//zOuP/8zbf/+8iw/xgKEP8WCA7/bUIOFwgO/xsNEv/7zLb//M23//vNtf/7y7T/+8y0//vMtf/8zLb/' +
    '/My1//zMtv/7y7T/FQkO/xUHDf9uMQwAAAD/FQgO/xUHDv8VBg7/FAcN/xUGDv8UBg3/FQYN/xQGDP8YCA//EQUK/xgHD/9u' +
    'QwwYCA//EgUL/xUHDv8UBg3/FAYN/xUGDv8VBgz/FAYN/xQGDf8VBg7/FQcN/xIFC/9vMQwAAAD/GgwP/xkKD/8ZCw7/GQsN' +
    '/xkKDv8bCQ//GQoO/xkKD/8WCQ7/HAoQ/xkKDv9vQwwXCA//GgsO/xkIDv8ZCw//GQwQ/xkMDv8ZChD/FwsP/xgLEf8YCg7/' +
    'GAsN/xkLEP8=';
  const hairPixels =
    'FEIGOwAP/zsBDv87ARD/OwEP/zkCDv85Ag//FTkDOAEO/zgBDv86AQ//FUAHNwEO/zoBD//3PEz/+ThH/8UXLf82AQ3/OAAP' +
    '/xY4BDgBD//QGTL/xxYq/zcCD/8WQAcmAAj/LwAI//w6SP/9QEz/1xsz/ykCDP86AQ7/FzYGNgEM/zABDP//QlP/1xkv/7IU' +
    'J/81AQ7/Fz4IOwEN/y8AC//9PEf//TpI//ktP//BFSz/PgAO/zkBD/8XTAM6AQ3/NwEN/zkBDv8YNRo6AQ//QQMR/x0ABf/9' +
    'OUj/yxgu/7oSKv87AA7/NAEM/0EFC//8OEf//TpH//w5Sf/8Okf/zBkw/7gMJf81AQ7/OwIP/0ECEP9CAxH/QwQS/0IDD/9C' +
    'Aw//QgEO/zwBEP81AAz/OQEP/xkxAjgDD/84Ag//GTUaOQEO/zYFEP/8O0r/6iA2/84ZMP95BRr/MgEN//w5Rv/9OUb//zpF' +
    '//w4R//8PEr/yBkx/7QNJf9kAhb/PQEP/z4BDv82AQ3/PwAO/z0ADv87AA3/NgAM/zoBDv86AQ//jQkZ/zkBD/8aMAM6Aw//' +
    'OQEP/zoBD/8aNBs9AhD/ryMv//w3Rf/nIDn/yBMs/7sQJ/92Bxz/+j5M//07SP/9Okf/8CpB/8ESKf+4FCz/owki/3cDGv8/' +
    'AA//9R85/+YiOf//PUv//TpI//03Rv/9OEf/8yM6//MgOP/aHTH/OAEN/zkBD/8bMAM6AQ7/OAIO/zsBD/8bNBo1Ag7/qiYt' +
    '//06SP/mIjn/0xgx/7ESJv9vBxf//TxG/+4gOf/nIjf/wBMq/7UTKv+tDiT/lQoh/9MaM//pIDr//DlG//w6SP/9OUf//DlG' +
    '//w3R//kHDT/0hgs/7wPJf+rDCb/PQIP/xwvHzoBDv84Ag//qwwl/zgBDv83Ag//+j1K//s4SP/9OUf/4xo0/9gcNP+0DiL/' +
    '/DhH//kwQf/TFy7/sw8o/7UQKf+5ESn/+zpI//s6SP/8OUj//TlH//07Rv/9PEn//DpG//w3SP/mHjb/swwi/6oOJv+7ESv/' +
    'OAEN/0ACEP8cUgE4AQ7/HS4lOgEO/zYCDv/oKj//pgwk/zoADv87Ag//+UBN//07SP/8Okf/xBYt/7wULP+zECT/+zVF/+0i' +
    'Of+3Dyj/dQEY/2gDGP/9OEf//TpG//w4Rv/9OUf//zpI/+ojOP/oHzb/zBYt/8YVLv+wDCL/rA0l/0QCD/82AQz/NgEO/zoB' +
    'Dv83AQ7/OAEO/zoCD/88ARD/OAAN/x4uJTwCEP8/AQ7/xRYs/58MJP9MAhT/OAEO/+soP//9OUj/6B42/7sSJ/+8Eyr/7iI6' +
    '/+shOv/pGTL/gAMa//w5Sf/8O0r//TpH//w6Sf/xN0b/7DJE/+80RP/EGS7/wREq/7cQKf+8ECf/qwwk/3kGGf+5ES3/uBIr' +
    '//tAUP/6O0v/+zxL/+0pQf/1K0L/xhcv/zkADv8fLiU6AQ7/PQIP/8MVLP/NFC3/xBUt/zsBD//qGjb/7SE6/+siOv+6ESj/' +
    'vBMp/+4iOf/sIjr/sAwm/+YeOf/8OUb//TxF//s4RP/6Qkz/vBEn/8IUKf+9FSr/rgsi/6gLI/+yDSX/rg0j/6oMJf9TBBH/' +
    'uxcv/7USKf/7NkX//DpH//w4R//nGTT/7SE4/7sWLf88AQ7/IC4kOwEP/zYCDv/AFC3/xxQs/8cWLf9qBBr/7SI7/+4gOP/s' +
    'IDn/vRMo/7oTKv/sJT3/sAsj/3QDGv/uIDf//DdE//QlPv95BBj/cAQb/3UDGf9zAxn/eQQb/3YDGf93Axr/bwMZ/3YEG/95' +
    'Ahn/4x83//w9Sv/7Nkf//TlF//w5SP/hHTT/sg4n/7ESLf88AA//ISwrOQAO/zcBDv85AQ7/OwEP/3gCGf/FFSz/yBUt/3YE' +
    'Gv/tITn/6yE4/+shOf+8FCr/vxUt/3MCGf99BRz/zBYs/+8gOf/uIDn/2hcu/2gGGP91Axr/dQYc/8cTK//EFCv/vxUr/3kD' +
    'G//TGC7/1Bct//w3RP/8Okf//DdG//1AS//uHjj/2xow/7AOJ/8/AQ//PQAP/zkAD/86AQ7/OQEP/zkBDv86Ag//OgEP/yIr' +
    'LDsBD/85AQ//YQMU/2AFF/9jBRb/cAMZ/8wWKv/JGC3/bwMY/3gDG//sITj/8CQ6/70VKf+7FCv/egQb/8AULP+/FSz/7iA4' +
    '//AiOf9kAxb/qgsk/74YLv/DFyz/5iI4/+ofOP/rHDb/7Cc9/7gVK/+ZByH/5Rs1/+ggN//nIDf/xBMq/7MLI/+kDCT/bAMX' +
    '/+kfNv/VHDP/+z9M//o9Tf/7RlP/6SA6/6YLI/83AQ7/IyssOAEO/zoEEf/tKj7/zRYt/8kZMf97BBn/pwoj/6MJIf+jCB7/' +
    'dAMZ/+kjOf+/Eyr/vxQq/70VK/95BBr/wRQr/8UWLP/AFSz/cgMY/18CFf+dCyP/NAEL/zwCDv8sAAv//01W//0/Sf/9O0r/' +
    '/0NQ/1wDFP9fAhP/bgMX/3cEGv9wAhf/dAMY/8YWLf/bHjX/9TNG//I2Rf/9Okn//0lV//w6Sv//MEP/nwwg/zgBDv8kKiw6' +
    'Ag//PAEO//9GUv/8OUf//TxI//w6SP/8O0j/7iA5/8UWKv95Bhn/dQMZ/3cEGf+8FSn/vhQq/8IXLP94BRz/wRQr/8MULP/E' +
    'Fiz/dAMb/1oCE/+hCiL/NwAO/zsBDv8+AA7//EVP//s9Tf/9PUj//zxK/7YhLv9kAxX/tA8j/6wQJf+yECT/qxIo/8wXLP/u' +
    'Izr//D5H//s4Rf/8PUv/0Rgt/80YL/+GBRz/OQAP/yUqKzsBEP+1ESv/+jdH//s7SP/7O0n//EFO//w+SP/9QEz/8iA5/9Ia' +
    'MP+AAhj/cwMb/3QEG/+/Eyn/vRMp/3cHHP/CFSr/xBUr/8AWLP93Axr/VgMU/3cEG/9yAxr/dQMZ/3QEGv9CAA7/zjI+//1F' +
    'Tf/8OEX/+zlH/0sBEP/RFyz/wxUr/8cWLP/JGC3/xhcs/8gWLP/DFiz/xxgr/64NJv+nDSb/OwEP/zoBDv8mKSs4AQ7/YAQY' +
    '/+MoO/+8FCj/mQgg/2MCFf9pAxb/vhYr/7oTKf/XGC7/0Rgu/9AaL//QGTD/ewQa/3oEG/+2Eyf/vxIo/zcADf+7Fyv/whUq' +
    '/3YDGv89AQ7/SgEQ/0cBEf9DAg//QgEP/0ICEf87AA7//zVG//06R//9O0j/NQIO/9EZLf+7FSf/xhQr/8QWK//HFiz/wRUq' +
    '/8MWLP9vARj/SAAP/zsADv86AQ7/JyksOgEO/4EEHf9KARD/UQER/1IBEf9TARH/UwIS/1sCFf9gAhX/ZQIW/3EDGf91Axr/' +
    'cAIb/zsBD/82AQ7/OgAO/7sVLP82Ag3/OQEO/7cXLP92BBv/NQIM/zoCD/85AQ//NwEO/zsBD/85AQ7/OQEP/zUBDv/5NUX/' +
    '+zpG/zcCDv86AQ3/PgEP/3MEGf95Axr/dgMZ/3kEG/9yBBv/wRUq/8cYLf/CFiv/NgMN/zkBDf8oKQ05Ag//OgAO/zUBDv/D' +
    'GC//wxct/8oZMf9vAhj/cQIZ/3EBGP90Axj/cAIY/zQBDv89Ag//KDkCOAEP/zgBDv8oPAM9AhH/NwEP/z0BDv8oRRE6AA7/' +
    '+z1M/98uQP87AQ7/OAEN/zgCDv85AQ7/dQMZ/3gEGv93BBv/ewUc/3sEG//ZHjT/3h0z/90hNv9PARD/PAIQ/ykpDDgADf84' +
    'AQ7/PAIP/9IcNP/IGC7/vhMq/3kBGP91Axr/sA8l/7YQKP84AA3/NwEP/ylGA/9CVP/WL0H/PAEP/ylKDDsADv87AQ7/egQc' +
    '/3QDGv96BBr/fAMa/3IDGP/qIjn/zBkv/8kXLf+mDST/OgEO/yorCjoCD/9tBBj/eQQa/24FGv/AFCr/whUr/70WLP89AQ//' +
    'OwAP/zsBD/8qRgI+ARH/OAEP/ypMCjkBDv+/FCv/wxQp/8EWLf/FFSv/dwUa/3ABFv81AA//OgEP/z0BD/8rKwk4AQ7/iAQc' +
    '/7oVK//AFiz/whYr/78VKf/AFiv/NgEO/z4BD/8rRgE8AQ//K0wJNwEO/8YYLv++FCr/xRUr/78WLP/OFy3/sBEl/8UPLv86' +
    'AQ//LCsIOwEP/30EG//CFCn/wRUq/+cbNP/oIzj/NQEN/0kDEP8sTQg3Ag//6x84/+whOf/tITr/vhUp/7URJv+uECj/OAAO' +
    '/y0rBzgAD//sHzr/7SI5/+kdN//xJzv/7B81/z4BD/8tTQg4Ag//8DBC//QoPv/zKDv/7iI6/9sbNP/uIED/OwIQ/y4rBzgB' +
    'Df/dKzn/4Rcw/+YlO//8MkP//DJF/z8BEP8uTQg7Ag//+jZI//02Rv/CFy3/uBUp/z4AD/9FAAz/OQEP/y8rBzgCDv87AQ//' +
    'xRYt/78UK//6L0T/+TFE/zcBD/8vTQg3Ag//+j9N//01Rf/CFy3/xBUr/y0BC/87AQ//OgIQ/zAsBjgCD//MFzD/uBYr//Qu' +
    'Qv85ARD/QAIQ/zBOBjkBDv/4NkT/xRYp/7YXK/8vAw3/OQIO/zEtBTcBDv+zEiT/+i5C/z8BEP85Ag//MU4FPAEQ/+UmPP/A' +
    'FSr/OgAO/zsCDv8yLQU7AQ//qxcn//o1SP8zAQ3/OwIP/zJOBTsADv/2LUD/vxUq/z0CD/89AhD/My0FOgIQ/z4BEP/2NUn/' +
    'PwEP/zwCEP8zTgU2AQ3/+zZH/z8BEf87Ag//PAIP/zQvAzYBC/86AQ//OwMR/zROAzkADf82Aw//RwIR/zUvAzgADv84AQ7/' +
    'OwIQ/zVOAzcBDv86AA7/OwIN/zYwAjcBDv8/AhL/Nk4COQEO/zoBD/8=';
  const facePixels =
    'LjMDTg8U/04TFf9RExf/LkoEThEX/1ARFv9ODxX/ThEV/y80BUsQE/+eGR//UA8X/1MTGP9RExj/L0gFUxEX/1ASGP+nFh//' +
    'nRkg/1UQFv8wNQZKExb/mxgb/6QXHP+lGR3/bxMa/1QTF/8wRgZQExj/gxgd/6YZHf+qGx7/UBMZ/00TF/8xNwZOEhf/TxMZ' +
    '/2UVGv+jGh7/XBIY/04TFf8xQwZQExn/ThAU/48UG/+oGiD/VRQZ/0YSFf8yOgNLEhj/PxAW/0oRFv8yQwRQFRr/PQ8U/0MR' +
    'Ff9UFRn/MzMGLBQY/ysUF/8tFBf/KxIW/ysTFv8wFhr/M0gGLBMX/ywTF/8rExf/LBQX/ykSFv8rExX/NDQHKxUY/ysSFv8p' +
    'ERb/LRQY/ysTF/8pFBf/KBIV/zRGBysUGP8pFBf/LRMX/ygSFf8wFhr/KxQY/ygTFf81NAgxFxv/t7e6/7W1uP8mEhX/LRQZ' +
    '/ysUF/8yFhr/LBQY/zVECTAUGf8tFRn/LRQY/y8VGf8oEhX/vsLE/7a3uv8vFRr/MxYb/zY1B7e5u/+xtLf/Mxcc/y8UF//4' +
    '+Pj/BQAA/zEVGf82RAgnEBT/MhUa//f39//f2tv/MBQY/8HCwv+zs7b/KRMW/zc1Bvn6+v/9/f3/aCkl/zIVF/8uEhb/NhUZ' +
    '/zdFBjEUGf8yExj/LhIX/20uKv/28/X//P39/zg2Bfn5+f9hKCX/iD83/4U/Of9yNC//OEUFcjEs/4M/OP+KQTj/ai8o//r2' +
    '9/85OANzNC7/czQt/3c2Mf85RgJ0Ny7/czYv/zpAAWEsKP87QAFkLSn/Pz4FdTox/3U6Mf91OjH/dTox/3U6Mf8=';
  const pantsPixels =
    'VjYUEQoN/xIKDv8QCQz/EQoN/w0GCv8PCAv/DwgL/w8HC/8OBwv/DwgM/w8JC/8OBwr/EAgM/xAJDP8PCQz/DggL/w8HCv8Q' +
    'CQv/DggL/w4HCv9XNhQQCAz/JR0g/zMqLf8VDhH/Ew0R/zEpLP8xKCv/Miot/zMrLf8XDBH/Mywu/xsVGP80Ky7/Miot/zMr' +
    'Lf8SCQ3/NSwv/x8ZHP8hGRz/DwgL/1g1Fg8IC/8SCg7/JB0f/xIKDf8SCg7/EQkN/xAIDP8OCAv/DgcK/xIJDf8SCg7/EwoO' +
    '/xMLD/8QCAz/DAYJ/w8HC/8RCQz/EQkN/xYMEf8lHiH/EwoP/w4IC/9ZNRYQCQz/LiYr/yIbHv8nICL/MSgr/zMrLf80Ky7/' +
    'NSww/y4mKf8kHB//FQ4R/zAoLP8jHB//NCwv/zUtMP82LTD/Mysu/zIrLf8oICP/JBwf/ykhI/8RCA3/WjUWEgoO/x0UGP8m' +
    'HyH/NCwu/zQrLv81LS//NSwv/zUtL/8sJCf/JB0f/xUMEP8wKCv/IRod/zIqLf81LC//NS4w/zcuMP81LS//Mysu/yYeIf8e' +
    'FRn/DwgM/1szGQ4HCv8RCg3/HRUY/ywkJv8zKi3/NCsu/zQsLv82LTD/NS4v/zUtL/8sJCf/Ihsd/xMJDv8mHiH/Ixwf/zUt' +
    'L/80LC7/NSwv/zUsLv81LC//NCou/zMrLv8uJCf/HBQX/w0HCv9cMhwPCAz/DwgL/xEJDP8QCQz/DgcK/xAIDP8UDhD/Miks' +
    '/zQrLv82LTD/Ni0w/ywlJ/8ZERT/DwgL/xAJDf8iGx7/Miou/zMrLv80LC7/NSwv/zIqLf8PCAv/EAgM/w8IC/8QCQz/DwgL' +
    '/w8IC/8QCQz/XTINDggL/01CRf9USUz/VUtO/1RJTf9RRkr/EgkN/zUtL/81LC//Ni0w/zYuMP8pIib/DAUI/11BDRUMEP8y' +
    'Ky3/MSkr/zIpLP80LC7/NSwu/xEKDv9TSEv/UkdK/1NIS/9VSk3/VEpM/w8IC/9eMQ4PCQz/Nyww/y0mKP8xKSr/MCgq/y4n' +
    'Kf9RR0v/DAcK/zQrLv82LTD/Ni4w/yAZHP8VDhL/DwgL/15BDg4IDP8hGRz/Jx8i/zQrLf81LC7/Mior/wwHCf9SR0n/MSkr' +
    '/y8nKv8uJin/LSUn/y0lJ/8PCAv/XzEOEQkM/xoSFv8oHyP/Jx4i/y8kKf8uJCr/DQcK/xAIDP80Ky7/Myst/zMrLf8jHB//' +
    'FA4R/w4HCv9fQQ4QCQ3/IRkc/yMcHv8xKSv/Myot/zQsL/8PCQz/DQYJ/ygfIv8nHyL/LSMo/y4jKP8fFhr/DwgL/2AyDREJ' +
    'Df8jGx7/U0hN/1RJTP8TCg7/IRsd/w8HC/8zKy7/Myot/y4mKf8xKiz/FA4R/w8IC/9gQQ0QCQz/Ixsd/zEqLf8oICP/Mios' +
    '/zQrLv8RCQ3/Ixsf/w0HCv9RRkr/UUZK/yYeIv8QCQz/YTINEgoO/xsUF/9RRUn/VEpO/xAJDP8zLC//DgYK/zMrLf80Ki7/' +
    'Myst/zIqLf8VDhH/DwgL/2FBDQ8IDP8jGx7/NSwv/zQsLv80Ky7/Myot/xIKDf85LzP/DwgL/1FGSf9RRkr/Ihod/xAJDP9i' +
    'MQ4QCQz/Ny4y/xQLD/9RR0r/UkZK/xAJDf87MjT/EAgM/zMqLf80LS//NCwu/zIqLP8WDxL/EAkM/2JBDhAJDP8jGh7/NSwv' +
    '/zYtMP80LC7/Mios/xAJDP89Mzf/EAgM/1BGSv9OQ0j/Fw0Q/zkxNP8PCAz/YzEODwgM/zgvMv8gGRv/EAgM/w8HC/8RCAz/' +
    'OC4x/xAIDP8zKi3/MSot/yMbHv8UDA//EQoN/xAJDP9jQQ4PCAz/DAcJ/xUNEP8iGh3/Mysu/zUtMP8QCg3/OzM1/xIJDf8Q' +
    'CQz/EQkN/yIaHP84LzL/DggL/2QxDQ8ICv8UDRD/OzI1/zwzN/84LzP/Ny8y/zMqLv8PBwr/Mysu/y8nKf8iGx7/DwcL/xQM' +
    'EP9kQg0QCAz/EAkM/yIaHf8zKy7/NS0w/xIKDf83LTD/OC8y/zkwNP85MDT/OzI1/x0VGP8OCQv/ZTMLEAgL/x0XGf8gGRz/' +
    'KSEk/zEpLP80LDD/NCwu/y4nKv8jGx7/EAgM/xAKD/9lQgsQCAz/EAkN/yIaHv81LC//NCwv/zQrLv8wKCv/LiUn/yEaHf8d' +
    'FRj/EAgL/2YzDBAIDP8dFRn/Ixwe/yIbHf8iHB3/Ny8x/zQsLv8yKiz/Ixwf/xYPEv8OBwr/EAkM/2ZBDA8IC/8PCAv/GhEU' +
    '/yUdIf80LC7/NCwu/zIqLf8iGx3/Ixwf/yQcH/8cExf/EAkM/2cyDRAJDP8iGx7/KSEi/ygfIv8lHSD/JB0f/yggJP8zKy//' +
    'Mysu/zIqLf8iGh7/FA0R/w4IC/9nQQ0QCg3/Jh8i/yskJv80LC7/Myot/zMrLv8pISP/KSEj/ykgI/8nHyL/KCAj/yQdIP8P' +
    'CQv/aDINDggL/xMMD/8gGBz/IBcb/x8XG/8eFhr/Hxcb/x8YG/8eFxv/Hxcb/xULEP8QCQ3/DggL/2hBDRAIDf8RCw7/GBEV' +
    '/xwUGP8hGh3/IBgc/yEaHf8hGh3/Hxgb/x4XGv8hGR3/EwsP/w4IC/9pMwoPCAv/DwgK/w8IC/8OCAr/DwgK/w8JDP8PCAz/' +
    'DgcL/w4IC/8PCAv/aUILEAkO/xEKDf8QCQz/DggM/w4ICv8OCAz/DgkM/xAIDP8PCAz/DwgL/w8IC/8=';
  const shoesPixels =
    'ZjMJHQoP/xkJDf8eCg//HQkN/x8KD/8dCg7/GwkN/yALEf8cCw//ZkQJGgoP/x8KD/8gCxH/IAsQ/xwJDv8eCg//HQoO/xkJ' +
    'Df8eCQ3/ZzEOHAoO/xsKDv8dCw//FgoL/84tNf/OLDX/zi43/88xOP/KLzj/dBYe/x8LEP8YCQ3/HAoO/xsKDv9nQQ4bCg7/' +
    'IAwQ/xsJDv8kDBH/ShAT/8osNf/NLDb/zy02/80rNf/KLjf/FwgO/x0LD/8aCQ7/HwsQ/2gxDhwLD/+uISv/IQsP/yELDv+U' +
    'GyX/lBsl/5QbJf+UGyX/fhYg/yQMEv+vJDH/YhEX/zsME/8bCg7/aEEOGgoN/zQNE/9wGR7/uSQs/xoLD/96GCL/khsk/5Ma' +
    'I/+QGiP/kxsm/xkLEf9XFRr/uSQv/xsJDv9pMQ4YCQz/oR8s/9bBvv/d19n/tZea/7ibn/+wmZz/tpyf/8e+wf/k3+H/oyUv' +
    '/14QGf88DBP/HAoO/2lBDh8KD/8tDRP/XBEZ/2oWHv9NPUH/RzY+/93X2v/89/j///3//7Woqv9INzv/RCYu/10VGP8cCQ//' +
    'ajIMGgsO/00QFv/Uz9H/fW5y/x0LD/8lDRL/z8nN/9XR1P8iChH/hxcg/4YXI/8gDBD/akIMHwwR/4MWIf+QGSD/FAgL/9LN' +
    'z//RztD/IwsQ/xoIDf/W0dX/0czP/zYMEf8aCw//azEOHgsQ/xoLD/+2rLD/49/j/21dZP8eBAz/GAEH/8vEyv/VztP/siUt' +
    '/yUNE/8WCAr/tqyv/xoLD/9rQQ4ZCw//npWW/xYIC/8oDhP/tywz/9PKzP/Pyc3/FgEH/xkFC/+Id3z/5OHm/3BXXf8YCQ3/' +
    'HQsQ/2wwDxoKDv+oISz/1i46/905Qv/cND7/2DI//9gvO//WLzv/yik1/4kYI/8bCw//9O3x/8bBxf+9trv/GgwQ/2xBDxoL' +
    'D/++t73/v7q//+nj5P8eDBH/iBwm/8guOf/VMj7/0i48/9cyPv/VLzz/1zRA/90zQP+nICr/GAoO/20vEBwMEP8ZCg3/bBUe' +
    '/40XIf+NGCH/lRoj/5AaI/+RGiT/jxol/4sXIP+LGSP/HgsP/x4MEf8iDRL/FgkM/x0NEf9tQRAbDBH/FQkM/yMPFP8fDhP/' +
    'HgsQ/4gYIv+RGSP/ixki/5EaJP+PGiP/lhsl/4wYIv+YGiT/YxMb/x0MEP8dDRH/bi8QGwwQ/8vEyP+vpq3/zcjL//Lt8P/x' +
    '7O3/8u7w//Tx8v/v6uz/0czQ/8nCx/+poaj/q6Ws/763vf+8tbr/HQ4S/25BEBwOEv+7tbr/v7q+/7Wusv+ro6v/x8DG/8/K' +
    'zv/28/T/8u7v//Xw8v/u6uz/7enq/9PM0P+2r7b/wby//xoMEP9vMA0WCg7/JBEX/xkOEf8hEBX/IREV/yARFf8aDxL/IRAX' +
    '/yQRGP8gERb/HA4S/x8RFf8bDBH/b0MNGw0R/yIRFv8XDRH/Gw8U/yURF/8ZDhL/IBAV/x0RFP8iEhf/HxIV/xwQFP8kEhf/' +
    'FQoN/w==';
  const hoodiePixels =
    'QjcFLgMM/y8DDP8uAgz/LQMM/ywCDP9CRAUtAwz/LgIL/y8BC/8vAwv/LgIM/0M2BioBDP+NEyL/wyk5/8ApOf+yIjH/UwcS' +
    '/0NEBmgIFf+tHS3/vSc4/8AoNv+lHCr/LwEL/0Q1BzIDDv9VBhH/xio7/8MpOv8sAgv/MgMN/1oFE/9ERAdcBxP/MAIN/yYB' +
    'CP/CKTf/wCc5/18HEf8vAwz/RTUIKAEK/7giM//EJzj/xSY2/8AnN/+8KDj/IwEI/zkDDv9FRAcrAwz/vic4/8AkNf/DJzj/' +
    'xCc4/7MeLv82BA3/RjQLNQMO/7UcLv+2HS3/tBwt/6waKv+6Jjf/xSc1/8UoN/+vJjb/PwcS/1cGEv9GQgtkBxT/UQkU/8Un' +
    'N//FJzf/tyEx/64YKf+kFyb/sR8v/6wcLf8xAgv/MQEL/0c0GSUDCv9tCxr/UgYT/zECDP8tAgv/SwUR/5UUJf+eFCX/qhoo' +
    '/8QoOP+LGSX/PgEM/2AHE/8pAwv/vCY4/7omN/+mGiv/jhAh/1YFEf8sAgz/KwIL/1MGE/91DRr/NAQM/zUDDP9INBktAgz/' +
    'NgUO/ysDC/9WBxT/dwwb/zkDDv80AQz/JwMK/2MMGf+KESL/vic3/5YhLv8pAwv/vSQ1/8AmOf+SESL/eAka/zkCDv84Ag7/' +
    'dwsa/2AKF/8pAgv/KgIL/zQCC/81BAz/STQYNgUO/zICDf92DRz/sx4w/6ATI/+CDBz/cAgX/2EIGf8qFhb/3+Dh/2EJFP+U' +
    'EiH/YgcT/30OHf88BhD/ycbJ/z8EDv9nDBj/ewwc/5YRI/+3Hi//gRAe/yQACf82BQ7/SjMaNgUO/zYFDv8rAgz/sB4u/7Qc' +
    'Lv+2HC7/rhUn/6ASIv+UEiP/Yh0f//////9eBxP/PgEN/zYBC/8xAgz/ehUk//f19f94Chn/hwwe/6QVJ/+0HC7/th0v/7of' +
    'L/83BA7/NgUO/zYFDv9LMhw2BQ7/NgUO/ywDDP+iFCb/vB8v/7gfMP+2HjD/th0w/7UgMP+uHS7/Yhsd//////+HEh3/ohUk' +
    '/5cTI/+aFSb/ahAe//bz8/90DRr/vB4v/7UeLv+xHi7/th4v/7YfMP+YFiT/MAQO/zYFDv82BQ7/TDEeNgUO/zYFDv8sBQv/' +
    'rhsr/7kfMP+9HzD/oRQk/1cHFf+zGy3/ux8w/7EfL/9NFhb//f///48SIf+4HS7/tBwt/7UhMf9qDhz/9PHx/2YNGP+4IDD/' +
    'sBgp/1oHFf+hFSX/tR8w/7IgMf+tJDT/lhYl/zYFDv82BQ7/TTAgNgUO/zYFDv+AEyT/mxoq/7geL/+2IDH/tR8v/4APHP8v' +
    'Aw3/rxcp/7ofMP+0IDH/aAwU/2AmL/+RFCD/tx8v/7YeL/+4IDD/bhAe/3stOf+GFSL/tCAu/6AYKP8uAgz/ig8f/7UfMP+1' +
    'HjD/tR8w/7whMv+WEyX/NgUO/zYFDv9OLyI2BQ7/NgUO/1YJFv+rHC3/tx0u/7gfL/+9HzD/rhco/4YPHf8tAw3/pBgr/7Ue' +
    'L/+0IDD/rBgq/5EOHP+xGy7/tB4v/7UdLv+5Hy//uBor/5MPIP+xGy7/sR8u/6EWJ/8uAwz/eQwc/5oTI/+4Hi//tx4v/7cf' +
    'MP+0HC7/YQkW/zYFDv82BQ7/Ty8jNgUO/yoDC/+wITP/th0t/7gdLf+7Hy//tB8w/50VJf95Dx7/LgMN/6YXKP+0HC7/tR4v' +
    '/7cfL/+2Hi//tRwt/7UdLv+3HS7/uB0u/7geLv+2HC7/tB0w/7MfL/+oGCn/NQMO/24NHP+XEyX/uB4v/7oeL/+3Hi//sx0v' +
    '/7AgMf8rAwz/NgUO/zYFDv9QLiU2BQ7/NgUO/5cVJf+3Hi7/uR0t/7YeL/+2IDL/nRUl/40SIv9qChn/MQMN/6gYKf+pGSr/' +
    'qxoq/7McLP+1HS3/tR0t/7YdLv+1HS3/tR4v/7YeLv+2Hi7/tR4v/60YKf+iFib/MQIM/2QJGv+MECH/nxYm/7UeMP+2HzD/' +
    'uR8v/7oeMP+jFCb/XQoU/zYFDv82BQ7/US0mNgUO/zYFDv8/Agj/tx0t/7ceLv+zHS3/sR0t/5wUI/+XEyT/ihEg/1kKF/8t' +
    'Aw3/rRgr/6kYKP+kFyj/aggU/2oKF/9sCRb/cQgW/3IJF/9vCRf/dAgX/3QKGP9tDRn/oxYm/58VJf8qAwv/QgUQ/4YQIf+c' +
    'FCX/phcn/7UcLf+3Hi//th0v/7QdLv9iDBj/MwIK/zYFDv9SLSY2BQ7/qRYp/6cZKv+1Hi7/tR0t/7QdLP+yHC3/sR0t/6EU' +
    'JP95Dh3/KwMN/y4EDf+1Giz/rBgr/1cIFf+3Hi//ux8w/7ogMv+6IDL/uSAx/7shMv+8ITP/tyEz/3QOGf9cBxT/pxYn/zQB' +
    'DP8xBA3/aQkY/5QUJf+0HC//tBws/7YdLv+4Hy7/tBwu/6sZK/+dEyX/KwIL/1MtJigEDP+REST/lxEj/5oSI/+TEyP/lBMk' +
    '/6kZKv+lFin/pBss/ygDDP+GEiP/qBkr/60aLP+GESD/WAgU/7EdLP+7Hy//uiAx/7kfMP+5ITH/uyEx/7shMf+2IDH/ixIi' +
    '/1kIFf+oGSr/rBkr/5IQI/8kAgn/ig4i/6sXKf+nFyj/lxAh/5QQIf+QESH/kBAi/5kSJP8rAgz/VC4kIwIL/y0ECP+qFSX/' +
    'ohUn/3EMG/9UCBb/WAgU/3ALGf8rBAz/jxIk/6oXKP9cBhL/awoW/5ESIv+WESL/nBEi/50TIv+eFib/mBMj/6ATJP+eEyP/' +
    'mBMl/44RIv+REyX/XwkX/60YKf+fFCX/LgIM/2IKGP9gCRf/WQgU/2IIFf+aFCX/lhIk/1YKFP8mAgv/VS4kJgML/x8CCP+a' +
    'FSb/rhot/6sZK/97Dh3/KwMM/y0DDP8uAw3/nBUm/5wVJf98DR3/XAcU/2MLFv+KDh//jA8e/5oSJP+bEyT/mxIj/5oRIv+N' +
    'Dh7/jBAh/4oTIv9dBxb/hRAf/5YSI/+YFCT/MgIM/y8CDf81Aw7/ZgkU/6YXKP+pGCn/lRIl/1EGEf8pAQv/VjAFIwIK/2IM' +
    'G/+QFiX/dxIf/yYEDP9WNhQtBA3/kBQl/5sUJv+fFCT/lxQl/28IFv9eCRX/XAkV/14JFf9eCBP/XAgV/1kGEv9bBxP/YAgV' +
    '/14IE/9wCxr/lhIi/5QTI/+GESH/KgIL/1ZLBjEDDf8wAgn/mBUj/2ALGv8pAwv/KwMK/1cxBCcCB/8pAQj/JQIJ/yYDCv9X' +
    'NhQtBA3/LQIL/0gEEP99DB//pBQn/6UXJ/+pFyf/qxcp/6gVJv+mFSf/pRco/6cXKP+nFif/oxUn/58VJ/+TEiT/hA8f/14I' +
    'FP8xAw7/KQML/1dLBCkEC/8pAQj/LAQK/ywDC/9YNxIrBA3/KgMM/ysDDP8sAwz/KQIL/ycDC/8pBAv/KwMM/ywCDP8qAwz/' +
    'KAML/ykDC/8sBA3/LQMN/ysCC/8pAgv/JwML/ygCC/8=';
  const cargoPixels =
    'RDkEDwgM/w0GCf8NBwr/DggK/0RDBBAHDP8OBwv/DQYL/xAJDP9FOAQNBgr/Jx8i/yoiJf8dFhr/RUQEGxQX/y0oKf8iGh3/' +
    'EAgM/0Y1Bw8HC/8TCg//KyMm/01GSP8sJCf/Ixsf/w8IC/9GRAcNBgr/Ihod/zQqLv9NRUj/KyIl/xAHDP8OBwv/RzMKEAgM' +
    '/xAIDP8VCw//CQMF/3tzd/8wJin/Mysu/zMrLv8bFBj/DwgL/0dDCg4IC/8dFRn/NC0v/zQsLv8vJyr/bmVo/wAAAP8RCQ3/' +
    'DwgL/w8IC/9IMgsOCAv/GRIV/ycgI/8VDBD/FhAT/xsQFf8SDA//Fg4T/4mGiP8tJin/DwkM/0hDCw8HC/81LTD/gHyA/xAK' +
    'DP8QCw7/GRAU/xYOEv8OCAz/Ixsf/w4IC/8PCAv/STILDwgM/y8nKv8uJin/LSYo/zEqLP8cFBj/DwkM/9bW2f8mHSL/Mysu' +
    '/xEJDf9JQwsQCgv/OTE0/ychJP/Pzc//DQcK/xMKD/8tJSj/Lygr/y8oKv8mHyH/DQcK/0oxDBEJDf8xKy3/Mywv/z83Ov8u' +
    'Jyr/EQoO/xAKDP/x8fH/Ny8y/zMrLv8zLC7/EQoN/0pDDA8JDP84MDP/Ni8x/zoyNf/n5+b/FQwQ/wwGCP8vKCr/MCgq/zAn' +
    'Kv8oISP/EAkM/0sxDA8JC/8xKSz/UEhL/05FSf8uJir/EwsP/xMLD/8TDBD/z8/P/zMrLv8wKSv/EwsP/0tDDA8JDf82LzL/' +
    'NC0w/zQsL/81LjH/0M7P/xULEP8tJin/UEZK/05ER/8qIiX/EQgM/0wwDRQKDv8xKS3/KiIl/yskJ/8uJir/LCYo/xYNEf8g' +
    'GRz/EgoO/xULD//Ew8H/Lygr/xIKDv9MQw0RCQ3/NC0w/zIqLP/b293/FRET/xMLD/8OCAr/LiYp/ywkJv83LzL/UkhL/z40' +
    'N/8PCAv/TS4PEAgM/xAIDP8zKy//TENH/1FIS/8uJin/LiYp/yIZHf8OCAr/Ixwf/yMbHv8jGx7/CAIF/7Kys/8UDBD/TUMP' +
    'DQcK/zoyNv+koaP/DgkN/xkTFv8jGx7/EQkM/yYcIP8oICP/Jh4g/ykhJP80LC//UEZJ/xIJDv8PCAv/Ti0PEAgM/xkQFP8k' +
    'HB//Ni4y/0E3O/8xKiz/LiYp/y0lKP8XDxP/EQkN/xwVGf8yKy3/JB0f/5+cnf8TCxD/TkMQEAoM/1ZOUv+Khon/HBQY/ysk' +
    'J/8iGx7/FQwQ/xIKDv8oICT/JBsf/yskJ/8uJSj/Qjk8/ygfI/8ZDhL/EQkN/08sEBAJDf8hGR3/Ny4x/zEpLP9JP0T/T0ZK' +
    '/y4mKv8sJCf/Ihod/w4IC/8SDA//lZSW/zMrLf8lHiD/oJ6h/xAJDP9PRBASDBD/CwQJ/0M9Qf8rJCj/gnyA/wEAAP8RCQz/' +
    'JyAj/zAnKv8xKSv/JB0f/yIbHf8gGBv/Myos/xwWGP8NBwr/UCsRDwkL/yIcH//Rzs3/TkRJ/zQrL/8wKSv/MSkr/yslJ/8i' +
    'Gx3/CwUJ/xAKDf/r6en/paOl/ywkKP8gGRz/uLa3/xAKDf9QRBEOCAv/BQAD/0VCRv8sJSj/g32B/+rp6/8CAQH/EAoN/yIb' +
    'Hf8rJSf/MSgs/zEpLP8zKi7/U0lM/8/Pzf8nICT/DwkL/1ErEQ8IDP8QCQz/EgkO/xQLD/8wKCv/MSkr/zEpLP8rJSf/Ihsd' +
    '/xMLDv8kHiH/EgkO/y8nKv8rIib/YV9h//////8PCQz/UUQRDwkN/wcBBf9sa23/KiMl/y4nKv8XDRL/IBoc/w0GCv8iGx3/' +
    'KyUn/zMqLP8wKCv/Jx8i/xEJDf8SCg//EAkN/w8IC/9SKxAQCQz/Jh4h/y4mKf8rJCf/DAYJ/xEJDf8tJin/KyUn/yIbHf8T' +
    'DA//IRkd/y0lKP8uJin/JR4g/7Kxsv8UDA//UkUQFAwQ/3Bsbv8eFxv/Licq/y0lKP8ZEBP/FQwQ/yIbHf8tJSj/Lycr/xQL' +
    'D/8QCQz/KyUo/ywjJ/8mHyL/DwgM/1MsDw8IC/8bExf/LSUo/y0lKP8tJij/KyUn/yIbHf8iGx3/FAwQ/ykhJv8PCAz/DAYJ' +
    '/yIaHf/e3d3/EgkO/1NFDxMLD/+FgIP/AQEB/w8IDP8eFhj/OjM1/wsFCP8iGx3/Ihsd/yslJ/8rIyX/LSUo/y4lKP8aEhb/' +
    'DgcK/1QtDhEKDf8WDRH/Ihsd/yIbHf8iGx3/Ihsd/yIbHf8SCw//NS0x/+Dh4f8bExb/FwwQ/29ucf8RCQ3/VEUOEQoO/0ZD' +
    'Rf8NBQn/8fHy/x0VGv84MDT/CQIH/yIbHf8iGx3/Ihsd/yIbHf8iGx3/Fw4S/xEJDP9VLg0OCAr/DwgL/w8IDP8iGx3/Ihsd' +
    '/xYNEf8QCQ3/DgcM/wYAAv8iGh3/4+Li/5CLjv8PCQv/VUUNEwsP//X4+f+Jh4r/AAAA/yAZG/8MBgr/DwkM/xEKDf8iGx3/' +
    'Ihsd/xAJDP8PCAv/DggL/1YwCxYNEf8WDRH/Ihsd/yIbHf8WDRH/Ihsd/xEKDf8PCQv/DgcL/w8IDP8QCQz/VkULEwsP/xAJ' +
    'Df8OBwr/DwgL/xEJDP8iGx3/Fg0R/yIbHf8iGx3/Fg0R/xYNEf9XMQQWDRH/Fg0R/xYNEf8WDRH/V0sEFg0R/xYNEf8WDRH/' +
    'Fg0R/w==';
  // 左側原稿依穿戴順序疊合，共用同一張 128×128 畫布。
  const shaperSidePixels = [
    // 身體
    'HTsLJQ8T/yEOEf8gDRD/HgwP/x4MD/8fDQ//Hw0Q/x8ND/8fDQ//HQsO/xcHCv8eOg0iGx3/DQIF/xIEBv8VBAb/FQUH/xUF' +
    'CP8TBAf/EAMF/w8BBf8QAgT/EgMF/xYGB/8iGx3/HzYVIhsd/xsMD/8fDQ//HQ4P/yMQEP/osYv/6baR/+q6l//ru5j/6rmV' +
    '/+m4k//ptpL/6baS/+m5lv/qupf/+cai/x0MD/8gDg//IxAS/yEQEv8iGx3/IDQYJBET/yQPE/8LAAT/67mV//C7lv/zvZn/' +
    '8cCb/+u4k//qtJD/67aR/+u2kv/suJP/7LiU/+y4lP/rt5T/6rWS/+i0j//rtpH/9sii//fHn//zwZr/4bSP/xkMDf8dDQ7/' +
    'ITMaIhsd/xkJDP8fDA//FwQI/+29mP/supX/67mT/+u4k//suJP/7LiT/+q2kv/rtpL/6reT/+u3kv/qt5P/67aT/+q2kv/p' +
    'tZH/6reR/+u2kf/rt5H/67eS/+exkP8fDQ//HAwP/yIbHf8iMR4iGx3/Ig4T/yIQFP/ntI3/6bWP/+m0j//qtpH/6raR/+q1' +
    'kf/qtpH/6raR/+q2kv/rt5L/67iT/+u3k//qtpL/6raS/+q2kv/rtpL/6raS/+u3lP/rt5P/67iU/+u3kv/ps43/6LON/+m2' +
    'kP8kDRD/IQwP/yIbHf8jMR4fDxL/+9+t//LHov/svZv/7LiV/+u2kv/qtpL/67eT/+u3kv/rt5L/67eS/+q1kf/rt5L/6reS' +
    '/+u2kv/ruJP/6raT/+q3k//qtpL/67aS/+u3kv/rt5P/67eT/+u3k//rt5P/7LiU/+y7l//qupL/8L+T/yIbHf8kMCAiGx3/' +
    'GgwO//vLn//qsoz/6rSQ/+q3kv/ruJT/7LiU/+u3k//rt5L/7LeS/+u3k//qtZL/6reS/+q3kv/qt5L/67aS/+u3k//ruJP/' +
    '6raS/+u4kv/rt5L/6raS/+y4kv/rt5P/67eT/+q2kf/ptJD/6LSQ/+28m/8mEBL/Ihsd/yUvIR8ND/8sFBj/iWBG//DAmP/r' +
    'tZH/6raR/+q2kv/rt5T/67eT/+u3k//qt5L/6reS/+q3kv/qtpL/6raS/+q3kv/qtpH/6raS/+q2kf/qtpL/67eT/+q3kv/r' +
    't5P/67iS/+u3k//rt5L/67eS/+u3kv/rt5L/6raT/+u3k//vuZH/Ihsd/yYvIiQPEv8wFhf/7LiS/+y4k//ruJP/67iT/+u2' +
    'kv/qtpL/67eT/+u3k//ptZH/6raS/+u2k//qtpL/67aT/+q3k//qtpL/6raR/+q2kf/ptZL/67eS/+q3k//ruJT/67iT/+u3' +
    'kv/st5P/67eS/+y2k//rt5P/67eT/+u4k//qt5H/Ihsd/yIbHf8nLyIfDQ//LRcW/+u4lP/rtpH/67eS/+u3k//rt5P/6reT' +
    '/+u2kv/rt5L/6raS/+q2kv/qtpL/6raS/+q2kv/rt5L/6raS/+u2kv/rt5L/6reS/+q2kv/ruJL/67eT/+y4k//rtpL/6raR' +
    '/+q3kf/qtpH/67eS/+y3kv/suZX/7b2c/yIbHf8iGx3/KC4kIhsd/yYUFP82Hxz/6bSQ/+u2kv/suJT/7LeT/+u3k//rt5P/' +
    '67eS/+u3k//qtpL/6raS/+q2kv/qtpL/67eT/+u3k//rt5P/6raS/+q1kv/qtpH/6raR/+q2kv/ruJL/7LiT/+y3kv/st5P/' +
    '7LiS/+y3k//suJL/67eT/+q3k//qtpH/Ihsd/yIbHf8iGx3/KS0mIQ4R/yQTE//ruJD/6baR/+q3lP/rt5P/67eS/+u3kv/q' +
    'tpL/67iS/+u4kv/rt5L/6reT/+q3kv/qtpL/67eT/+u3k//suJT/67eT/+u2kv/rtpL/6raS/+q2kv/rtpL/67eS/+q2kv/q' +
    't5P/67eT/+u3k//rt5P/7LiU/+24lP/ruZT/67mV/+i3k//nuJL/Ihsd/yEOEv8qLSYhDRD/KBMT/+m0kP/ptZD/6rWR/+y4' +
    'lP/rt5L/6raS/+q3kv/qtpL/6raS/+u2kv/qt5P/6reT/+u3k//quJT/6reS/+q3k//qt5P/67aT/+u3k//qtpL/6rWR/+q2' +
    'kf/qtpH/6raS/+y4k//rt5P/7LeT/+y3k//ruJP/67eS/+u4k//suJT/6reU/+m4lf8VBQr/IQ8R/ystJiEND/8oExP/6LSO' +
    '/+m0j//ptZD/6raS/+q2kv/rt5P/67eU/+u3k//rtpP/6reT/+u3k//rt5T/67eU/+u3k//qt5P/6reT/+q2kv/rt5P/67eT' +
    '/+u2kv/qt5H/67aS/+q1kf/qtpH/6reS/+u3kv/suJL/6raS/+u3kv/st5P/7LeT/+y3k//ruZX/6rmV/xUGCf8hDhP/LC0m' +
    'Hw0P/ygTFP/otZD/6rSQ/+q1kP/ptZD/6raR/+u2kv/rt5P/67eT/+u4k//ruJT/67iT/+q3kv/rt5P/67aT/+q3k//rt5P/' +
    '6raS/+u2kv/rt5L/67aR/+q2kf/qtpL/67aR/+q2kf/rt5L/7LaT/+u3kv/qt5H/67eS/+y3k//st5L/7LiU/+u4lP/qupb/' +
    'FwUK/yAOE/8tLSYgDQ//JhES/+ezj//ptI//67WQ/+m2kP/qtZH/67aS/+q2k//qtpL/67eT/+u4k//rt5P/7LiU/+y3k//r' +
    't5P/67aS/+u2kv/qt5P/6reT/+u3k//st5P/67aR/+u3kv/rt5P/6raS/+q2kv/rt5L/7LeS/+u2kv/rt5L/67iT/+y3kv/s' +
    'uZT/7LeU/+u6lv8WBQn/IA4T/y4tJh8LD/8mERH/5rGM/+q0j//qtZD/67aR/+u3kf/rtpL/7LaS/+u3kv/rt5L/7LiU/+u3' +
    'kv/rt5P/67eT/+q3k//qtpL/67aS/+u3kv/qt5P/6raR/+q3kv/rt5L/6reS/+u3kv/qt5H/7LiT/+y4k//st5P/7LaS/+y3' +
    'kv/suJP/67iT/+y5lf/ruJP/67mW/xUECf8hDxP/Ly0mHgsO/yUREv/osoz/6bSP/+q0kP/qtZD/67aR/+u2kv/ruJL/7LeT' +
    '/+y4k//st5P/67aS/+u2kf/rtpL/67eT/+u3k//rt5L/67eR/+q1kv/qtpL/6raS/+u2kv/st5P/67iS/+y4kv/st5T/67eT' +
    '/+23lP/ruJL/7LaS/+y4k//suZX/67iU/+u4lP/quZX/FwUJ/yENE/8wLSYeCw7/JA8R/+izjv/ptI//6rWP/+q1kf/rtpH/' +
    '7LeS/+u2kv/st5P/67aS/+y3k//qtZH/7LeS/+u2kv/st5L/6raR/+u1kv/qtpH/6reS/+u3kv/qt5L/7LiT/+y4lP/rt5P/' +
    '7LeT/+25k//suJT/67iT/+u3kv/rt5P/67iU/+y5lP/suZP/67eT/+u5lv8VBQr/JA8U/zEtJh8LD/8lERL/57KN/+m0j//q' +
    'tZD/67WR/+q2kf/rtpL/67aR/+u2kf/stpL/67eS/+y3kv/st5L/7LeS/+u4kv/rtpL/67aR/+q1kf/rt5L/67eS/+u3kv/r' +
    't5P/7LiT/+u3k//ruJP/67iU/+u3k//ruJP/7LeS/+y2kv/rt5P/67iT/+u4lP/rt5P/67iU/xUFCf8hDhP/Mi0mHwwO/yYS' +
    'Ev/mso3/6bSO/+mzj//qtZD/67aR/+u3kf/rt5L/7LeS/+y3kv/ruJL/7LaR/+y3k//suJP/7bmU/+u2kv/qt5H/67aS/+q2' +
    'kv/qtpL/67eS/+u3k//suJP/7LiT/+u4lP/suJL/67eS/+y2k//qt5H/67eS/+y2kv/rt5P/7LmU/+u4lP/qtpT/FAMJ/yAO' +
    'E/8zLSYeCw7/JRES/+eyjf/ptI//6rWP/+q1kf/rtpH/67aR/+u3kv/rt5L/7LeT/+y4k//rt5L/67eS/+y3kv/ruJP/67aS' +
    '/+q2kf/ptpD/67aS/+u3kv/rt5L/7LiU/+y4lP/st5P/7LiT/+u3kv/suJP/67eS/+q2kf/rt5L/67eT/+u4lP/ruJT/67iU' +
    '/+q4lP8VBAn/IA8T/zQtJiAMD/8lERL/6bOP/+m0j//ptJD/6rSQ/+u2kf/rtpH/7LeS/+y3k//st5P/67iT/+y4kv/suJP/' +
    '67eT/+u3kv/rtpL/6raR/+u2kv/rt5P/67eT/+u3kv/ruJT/67mU/+u4lP/quJP/67aT/+u3kv/stpP/67eS/+u2kv/ruJT/' +
    '67iT/+y3lP/qtpP/6beS/xMECf8hDhL/NS0mHwsO/yQQEv/ps4//6rSP/+q1kP/ptJH/67aR/+u3kf/rtpL/67eT/+u3kv/s' +
    't5P/67eT/+y3k//suJT/67eT/+y3kv/rt5P/7LiU/+u6lv/suZX/67eT/+u2lP/stpT/7LmV/+u5lP/suJP/67eT/+u2k//s' +
    'uJP/7LeT/+y5lP/suZT/67iT/+m1kf/ntJD/FwQJ/yYQFP82LSYfDA//JBMT/+izjv/ptZD/6bWR/+u1kf/rtpL/67aS/+q2' +
    'kf/rt5P/67eS/+u3kv/rtpL/67eS/+y4kv/st5P/67eT/+u3k//ptZL/6LSO/zYcHf85Hh7/OR0e/zEaHf8cDxP/6rSP/+u1' +
    'kP/rtZD/67WR/+u2kv/st5P/7LiT/+24lP/su5X/4KiG/8qKbv8eChD/IxAT/zctJCENEP8mERP/67qU/+u3k//qtpL/6rWR' +
    '/+u1kf/qtZH/6raR/+u3kv/suJP/67iS/+u3k//stpL/67eT/+u2kv/qtpH/67aS/+q5mP/iqYv/MxcX/ycREv8kEBP/GQgM' +
    '/ygUFv/lsY//7LiU/+y2k//stpL/7LeS/+25lP/tupb/7LuX/+3Anf9pTkf/EwMJ/zgvIiUTFP/rtpP/67aT/+q3kv/rt5L/' +
    '67eS/+u2kv/rt5L/7LeT/+u3k//rt5P/7LaT/+u3k//rtZL/6rWR/+mzjv+gWEX/omBM/+/Amf/quZb/6riV/+m4lP/ltZD/' +
    'IRAS/9qlhf/supf/7LiU/+y3kv/rtpH/67iT/+u4lf/pu5r/dFZP/ykUFv85LyIiDhD/67aT/+u2k//pt5L/67aS/+u3kv/r' +
    'uJP/67eT/+u3k//st5P/67eS/+q2kv/rt5L/67eS/+y5lv/su5j/pGJO/6liTv/rtpH/6rSO/+q1j//ptJD/9sCd/yYRFP/F' +
    'lHn/67aS/+y2kv/ruJP/7LmW/+u5lv/qt5T/57SO/1k4L/8jEhT/Oi8iIg4P/+u2k//rtpP/6raR/+u3kv/rt5L/6raT/+q2' +
    'kv/rt5P/7LeT/+u2kv/rt5L/7LeS/+u3kv/rtZH/6reS/+u3k//rt5P/6bOP/8J9Y//Ael7/6bKP//O7mP8YDQ3/wZR2/+u0' +
    'jf/rtpH/7biT/+26lv/tvpz/+Mim/5JYSP9wSD//Ihsd/zsvISIOEP/rtpP/67aT/+u3k//rt5P/67eS/+u3kv/qtpP/67aT' +
    '/+u3k//rtpL/67eS/+y3k//st5P/6raR/+q1kf/qs4//6bOP/+ewjf/dpYb/1Jl5/+q4l//4wqD/JxAT/8ibfP/rtpH/67SQ' +
    '/+qzjv/qtI3/xIJf/8yIbP8eDQ//Ihsd/zwvICEOEv/rtpP/67aT/+q3kf/suJP/7LiU/+y4lP/rt5P/67eS/+y2kv/stpL/' +
    '67eS/+u3kf/qt5L/6raR/+q1kP/ptI//6bOQ/+myjv/os4//6LSP/+m4lv/2waH/LhIW/9Cig//su5j/7LaT/+y3kf/stY//' +
    'wntd/8aGa/8TCQv/PS8fIQ4R/+u2k//rtpP/6reU/+u2k//rtpH/6rWR/+u3k//rt5L/7LeS/+u3kv/qtpL/67aR/+u1kf/r' +
    't5P/67iU/+y4lP/quJL/6reT/+m3lP/ouJP/IA8T/xYLDP9+Oyv/6rGK/+u1kP/ruJP/77uZ/8CCY/8rFBb/JxES/z4vHyUO' +
    'Ef8iGx3/67aT//3Kov/st5P/67iU/+y4lP/rt5P/67aS/+u2kv/rtpH/6raR/+q2kf/rtpL/6raR/+q2kv/ruJP/6bWS/+ix' +
    'jv/mror/5K+I/xwKEP8NAAP/5KyJ/+q2kv/qtpP/6K+P/9mefv+nX0j/JxMU/yUPEf8/MBwiGx3/IQ8R///Ko//qtpP/67aR' +
    '/+u3kf/qtpL/6raS/+q1kf/qtZH/6reS/+u4lP/quJT/6baS/+m0kP/ps4z/Hg0R/yUOEf8oEBP/KRIV/8J3Wv+1clf/6bmX' +
    '/+y7m//ptpf/FggL/x8PEf8dDhD/QDEbHQ0Q/yIbHf/0wJn/6rmW/+u4lP/rtpL/6raT/+q2k//rtpL/6rWQ/+m0j//osYz/' +
    '6reU/+++m//wwJv/GQsQ/xkIC/8VCAv/FQcI/7p4XP+3blH/88CY/7yEaf+6dF3/FQkO/yYSE/8oExP/QTIYIAwO/yQQEv/l' +
    'tZP/67iV/+q3kv/qtZD/6rWR/+q2kv/ptpL/57OO/9iZdv/VlnX/tGpS/7VtVP+2blX/tG5W/7RwV/+4dFr/IQwP/yMND/8h' +
    'DhD/IA8R/xsMDv8iGx3/QjMVIhsd/ywQF/8tFxb/NRwc/zYcG/80Ghn/NRsa/zEbG/83Hx3/rm1T/7JxWf+3clj/t29W/7Zt' +
    'VP+2bVT/bT80/zwgIP8iGx3/Ihsd/yIbHf8iGx3/QzQRIxET/x8OEP8eDhD/HQ0P/xwND/8eDhD/IxAS/ygTFf+valL/rWpT' +
    '/7VvVv+3blX/t2xS/7lxVf9dMyz/JBAT/yIbHf9EOwkaDA3/unRc/756YP/hpoT/2Zh2/+rd1v/t4tz/ZVVW/xYLDf9FOwkj' +
    'EBL/woFm/8J+Yv/bmHL/1ZNz//Ho5//27u7/kYOF/xcFCP9GOwsVCg3/xoRq/8mFav/38vD/+vf2/6OUlv+kk5b/vK+y/9PK' +
    'zv8jEBL/JREW/0c5DSkVF/9KLiv/woZy//Tp5f/w49//uKan/7GEcf/On4b/zKGL/6uAbv+dcGL/IRAU/yANEP9IOQ4nEhX/' +
    'TjEt/8aSev/4+Pf/+/v6/66Cb/+1gWz/46yI/+Suiv/jrYj/3aaF/ysUFf8jDxL/Ihsd/0k5DhwOEf+HeXz/8e3x//Hu8f+l' +
    'ZlP/pWtW/+SvjP/osY7/57KP/+eyj//mtJL/LhkX/x8QEP8iGx3/SjkOJAkO/6GVmv/28/T/9PHx/61sWf+5eGP/6bqY/+q4' +
    'lf/otpP/6bOR/+i0kf/nsY7/8LmW/yIbHf9LNxAiERT/GgcI/+nh3//x7e3/9vP0//n39/8pFBf/JRET/+mzj//pso7/6bOP' +
    '/+q0j//ptZL/6bWS//vCnf8iGx3/TDcQHw8S/xYFBv/07e7/8/Dx//Tx8f/y7+//Ig4S/x8OEf/ptJD/6raR/+u2kf/qtpH/' +
    '67WT/+q2k//8w53/Ihsd/003ECEOEv8UBAb/9PPz//Tx8f/18fH/9PHx/yYQFf8iERT/67WQ/+q3kf/qtZH/67eT/+m0kf/p' +
    'tpH/+8Oe/yIbHf9ONxAhDhL/FQIE//T09P/18vL/8+3u/+/q6/8hDBD/IRIV/+y6lv/suZX/7LeT/+u2kv/qtZL/6bSR//zE' +
    'nf8fDRD/TzcQHw4R/xQCBf/18/P/9fLz//Lv7//w6uz/EAAA/xAGCP/yvZb/7LmW/+u3k//qt5P/67WR/+m1kf/6wp3/IA4Q' +
    '/1A3ECEOEf8VAQL/8+fr//Lv7v/29PX/+Pf3/5eJjf+XXEv/pF9G/+ixi//qtI7/6rWR/+q2k//quJP/+cGe/yANEP9RNRIa' +
    'CQ7/FAgL//b09f/59/b/8e3u//Lv7//z7/D/8+7v//j39/8cCxH/OCUj/+q4lv/qtpP/6raR/+q1kP/pt5L/+sWh/x8ND/9S' +
    'NRIjEBT/JRIX//f39v/39PX/9/T0//Tx8v/z8PH/8ezt/+/q6/8aCg7/QCUj/+q0kf/rtpH/67WS/+q1kf/qtI//+sOe/yEN' +
    'EP9TNRIYCQ3/Fw0P//Pr7f/17e//9vLz//bz8//18/P/8Ovs/+zl5/8YCQz/Qyok/+GggP/qtI//67eS/+y5lf/su5j/+sKd' +
    '/yAOEP9UNRQjDxP/JBIU/4Rzev+CcXf/gHB2/3xscv96a3H/b2Bn/z4uNP/3xaL/9b+X/+qyjf/qs47/67OO/+u0j//qtI//' +
    '6raT/+y8m/80IB//JA8T/1U1FB8OEv8eDhH/hXV6/4h3fP+LfID/inyA/4l6gP+AcXf/IA0R/+i2kv/quZT/6raR/+u1kv/q' +
    'tZH/7LeS/+u2kv/qtpL/6LSP/y8cGv8gDxH/VjUUGgoO/xgMDf+mnKD/qJ+i/6qhpf+spKf/rKWn/ycTFv8sFRT/56+I/+ex' +
    'jP/ps43/6rWQ/+q2kf/rtpH/6raR/+q2kv/ptpP/MSAd/yIQEv9XNRQeDhH/IRAT/6uhpf+roaT/q6Cl/6uhpf+pn6P/Iw4T' +
    '/yEQDv/tupP/6LWR/+mzj//ps5D/6rSP/+q0kP/qtZH/6reT/+q2lP8xIB7/IxAS/1g1FB4PE/8jERT/rKOn/6uipv+qn6T/' +
    'qZ6k/6mfo/8kEBL/MxgZ/719Yf/rupb/6raS/+m1kP/ptpL/67aT/+q3k//ptpP/57KO/zIhH/8kEBP/WTUUHg0Q/yAQE/+q' +
    'oKT/qp6j/6ugpP+toqf/r6aq/35vcv9QQj//Ti0n/+Wvif/osIv/6LOP/+m1kP/ptZL/6bWS//LAm/9fPzj/KBUX/yETE/9a' +
    'NRIcDA7/GgwP/6ebof+qnqP/rKGl/6yhpv+to6j/r6er/25hZf8kDxL/6LmX/+m4l//otpT/6LSQ/+i0kP/ot5T/+8Wg/ykQ' +
    'FP9bNREdDA//Gw0P/3BfY/9xYGL/rqSo/6ujpv+so6b/r6eq/7Oprf+zq63/JhQX/yERE/8hERL/IhES/ykTFf8oExX/GwwP' +
    '/1w2EDkqLv90ZGv/c2Fl/6qfo/+pnqP/qp+k/6ugpf+upKj/sKeq/yoSFf8nERT/Ig4R/yEOEP8iDxH/Ig4R/x0MD/9dNw8h' +
    'ERT/Hg4R/5iLkP+rn6P/raKm/6yipv+soqb/q6Gl/66lqP+xqKz/sqqu/6San/+XjZT/HQoN/xoLDv9eOQ0XCw7/loqR/66l' +
    'qf+upaj/rKOm/6yjpv+soqf/raKn/6qfo/+dkZb/k4aO/xsJDf8dDRD/XzkNJxEW/1hHTf9hTFT/YU1T/2VQV/9oVFr/aVZb' +
    '/2pVW/9kT1b/YEpQ/1lFTf8ZCQ3/Hg0Q/2A5DSQRFP9hTlL/bVlg/2xZX/9qV13/aFRZ/2ZRV/9mUVb/aFNX/2lVWf9pVFr/' +
    'JhEV/x4NEf9hOgwiERX/FQsM/+i2kv/osYr/6bKN/+u2k//qtZD/67eT/+u2k//mso//HgwP/xwMDv9iOgwoFxf/IBAR/+i2' +
    'lf/qtpH/6raS/+u2k//qtpL/6rWS/+m0kP/ntpL/IA4R/x0ND/9jOgwqFxf/IA8Q/+i2lf/qt5T/6raT/+u1kv/ptJH/6bWS' +
    '/+m1kv/puZf/Ig8S/x8NEP9kOgwpFhj/Hg0P/+a0kv/qtZL/6bWS/+u3k//quJT/67eT/+m1kv/otpT/Iw8R/x0NEP9lOgwq' +
    'FRj/HQ0O/+m1k//ptZH/6raS/+q3k//rtpL/67aT/+q2kv/ptpX/Ig4R/x8OEP9mOgwrFhf/Hw8P/+m3lf/rt5P/67eT/+q2' +
    'kv/rt5P/67eT/+y4lP/pupj/JRAR/yEOEf9nOg0sFxj/Hw4P/+Oqi//ptJD/67eS/+m2kf/rtZH/6rWQ/+q0kP/ot5X/JA4Q' +
    '/xoKDv8iGx3/aDoOLhka/yAOEP/Njm3/15h3/+q4lf/suJT/67iU/+u4lP/ruJT/67iU/+m1kf/4w57/JQ8T/yIbHf9pNxEz' +
    'HR//LhYW/ywUFP+Ma1b/pH1j/+WuiP/mrYn/6raS/+q2kv/rt5P/67eT/+u4lP/rt5T/6raS//rCoP8fDRD/Ihsd/2o3ESgV' +
    'F/8hDxH/IQ8R/7uKb//ps43/6rWR/+q2kv/qtpL/67eS/+u2kv/quJP/67eT/+u4lP/rt5P//cOd/yIPEv8iGx3/azUTHAoO' +
    '/yAMD/9cLir/5LOQ/+a2lP/otZL/6rWQ/+qzj//ps4//6rSQ/+q1kf/suJT/67iT/+u4k//qt5T/6beS//rDnP8fDRD/Ihsd' +
    '/2w1ExwMD/8bDA//5a2J/+iwif/qtJD/6raS/+m3k//qtpP/67eT/+q3kv/quJP/6raS/+q3kv/rtpH/6raT/+m3kf/7xJ7/' +
    'Ihsd/yIbHf9tNRMjDhD/KBIV/+y9mf/rupf/6raQ/+m1kP/ruJT/67qV/+u7l//ruZX/67mU/+q2kv/rtY//6rWP/+u4lP/q' +
    'uZb/+MCY/yIbHf8iGx3/bjUTGgoN/x0MDv8KAAL/DAAE/w8ABP8MAAL/BQAA/wQAAP8BAAD/BAAA/wsAAv8PAAT/EQAF/w8A' +
    'BP8HAAH/AgAA/wIAAP8eDA//Ihsd/281EiENEP8eDA//GQwN/xkLDP8aDA7/HQwO/x4ND/8eDhD/HgwO/x4ND/8eDQ//HQ0P' +
    '/x4ND/8gDg//IA4P/x8MDv8gDQ7/IA0P/w==',
    // 黑褲
    'WDYRDg0N/w0NDf8ODg7/Dg0N/wwNDf8NDg3/DQ0N/w4ODP8MDQz/DQwM/wwMC/8ODQ3/DQ0M/w0ODf8MDAv/CwwL/wwMDP9Z' +
    'NhEODQ3/BwgH/05NTv8yLzP/Ly4w/01LTf9CQUL/QT9C/0VERP9FRUb/OTg5/yspLP8qJyn/HBoc/x4bHv8ODQ3/Dg0M/1o2' +
    'EQwMC/8LCwr/JSQl/xsbHP8bGhv/HBsc/x0cHf8gHiD/HRsc/xsaG/8cGhv/HBsc/xoZGv8UExT/FBMU/w4NDf8NDAz/WzYR' +
    'Dg4O/wcHBf8/Pz//LSwt/y4tLv8tLC3/Kyor/ygnKf8gHyD/IiEi/yQjJP8jIiP/IiEi/yEgIv8cGRz/GRca/wwNDP9cNhEN' +
    'DQz/BgUF/z8/Qv8uLS7/Li0u/y4sLv8uLS//Ly4v/y0sLv8tLC3/JCMk/yMiI/8iICL/IB8g/xsaG/8bGBv/DgwN/102Ew0N' +
    'DP8FBgT/Pz4//y4tL/8vLS//Ly4v/y4tL/8wLy//Ly4v/y4tL/8sLC3/JyYn/yIgIf8gHiD/Gxkb/xsZG/8XFRb/CwoL/wwM' +
    'C/9eNhMODg3/CwsL/zQyNP8vLjD/Ly0u/y0rLf8ZGBn/Dg4P/ysqKv8xMDD/Li4u/yopKv8pKCn/JiUl/yAfIf8ZGBj/Dg0N' +
    '/wwMDP8NDQ3/XzgRDg4O/zw8Pf8+PD3/MjI0/x0dHf8NDQz/PDs8/z08Pv8yMTP/MjEy/1FRU/9oZ2n/Ly0v/ykoKf8hICL/' +
    'CwsK/w0MDP9gOBEODQz/OTk6/zk4Of8rKiv/GRgY/w4NDf8eHR7/IiEj/xUUFP8SEhP/Hh0e/ygnKP8WFRX/EBAQ/xIQEv8K' +
    'Cwr/DQwN/2E4EQ4NDP82NDb/NjQ1/y4uLv8eHR7/EREQ/zUzNP8yMTP/KCcp/ygnKP8kIyT/JCIk/yQiJP8iISP/HRsd/w0M' +
    'DP8NDg3/YjcSDg4O/w4NDP8rKyv/Li0u/y0sLf8cHBz/EA8Q/zAvMv81MzX/Kikr/ygnKf8nJyj/Jycn/yUjJf8mJCf/HRse' +
    '/w8OD/8MDAz/YzcQDQ0M/xcWGP8cGxz/JyYo/y4sLv8rKSv/KCgp/xQTE/8SEhL/Dg4N/w4ODf8NDQ3/DAwL/wwMC/8MDAv/' +
    'DAwL/2Q4DwwMC/8NDQz/HR0e/ywrLP8rKiv/Kyor/yopK/8pKCn/JyYo/yQjJv8hHyL/HRse/xkXGf8XFhj/Dg4N/2U4DwwM' +
    'DP8MDAv/Hx4h/yEeIf8sKiz/Kyor/ykoKf8qKCn/JCMl/yMiJP8hHyH/IR4g/xoYG/8XFhn/DQwM/2Y5EAwMC/8YFhj/GBYY' +
    '/xgXGP8cGxz/JCMk/yMhI/8kIyT/JCMk/yEfIf8gHiH/HBod/xoXGv8TExP/Dg4O/w8ODf9nNxIQEA7/Dg0N/0FAP/9CQUH/' +
    'Pz4+/zIxMv8rKiv/IB4g/x0dHf8TERP/Dw4P/w4NDP8MCw3/DQsN/xAOEP8UExT/DAwM/wwMDP9oNhMODg3/Dw8O/yknKP8m' +
    'JSb/JSQn/yUjJf8jISP/IiAi/yIgIf8hISL/HRwe/xkXGP8YFxj/GRgZ/xYVFv8UExX/Dg4O/w0MDP8NDQ3/aTYRDg0N/wwM' +
    'DP8MCwv/DAsL/wwNC/8MDAz/DAwM/wwMC/8LDAr/CwoK/wwMC/8MDAz/DAwL/w0NDP8NDQz/DAwN/w0NDf8=',
    // 紅鞋
    'ZDwIJwoK/yUJCv8mCgv/KwoK/ysLC/8rCgr/JgkJ/yQJCv9lPAsnCgn/WUdK//Hv8P/n5eb/6uzt/y0KC/+PFiD/iRQc/ywJ' +
    'Cv8tCQn/MAoL/2Y8DS0MC/9LNzn/uba3/7u3t/+5uLn/JAoL/7AYJP+wGSP/nRYg/6URHP9iEBb/JAgI/yUICf9nPA0jCQn/' +
    'UD4//8bHyf/JzMr/xMrJ/z4LDP/GHCf/uhoi/7caIv+3GSL/bw4Y/ycJCf8vCwz/aDoPKwsL/ygLC/8lCQn/JggI/ykKC/8p' +
    'Cwv/LQsL/0UJDv+YExz/lxEc/6IVH/+jEx3/hhAc/ycKCv8pCQv/aTkQHwcH/ycKC/8rDA3/gSgs/1UdH/8nCwz/Yg8U/2ER' +
    'GP+oGSH/ihAb/4YOGP9iDRX/ZA4W/1kMFP8rCgv/KwoL/2o2EycJCv8wDA3/LAgJ/6yiov84Li3/OC0u/zEJCf9GCgz/fhMb' +
    '/7McJP+1HSb/gDo7/1wUGP9TFBn/qRog/6cXIf+UEh3/LwwM/zEMDf9rNBUoCgr/JAUD/2QPGP+eFCH/nhYe/6UfJf+hGiH/' +
    'oBgh/0ENEP9bDBL/jRIa/4MXH/98Fx//nRkf/8ZiWv/MZmH/lxwi/5EaIP9sEhn/KAkK/yUJCP9sNBUaBQX/GgMD/4A6O/++' +
    'Q0T/rC8z/6ouMv+tLi//tDQ5/2QxMP9yJyf/mSww/5MvMf+DKSr/qDAz/8pta//Lb2v/kDAx/4YuMf96LC7/MgkJ/y8KCv9t' +
    'NBUpCgn/GAAA//Px8f/4+Pj/9vX1//b09f/w8O//9fT0/+De3v/Qzcz/zMjI/8/Nzf/U0dH/2NfX/+bl5v/k5OP/5ubl/+rq' +
    '6f+5tLX/GwAA/yEICP9uNBUiCQj/IwgI/yMHCP8jBwf/JAcI/yQHB/8lCAf/JQgI/yMICP8iBwj/IwgI/yQICP8lCAj/JQgI' +
    '/ycIB/8mBwj/JQgI/yUHB/8mCAn/JggI/yUJCf8=',
    // 帽 T
    'QUIIKQcK/y0IC/8uBgv/LgYK/y0HC/8rBwv/LAYL/y0HCv9CPQ4tCAr/MAkM/ysJDP8rCQz/KwcK/64bKP/eKjP/1yUw/9Ek' +
    'MP/QJTH/1Ccy/9okMP9iDRT/LAUL/0M9DyMHCv8lCAn/KwwN/zALDP8pCwz/yiUv/84kLP/PJSz/zyQs/9AkLf/RJC7/0yQv' +
    '/5UXIf8kBwn/MwoL/0Q8EDAHDP+bEx7/qRUh/9YsNP/TJzH/0SQu/9AgJv/IGST/xRgi/8QYIv/BGCL/wBgi/7wWIP+pEx3/' +
    'QAkM/0gKD/9FOBUvBwn/KAcK/ywGCv8rBgr/yyIs/8seKP/KHib/wxoi/8AWH//EFyP/xRgi/8cZIv/FGCL/xBgi/8AXIf/A' +
    'FyH/wRci/68THf+DDhv/VQoR/y0HC/9GOBUpBgr/YgoQ/5MPGv/HHCX/xRkj/7wZIv+7FyP/sBQf/6kRH/+uEh7/qBMe/6ET' +
    'Hv+iEx//qRQe/8MWIf/AFh//vBch/5EPG/99Dhr/XAwT/zAIDP9HNhc4Cw7/NAkL/5wUH//GGCP/wRkl/8QeKP/AFiL/thId' +
    '/7gVI/+VER//hQwb/4UMGf+IDhz/kRAd/5QOHP+TDhz/kw4c/5QOG/+WEB3/kg8d/4kOG/9hCxT/MgkM/0g2FyQGCP8vBg7/' +
    'mQ8b/5cQG/+VER3/iQ8b/3cPHP8mBgr/MggM/zcHDP82Bwz/NAcM/zAIDf9kCxf/YwsW/4oNHP+LDRz/jA8d/44OHf+REB7/' +
    'hg0b/2ALE/8vCAv/STUYMgkN/3YRF/+mFB//fQ0Z/1kMFP9MCBH/NAgN/zEIDP+HDx3/fQwc/6IQH/+pER//sRIf/4oRHv8z' +
    'Cw7/LQgM/3gMG/+NDRz/jQ4c/40OHf+KDx3/RAkO/0AIDf88Cg7/SjYWKgkM/ygHC/+IEBv/SgkO/0wKEf83CQ3/ew0a/3oM' +
    'Gf9+Dhn/qREd/6kRHv+fEBz/gg8c/ysJCv8jCAn/bQ4b/4gMHP+MDh3/iw4e/40QIP88Cw7/NwoL/0s2FSkIDP8gAwf/rKCe' +
    '/5ERIP+RER3/mhEe/4cPG//THCj/zhgk/9oxOv/LHCj/whok/6UUHv91Cxj/ew4e/zcKEP+SDRz/jw0b/5AOHP9HCxL/KgcJ' +
    '/0w2FDIND/8qCAn/1NTU/58UIf+SDxz/VwoU/6gTIP/YMDr/3Dk//84XIv/JGCP/xRch/64UH/+IDx3/khAk/zgJDv+ADB3/' +
    'SQsS/zUJDv84Cg//TTYTKAgK/yEBA//NzMz/qxUj/6kSHv9PCA//nQ8Y/9wmMf/SJC7/wBcg/8QYIP/DFiD/tBMf/4wOHf+J' +
    'DyL/JwYK/ywGCf83CQ3/QgkO/041EysJDP+hEyD/rBId/8jExf+hFSL/mRMg/zsGDf+ODxr/3i01/9UpMv/BFiD/wxYh/8IX' +
    'If+wEx//ig8c/4sQIf8zCA3/MwkN/zgIDv9PNRExCAz/ohIe/6cMHP/FwcL/qxck/6ATHv9dCxT/UQgQ/9omMf/RISr/xRYi' +
    '/8QWIf/AFh//rxMe/4kOHP+NDyH/NAgN/1A1ESsHC/+bEhz/og0c/8G9vv+nFSP/mxMe/4IQHf8wBwz/zx0q/8EaJv/AFyT/' +
    'uBMg/7USHv+sEh3/kQ8c/5UQI/8vCAz/UTURJwYK/5QTH/+gEh//vba2/6QUIP+aER3/jRAc/zYIDf/cHi3/yBok/8MVH/+5' +
    'ER3/sxMd/6cRG/+JDRr/kQ8i/zAIC/9SNRE2CQ3/jxQd/5EWIf/e4OH/nRIi/5QSIf+EEB3/NAkN/9AXI//BFiD/zyMr/84f' +
    'Kf/NHSb/uxYf/48OG/+VECH/LwkM/1M2ETMJC/8qBgj/qxIf/6MSH/+cEx//LQkO/4oNGv+3FCH/uhMd/70UHv+8FR//uxUf' +
    '/7oUHv+aDhv/kQ8d/2ULGP8sBwz/VDYRMAkM/ygHCP+0ER//kREe/3EOGP83Cg//mQ8c/7IRHP+4Eh3/uxMd/7sUHv+9FB7/' +
    'uxUf/5cOHP+UDh3/bQwY/zQIDf9VNhEyCA3/JwcK/7EQHv+GDxr/aQwW/y4HDf/IHSn/0CAr/88gK//QIy3/zSAp/8gfKP+4' +
    'Ex7/nA4c/58OHv9zDBn/MQcM/1Y2ETIHC/8iBwn/qhAf/40NGv+FDRz/NwgO/4gOG/+mEh//rBMe/6wTHf+mEh7/phAd/6oQ' +
    'Hv+BDRv/dAwZ/2gKF/8wBwz/VzYRMggM/y0JC/+TDBn/hA0a/3IOGv9MBxH/VgwU/3ELFP9yDBX/eg8Z/3AMFf9rChX/UQoS' +
    '/1kKE/9mDRX/cQsY/zEGDP9YOA4pBwr/fQ0a/4UQH/8/CxH/MAcM/zIHDP80Bwv/NAcM/zEHC/8xBwz/NQcN/zIHDP8vCQ3/' +
    'LAgL/1k4DjQHC/+ADRv/bw0b/yYGC/+3GSX/xh0n/8YcJ/+kEBv/iAwZ/4UMGf9qCxj/NgkN/zQJDf8wBwv/WjgOMggM/zUJ' +
    'DP81CAv/MQgM/2sOF//EHCX/vhkl/6MSHv+KDRv/jQ0a/3EMGv82Cg3/MgcM/zIIDP9bOA4uBwv/LwcM/zMIDP8yCA3/bQ4a' +
    '/9McKv/PGSn/uRQh/4wOHv+HDRz/bg0Z/zQIDf8wCAz/LwgM/1w8ByoHC/8sBgr/LQcK/y0IDP8tBwz/LQcM/y4HDP8=',
    // 黑色外搭
    'QkEICwsL/wwLC/8MDAv/Dg4N/w4NDf8ODQz/DAwL/wsMCv9DPwoNDAz/DAwL/xUTFP8uLC7/LSsu/ywqK/8qKSz/IyAj/w0M' +
    'Df8NDQ3/RDsODQ0N/w0MC/8MDAv/DQwM/zc1N/84Nzj/OTg5/y8tL/8tKy3/LSst/y4tL/8jISP/DAsK/w0LC/9FOBANCgz/' +
    'DQ0M/w0NDP8MDAz/FxMU/0NDQ/8/Pj//MC4v/y4sLv8sKyz/LSwt/y4sLf8lIST/Ih8i/w8ODf8LCgr/RjgPDg4N/w8ODf8W' +
    'FBX/FhUW/0RDRv82NTj/NTU2/y8uL/8tKy3/KSco/yMhJP8cGRz/FhQW/xgVGf8ODg3/RzcQDAwM/xUSFf8NDA3/EQ8P/0RC' +
    'RP9CQkT/NDM1/zQyNP8rKSr/IyAh/x0cHf8XFhb/ExIU/xYVFf8YFxj/EBAQ/0g2Ew0NDf8PDw7/HRsc/xsaGv9jYmT/X15e' +
    '/+vq6v8kIiP/MjEz/x8dHv8cGxv/EA8P/w8ODv8ODg3/ERAQ/w8PD/8ZFhj/DQwL/w8MDP9JNRUODQ3/Dg4N/xQUFf9NTE3/' +
    'TEtN/1VUVv9FREX/hICA/xYVF/8cGhz/EA8P/xYWFv8fHh//IiEi/x8eHv8WFBb/FRQV/yAeIP8aFhn/EhIS/w4NDf9KNBYM' +
    'DAv/HBwc/xwbHf8zMTP/EA8P/xISEf8QEBD/Dw8P/w4ODf8PDw7/Dw8P/ygmJ/88PD3/UU9S/1dVWP9GREf/MS8w/zEvMP8U' +
    'ExP/GBUX/xEQEP8ODg3/SzYTJiYm/w4LC/+srav/t7a2/x8cHv8fHR//GhoZ/yYkJf8sKiv/WFhZ/3JydP9ycnL/Ojs8/y4t' +
    'Lf8pKCr/KCUo/xsYGv8LCgv/DAsL/0w2ExoaGv8AAAD/nZ2b/7Gwsf8jICH/IiAi/xsZGv8iICL/NjQ2/2tsbv9pamr/Ojk6' +
    '/zIxNP8qKSr/KSYp/yknKv8cGhz/Dw8O/w4ODf9NNhMODg7/sK+v/zg2Of9BP0H/Kyos/yQgI/8HBwf/NDM1/zQyNP9KSEr/' +
    'SEhI/y4tLv8sKiz/Kigp/yIfIv8iISP/HRoc/wwMDP8ODQz/TjUUExMT/wsKCv+enJ3/Kycr/zM0Nf8sKiz/JiQm/xMSEf8x' +
    'MDL/MC8x/z8/Qf84ODj/Kikq/yspLP8qKSr/IyEk/yQhJP8dGh3/DQwM/w0NC/9PNBULCwr/JiQn/yspLP+vra7/OTg6/zMy' +
    'NP8sKyz/Hx0f/xkYGP8aGRr/GRgZ/zg3Of84Nzn/NjY3/zU0Nv8rKiv/IyAj/yMhJP8aGBr/DAsL/w0NDf9QNBUODg3/Kykq' +
    '/y0rLP+pp6j/MTAy/y0sLv8qKCr/Hhsd/xsaG/8YFxb/GRgY/zQzNf85ODn/Q0JD/0RBQ/80MjP/KCYn/ygnKf8cGh3/Dg4N' +
    '/wsNC/9RNBYNDA3/KSYo/y4rLf+qqKr/Ly8x/ywrLf8qKCr/Hxwf/xwbGv8SERH/EhIR/yooKf8wLzD/RURF/1NSVP9KS03/' +
    'Liwu/yopKv8mJCb/Gxgb/xMREv8NDQz/UjQWDQwM/yckJv8sKSv/qaip/zQyNf8yMDL/KCUo/x8dH/8LCgr/JyQn/ykoKv8w' +
    'LzH/MzIz/zY2OP89PD7/PTs9/zo6Ov84Nzj/KSco/xwaHf8SEhP/DQwM/1M0Fg4NDf8oJCf/Kygq/6qpqv8zMTT/MC8x/yAe' +
    'If8hHyH/Dw8P/ykoKv8oKCj/LCos/y0rLf8uLC7/Kyor/yknKf8pJij/KCcp/yQiJP8YFhn/Dw8P/w0MDP9UNBYODQz/KCQo' +
    '/ysnKf+rqKr/NjQ1/zAuMP8dGh3/HBkb/wgIB/8jIST/Jyco/ysqLP8qKSr/KCYn/yYkJv8mJCb/JiQm/yYlJ/8fHh//GRYZ' +
    '/xAQEP8MDQv/VTQVDAwL/yMhI/8qJin/q6ip/zk3Of8xLzH/HRsd/x8dHv8QEBD/Dg0N/wwMDP8JCQj/Dg0N/xkXGP8aGRn/' +
    'HBoc/xwZG/8bGBr/GBUY/wwLC/8NDAz/VjQVDQwM/yYjJv8qJyn/tbS1/zQyNP8rKSv/HBoc/wsLCv9lY2X/fn1+/42Mjf81' +
    'NDb/LSss/x8eH/8UFBP/DAwL/woJCf8NDAv/EA8P/w0NDP8ODg7/VzQUDg0N/yEfIv8gHSD/npyf/yknKv8oJij/IB4g/xEQ' +
    'EP84Nzn/Q0NF/0VDRv98e33/aGhq/0pJSv80NDT/JyUn/x4bHv8bGRv/FBQU/w0MDP9YNBQMDAv/Hxwf/yckJv+ura3/Kicq' +
    '/yMeI/8WFRf/CQkJ/zY0N/9CQUL/Pz4//zg3Ov8yMTP/Li0v/ykpKv8mJSf/Hxwe/xwZHP8QDw//CgoL/1k0FA0NDP8fHB//' +
    'Hxoe/zo2Of8LCQr/EBAP/w4ODf8PDw7/Hxwd/yQiI/8jIiL/IiEi/yMiIv8iISH/Hh4f/xwZG/8WFBb/FhMX/wwNDP8LCwv/' +
    'WjQEDAsL/w0MDP8MDAz/DQ0M/1o7DAsKCv8KCQn/FhMV/xgVGP8ZFxr/GRYY/xYUFv8VExX/EhAT/w0MDf8NDQ3/DQwM/1s8' +
    'Cg0NDP8NDAz/DAwL/wwMC/8NDAz/CwwK/wwMC/8NDAz/DAwN/wwMCv8=',
    // 右側五官原稿
    'K0IEXQYJ/3MJD/9yCQ//cQkM/yxCBmAIC/+/Gif/txEd/7gYJP91CxD/cgkP/y1DBmMIDf9pCA3/awkL/8IYIf9wCg//cgkQ' +
    '/y5GBGoIDv+jFRz/xxsh/4QOEP8vSAVpChD/uhoi/78VHf96Cg//cgoP/zBKA10KD/9nCg7/bwkO/zJDByQICP8eBwj/HwgJ' +
    '/yEHCf8eBwn/HgcJ/yAHCP8zRAcgCQr/HgcI/6ajpP+inp//MA8R/yIJCf8iCQj/NEUIKwgK/9rY2f/59fb/OQ8R//////8l' +
    'Cgv/JAoK/yIHB/81RQYpEhL/4+Pl//r5+f9DEhb/LQcK/ygICv82RgUzEhP/+/n6/3oRG/88Cg//LwgM/zdHBKqfof84DBD/' +
    'dA0X/yoICv8+SgQ8Bwj/OwgJ/zkICf85CAn/UG8BOQgJ/w==',
    // 紅髮
    'FTQHOQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/xU/AjkICf85CAn/FjQJOQgJ/zkICf85CAn/lwUX/5cFF/+XBRf/lwUX' +
    '/zkICf85CAn/Fj8DOQgJ/zkICf85CAn/FzYJOQgJ/7AGGv/7JjL/+yYy/7AGGv85CAn/OQgJ/zkICf85CAn/F0AEOQgJ/7AG' +
    'Gv85CAn/OQgJ/xg3DzkICf+wBhr/+yYy//smMv+wBhr/lwUX/zkICf85CAn/OQgJ/zkICf85CAn/sAYa/zkICf85CAn/OQgJ' +
    '/xkrCzkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/GTcQOQgJ/3gDFf+wBhr/+yYy//smMv+w' +
    'Bhr/lwUX/zkICf85CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv85CAn/OQgJ/xoqHjkICf85CAn/OQgJ/7AGGv+wBhr/sAYa/7AG' +
    'Gv/7JjL/+yYy//smMv+wBhr/sAYa/zkICf85CAn/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/OQgJ/zkICf+XBRf/OQgJ/7AG' +
    'Gv/7JjL/sAYa/7AGGv85CAn/OQgJ/xssHTkICf85CAn/OQgJ/7AGGv+wBhr/sAYa//smMv/7JjL/sAYa/7AGGv94AxX/eAMV' +
    '/zkICf85CAn/eAMV/7AGGv+wBhr/sAYa/7AGGv85CAn/lwUX/zkICf+wBhr/+yYy/7AGGv94AxX/eAMV/zkICf85CAn/HC4e' +
    'OQgJ/7AGGv94AxX/eAMV/7AGGv/7JjL/+yYy/7AGGv+wBhr/sAYa/3gDFf85CAn/eAMV/7AGGv+wBhr/sAYa/7AGGv85CAn/' +
    'sAYa/zkICf+XBRf/sAYa/7AGGv+wBhr/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/HS4fOQgJ/zkICf94AxX/eAMV/3gDFf94' +
    'AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv94AxX/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf+XBRf/sAYa/7AGGv+w' +
    'Bhr/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/x4sIjkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf94AxX/eAMV/7AG' +
    'Gv+wBhr/sAYa/7AGGv94AxX/eAMV/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AG' +
    'Gv+wBhr/eAMV/3gDFf85CAn/OQgJ/zkICf8fKiQ5CAn/OQgJ/3gDFf94AxX/eAMV/3gDFf94AxX/sAYa/zkICf85CAn/eAMV' +
    '/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/7JjL/+yYy' +
    '//smMv+wBhr/sAYa/3gDFf94AxX/OQgJ/zkICf8gKCc5CAn/eAMV/zkICf94AxX/eAMV//smMv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv85CAn/OQgJ/zkICf85CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/+yYy//smMv/7JjL/lwUX/3gDFf94AxX/OQgJ/zkICf8hJyk5CAn/OQgJ/3gDFf94AxX/sAYa//smMv/7' +
    'JjL/+yYy//smMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/7JjL/+yYy//smMv+XBRf/eAMV/3gDFf85CAn/OQgJ/yImKzkI' +
    'Cf85CAn/OQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AG' +
    'Gv+wBhr/sAYa/7AGGv94AxX/eAMV/3gDFf94AxX/eAMV/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa//sm' +
    'Mv/7JjL/lwUX/3gDFf94AxX/OQgJ/zkICf8jJAQ5CAn/OQgJ/zkICf85CAn/IysnOQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/' +
    'sAYa//smMv/7JjL/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv94AxX/eAMV/3gDFf94AxX/eAMV/3gDFf94AxX/' +
    'eAMV/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/7JjL/sAYa/5cFF/94AxX/eAMV/zkICf85CAn/JCMCOQgJ/zkICf8k' +
    'LCY5CAn/sAYa/7AGGv+wBhr/sAYa//smMv/7JjL/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa//smMv/7JjL/+yYy/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf94AxX/eAMV/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+XBRf/lwUX/3gD' +
    'Ff85CAn/OQgJ/yUsJzkICf+wBhr/sAYa/5cFF//7JjL/+yYy/7AGGv+wBhr/sAYa/7AGGv94AxX/eAMV/7AGGv+wBhr/sAYa' +
    '//smMv/7JjL/+yYy/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa' +
    '/7AGGv+XBRf/eAMV/3gDFf85CAn/OQgJ/yYrKDkICf85CAn/sAYa/7AGGv+XBRf/+yYy/7AGGv+wBhr/sAYa/3gDFf94AxX/' +
    'eAMV/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/OQgJ/zkICf+wBhr/' +
    'sAYa/7AGGv+wBhr/sAYa/zkICf+wBhr/sAYa/5cFF/94AxX/OQgJ/zkICf8nKyg5CAn/sAYa/zkICf+wBhr/lwUX/7AGGv+w' +
    'Bhr/sAYa/3gDFf94AxX/eAMV/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv85CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv/7JjL/OQgJ/zkICf+wBhr/eAMV/zkICf85CAn/KCopOQgJ/7AG' +
    'Gv+wBhr/OQgJ/7AGGv+XBRf/lwUX/7AGGv94AxX/eAMV/zkICf85CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv85CAn/sAYa/7AGGv+wBhr/sAYa/7AGGv/7JjL/sAYa/zkI' +
    'Cf85CAn/lwUX/zkICf8pKQw5CAn/OQgJ/7AGGv+XBRf/lwUX/7AGGv+wBhr/sAYa/7AGGv94AxX/OQgJ/zkICf8pNxw5CAn/' +
    'OQgJ/7AGGv+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/sAYa//smMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/+yYy//smMv/7JjL/OQgJ/5cFF/85CAn/KikLOQgJ/7AGGv+XBRf/lwUX/zkICf85CAn/sAYa/7AGGv+w' +
    'Bhr/sAYa/zkICf8qOBw5CAn/OQgJ/7AGGv+wBhr/OQgJ/zkICf94AxX/sAYa/7AGGv/7JjL/+yYy/7AGGv+wBhr/sAYa/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/7JjL/+yYy/7AGGv85CAn/OQgJ/zkICf85CAn/KycNOQgJ/zkICf+XBRf/lwUX' +
    '/5cFF/85CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv85CAn/OQgJ/ys5GzkICf+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/' +
    '+yYy//smMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+yYy//smMv+wBhr/sAYa/zkICf85CAn/' +
    'OQgJ/ywmBzkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf8sLgU5CAn/sAYa/7AGGv+wBhr/OQgJ/yw5GzkICf+wBhr/sAYa' +
    '/zkICf85CAn/eAMV/3gDFf+wBhr/+yYy//smMv+wBhr/sAYa/7AGGv+wBhr/OQgJ/5cFF/+wBhr/lwUX/zkICf+wBhr/+yYy' +
    '/7AGGv+wBhr/sAYa/zkICf94AxX/OQgJ/y0uBTkICf+wBhr/sAYa/zkICf85CAn/LTkbOQgJ/7AGGv+wBhr/OQgJ/zkICf85' +
    'CAn/eAMV/7AGGv/7JjL/+yYy/7AGGv+wBhr/sAYa/7AGGv85CAn/lwUX/7AGGv85CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/3gDFf85CAn/Li4EOQgJ/zkICf+wBhr/OQgJ/y45BDkICf+wBhr/OQgJ/zkICf8uPhY5CAn/eAMV/7AGGv/7JjL/' +
    'sAYa/7AGGv+wBhr/sAYa/7AGGv85CAn/sAYa/5cFF/85CAn/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/3gDFf85CAn/' +
    'Ly8DOQgJ/zkICf85CAn/LzkDOQgJ/zkICf85CAn/Lz4VOQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/OQgJ' +
    '/7AGGv+XBRf/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/3gDFf85CAn/MC8COQgJ/zkICf8wOQI5CAn/OQgJ/zA/FDkI' +
    'Cf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/OQgJ/7AGGv85CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/3gD' +
    'Ff85CAn/MS8COQgJ/zkICf8xPxQ5CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/OQgJ/zkICf+wBhr/OQgJ/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/sAYa/3gDFf85CAn/OQgJ/zIwATkICf8yQBM5CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv85CAn/OQgJ/zkI' +
    'Cf+XBRf/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf85CAn/M0ESOQgJ/3gDFf94AxX/eAMV/zkICf85CAn/OQgJ' +
    '/5cFF/+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/NEESOQgJ/3gDFf94AxX/eAMV/zkICf85CAn/' +
    'lwUX/5cFF/+wBhr/sAYa/7AGGv/7JjL/+yYy/zkICf+wBhr/sAYa/zkICf85CAn/NUESOQgJ/zkICf85CAn/OQgJ/zkICf94' +
    'AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv/7JjL/+yYy//smMv+wBhr/sAYa/zkICf85CAn/NkEBOQgJ/zZFDjkICf94AxX/eAMV' +
    '/7AGGv+wBhr/sAYa/7AGGv/7JjL/+yYy/zkICf+wBhr/sAYa/zkICf85CAn/N0YMOQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/' +
    '+yYy/zkICf+wBhr/sAYa/zkICf85CAn/OEYMOQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/+yYy/zkICf+wBhr/sAYa/zkICf85' +
    'CAn/OUYLOQgJ/3gDFf94AxX/sAYa/7AGGv+wBhr/OQgJ/zkICf+wBhr/OQgJ/zkICf86Rgs5CAn/OQgJ/3gDFf+XBRf/eAMV' +
    '/7AGGv85CAn/sAYa/7AGGv85CAn/OQgJ/ztHCTkICf94AxX/lwUX/3gDFf85CAn/OQgJ/7AGGv85CAn/OQgJ/zxHCTkICf94' +
    'AxX/lwUX/3gDFf85CAn/sAYa/zkICf85CAn/OQgJ/z1GCTkICf85CAn/eAMV/5cFF/85CAn/OQgJ/zkICf85CAn/OQgJ/z5F' +
    'CTkICf85CAn/eAMV/3gDFf94AxX/OQgJ/zkICf85CAn/OQgJ/z9ECDkICf85CAn/eAMV/3gDFf94AxX/OQgJ/zkICf85CAn/' +
    'QEQGOQgJ/zkICf94AxX/OQgJ/zkICf85CAn/QUQFOQgJ/zkICf85CAn/OQgJ/zkICf8='
  ];
  // 走路 GIF 的四張影格，已移除與畫布邊緣相連的白色背景。
  const shaperWalkPixels = [
    'FTQHOQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/xU/AjkICf85CAn/FjQJOQgJ/zkICf85CAn/lAcX/5QHF/+UBxf/lAcX' +
    '/zkICf85CAn/Fj8DOQgJ/zkICf85CAn/FzYOOQgJ/7AGGv/6JjL/+iYy/7AGGv85CAn/OQgJ/zkICf85CAn//////zkICf+w' +
    'Bhr/OQgJ/zkICf8YNw85CAn/sAYa//omMv/6JjL/sAYa/5QHF/85CAn/OQgJ/zkICf85CAn/OQgJ/7AGGv85CAn/OQgJ/zkI' +
    'Cf8ZKws5CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/xk3EDkICf94AxX/sAYa//omMv/6JjL/' +
    'sAYa/5QHF/85CAn/OQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/OQgJ/zkICf8aKh45CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv+w' +
    'Bhr/+iYy//omMv/6JjL/sAYa/7AGGv85CAn/OQgJ/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/lAcX/zkICf+w' +
    'Bhr/+iYy/7AGGv+wBhr/OQgJ/zkICf8bLB05CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv/6JjL/+iYy/7AGGv+wBhr/eAMV/3gD' +
    'Ff85CAn/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/OQgJ/5QHF/85CAn/sAYa//omMv+wBhr/eAMV/3gDFf85CAn/OQgJ/xwu' +
    'HjkICf+wBhr/eAMV/3gDFf+wBhr/+iYy//omMv+wBhr/sAYa/7AGGv94AxX/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/OQgJ' +
    '/7AGGv85CAn/lAcX/7AGGv+wBhr/sAYa/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/x0uHzkICf85CAn/eAMV/3gDFf94AxX/' +
    'eAMV/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv85CAn/lAcX/7AGGv+wBhr/' +
    'sAYa/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf8eLCI5CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/eAMV/3gDFf+w' +
    'Bhr/sAYa/7AGGv+wBhr/eAMV/3gDFf94AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/3gDFf94AxX/OQgJ/zkICf85CAn/HyokOQgJ/zkICf94AxX/eAMV/3gDFf94AxX/eAMV/7AGGv85CAn/OQgJ/3gD' +
    'Ff+wBhr/sAYa/7AGGv+wBhr/sAYa/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy//om' +
    'Mv/6JjL/sAYa/7AGGv94AxX/eAMV/zkICf85CAn/ICgnOQgJ/3gDFf85CAn/eAMV/3gDFf/6JjL/sAYa/7AGGv+wBhr/sAYa' +
    '/7AGGv+wBhr/OQgJ/zkICf85CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa' +
    '/7AGGv+wBhr/sAYa//omMv/6JjL/+iYy/5QHF/94AxX/eAMV/zkICf85CAn/IScpOQgJ/zkICf94AxX/eAMV/7AGGv/6JjL/' +
    '+iYy//omMv/6JjL/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy//omMv/6JjL/lAcX/3gDFf94AxX/OQgJ/zkICf8iJis5' +
    'CAn/OQgJ/zkICf85CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv+wBhr/eAMV/3gDFf94AxX/eAMV/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/6' +
    'JjL/+iYy/5QHF/94AxX/eAMV/zkICf85CAn/IyQEOQgJ/zkICf85CAn/OQgJ/yMrJzkICf85CAn/OQgJ/7AGGv+wBhr/sAYa' +
    '/7AGGv/6JjL/+iYy/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/3gDFf94AxX/eAMV/3gDFf94AxX/eAMV' +
    '/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy/7AGGv+UBxf/eAMV/3gDFf85CAn/OQgJ/yQjAjkICf85CAn/' +
    'JCwmOQgJ/7AGGv+wBhr/sAYa/7AGGv/6JjL/+iYy/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/6JjL/+iYy//omMv+w' +
    'Bhr/sAYa/7AGGv+wBhr/sAYa/3gDFf85CAn/eAMV/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/lAcX/5QHF/94' +
    'AxX/OQgJ/zkICf8lLCc5CAn/sAYa/7AGGv+UBxf/+iYy//omMv+wBhr/sAYa/7AGGv+wBhr/eAMV/3gDFf+wBhr/sAYa/7AG' +
    'Gv/6JjL/+iYy//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv85CAn/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AG' +
    'Gv+wBhr/lAcX/3gDFf94AxX/OQgJ/zkICf8mKyg5CAn/OQgJ/7AGGv+wBhr/lAcX//omMv+wBhr/sAYa/7AGGv94AxX/eAMV' +
    '/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/sAYa' +
    '/7AGGv+wBhr/sAYa/7AGGv85CAn/sAYa/7AGGv+UBxf/eAMV/zkICf85CAn/JysoOQgJ/7AGGv85CAn/sAYa/5QHF/+wBhr/' +
    'sAYa/7AGGv94AxX/eAMV/3gDFf85CAn/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/OQgJ/zkICf+wBhr/sAYa/7AGGv+wBhr/+iYy/zkICf85CAn/sAYa/3gDFf85CAn/OQgJ/ygqKTkICf+w' +
    'Bhr/sAYa/zkICf+wBhr/lAcX/5QHF/+wBhr/eAMV/3gDFf85CAn/OQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy/7AGGv85' +
    'CAn/OQgJ/5QHF/85CAn/KSkqOQgJ/zkICf+wBhr/lAcX/5QHF/+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf85CAn/6raS/+u4' +
    'lP85CAn/OQgJ/7AGGv+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/sAYa//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/+iYy//omMv/6JjL/OQgJ/5QHF/85CAn/KikrOQgJ/7AGGv+UBxf/lAcX/zkICf85CAn/sAYa' +
    '/7AGGv+wBhr/sAYa/zkICf/qtpL/6reS/+q2kv/qtpL/OQgJ/zkICf+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/+iYy' +
    '//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy//omMv+wBhr/OQgJ/zkICf85CAn/OQgJ' +
    '/ysnLTkICf85CAn/lAcX/5QHF/+UBxf/OQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/OQgJ/zkICf/qt5L/67iU/+q3kv/qtpL/' +
    '6reS/zkICf+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/+iYy//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/+iYy//omMv+wBhr/sAYa/zkICf85CAn/OQgJ/ywmLjkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf8c' +
    'CQz/OQgJ/7AGGv+wBhr/sAYa/zkICf/qtpH/6raS/+q3kv/qt5L/67iU/3IKFf85CAn/sAYa/7AGGv85CAn/OQgJ/3gDFf94' +
    'AxX/sAYa//omMv/6JjL/sAYa/7AGGv+wBhr/sAYa/zkICf+UBxf/sAYa/5QHF/85CAn/sAYa//omMv+wBhr/sAYa/7AGGv85' +
    'CAn/eAMV/zkICf8tLSchCQv/OQgJ/7AGGv+wBhr/OQgJ/zkICf/qtZH/6raS/+q2kv/qtpL/cgoV/3IKFf85CAn/sAYa/7AG' +
    'Gv85CAn/OQgJ/zkICf94AxX/sAYa//omMv/6JjL/sAYa/7AGGv+wBhr/sAYa/zkICf+UBxf/sAYa/zkICf85CAn/sAYa/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf8uLSccCQz/OQgJ/zkICf+wBhr/OQgJ/+q2kf/qt5L/6raS/+q2kv99Bhb/wxci' +
    '/6IPHP85CAn/sAYa/zkICf85CAn/6raS/zkICf94AxX/sAYa//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf+wBhr/lAcX' +
    '/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf8vLSYcCQz/IBIU/zkICf85CAn/OQgJ/+q1kP9yChX/' +
    'cgoV/8MXIv/DFyL/aA0V/+q3kv85CAn/OQgJ/zkICf/qt5L/6reS/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/zkICf+wBhr/lAcX/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv94AxX/OQgJ/zAtJhwJDP8gEhT/OQgJ/zkICf/q' +
    'tZD/6rWR/3IKFf9oDRX/aA0V/+q3kv/qtpL/6reS/zkICf85CAn/6raS/+q3kv/qtpH/6rWR/zkICf+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv+wBhr/OQgJ/7AGGv85CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/3gDFf85CAn/MS0mHAkM/yAS' +
    'FP85CAn/OQgJ/+q1kP/qtZH/6raR/+q2kv/qtpH/6raR/+q2kv/qt5L/6reS/+q3kv/qt5L/67iU/+q2kv/qtpH/OQgJ/zkI' +
    'Cf+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/sAYa/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv94AxX/OQgJ/zkI' +
    'Cf8yLSYcCQz/IBIU/+awjf85CAn/6LOP/+q1kP/qtpH/6reS/+q3kv8jBgb/IQkL/yEJC/8hCQv/IQkL/yMGBv8mCAn/6raS' +
    '/+q3kv/qtpL/OQgJ/zkICf+wBhr/sAYa/7AGGv+wBhr/OQgJ/zkICf85CAn/lAcX/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa' +
    '/3gDFf85CAn/OQgJ/zMtJhwJDP8gEhT/6LKO/+m0j//qtZD/6rWR/+q2kf/qtpH/IQkL/yEJC/8xCAv/oJ2c/6WhoP8jBgb/' +
    'IQkL/+u4lP/qtpL/6raR/+m1kP/qtpL/OQgJ/3gDFf94AxX/eAMV/zkICf85CAn/OQgJ/5QHF/+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/NC0mIQkL/yASFP/os4//6bSP/+m0kP/ptJD/IwYG/yEJC/8hCQv//////zsJC//2' +
    '9vb/3NnY/ywICv/qt5L/6reS/+q2kv/qtpH/6raS/+q3kv85CAn/eAMV/3gDFf94AxX/OQgJ/zkICf+UBxf/lAcX/7AGGv+w' +
    'Bhr/sAYa//omMv/6JjL/OQgJ/7AGGv+wBhr/OQgJ/zkICf81LSYcCQz/IBIU/+izj//ptI//6rWQ/+m0kP/qtpH/6reS/yoI' +
    'Cv8uCAr/PAkL//n5+f/i4N//IBIU/+u4lP/qt5L/6reS/+q3kv/ruJT/6rqZ/zkICf85CAn/OQgJ/zkICf85CAn/eAMV/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/+iYy//omMv/6JjL/sAYa/7AGGv85CAn/OQgJ/zYtJhwJDP8gEhT/6LOP/+m1kP/ptZH/6rWR' +
    '/+q2kv/qtpL/LggK/zwJC/99Bhb/+fn5/yASFP/qt5L/67iU/+q3kv/qt5L/6reS/+m1kf/ptI//OQgJ/yMfIf8gHR7/JBob' +
    '/zkICf94AxX/eAMV/7AGGv+wBhr/sAYa/7AGGv/6JjL/+iYy/zkICf+wBhr/sAYa/zkICf85CAn/Ny0lIQkL/yASFP/ruJT/' +
    '6reS/+q2kv/qtZH/6rWR/+q1kf8qCAr/cgoV/zsJC/+loaD/6reS/+q2kv/qt5L/6raS/+q2kf/qtpL/6rqZ/+Grif8iGBj/' +
    'IBIU/yASFP8cCQz/HxMV/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa//omMv85CAn/sAYa/7AGGv85CAn/OQgJ/zgvIyASFP/q' +
    'tpL/6raS/+q3kv/qt5L/6reS/+q2kv/qt5L/6reS/+q3kv/qt5L/6raS/+q3kv/qtZH/6rWR/+izj//qt5L/6reS/+q6mf/q' +
    'upn/67iU/+u4lP/ptZD/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/+iYy/zkICf+wBhr/sAYa/zkICf85CAn/OS8iIBIU/+q2' +
    'kv/qtpL/6reS/+q2kv/qt5L/67iU/+q3kv/qt5L/6reS/+q3kv/qtpL/6reS/+q3kv/ruJT/6rqZ/+q3kv/qt5L/6raR/+m0' +
    'j//qtZD/6bSQ/+q6mf85CAn/eAMV/3gDFf+wBhr/sAYa/7AGGv85CAn/OQgJ/7AGGv85CAn/OQgJ/zovIiEJC//qtpL/6raS' +
    '/+q2kf/qt5L/6reS/+q2kv/qtpL/6reS/+q3kv/qtpL/6reS/+q3kv/qt5L/6rWR/+q3kv/qt5L/6reS/6djX/+nY1//p2Nf' +
    '/+iyjv/qupn/OQgJ/zkICf94AxX/lAcX/3gDFf+wBhr/OQgJ/7AGGv+wBhr/OQgJ/zkICf87LyEgEhT/6raS/+q2kv/qt5L/' +
    '6reS/+q3kv/qt5L/6raS/+q2kv/qt5L/6raS/+q3kv/qt5L/6reS/+q2kf/qtZH/6LOP/+izj//msI3/3qmJ/96pif/ruJT/' +
    '5b+k/yASFP85CAn/eAMV/5QHF/94AxX/OQgJ/zkICf+wBhr/OQgJ/zkICf88LyEgEhT/6raS/+q2kv/qt5L/67iU/+u4lP/r' +
    'uJT/6reS/+q3kv/qtpL/6raS/+q3kv/qt5L/6reS/+q2kf/qtZD/6bSP/+m0kP/oso7/6LOP/+m0j//ruJT/5b+k/yASFP85' +
    'CAn/eAMV/5QHF/94AxX/OQgJ/7AGGv85CAn/OQgJ/zkICf89LyAgEhT/6raS/+q2kv/qt5L/6raS/+q2kf/qtZH/6reS/+q3' +
    'kv/qt5L/6reS/+q2kv/qtpH/6rWR/+q3kv/ruJT/67iU/+q3kv/qt5L/3qmJ/+u4lP8gEhT/FgkM/zkICf85CAn/eAMV/5QH' +
    'F/85CAn/OQgJ/zkICf85CAn/OQgJ/z4vHyASFP8jGx3/6raS/zkICf85CAn/OQgJ/zkHCP/qt5L/6raS/+q2kv/qtpH/6raR' +
    '/+q2kf/qtpL/6raR/+q2kv/ruJT/6bWR/+iyjv/lr4v/5a+L/xwJDP85CAn/OQgJ/3gDFf94AxX/eAMV/zkICf85CAn/OQgJ' +
    '/zkICf8/MBwjGx3/IBIU/+W/pP/qtpL/6raR/+q3kv/qtpL/6raS/+q1kf/qtZH/6reS/+u4lP/ruJT/6raS/+m0kP/os4//' +
    'IBIU/yASFP8gEhT/IBIU/zkICf85CAn/eAMV/3gDFf94AxX/OQgJ/zkICf85CAn/QDEbHAkM/yMbHf/qupn/6rqZ/+u4lP/q' +
    'tpL/6raS/+q2kv/qtpL/6rWQ/+m0j//oso7/6reS/+q6mf/qupn/FgkM/xwJDP8WCQz/FAYF/zkICf85CAn/eAMV/zkICf85' +
    'CAn/OQgJ/yASFP8gEhT/QTIYIQkL/yASFP/ptZH/67iU/+q3kv/qtZD/6rWR/+q2kv/qtpL/6LOP/96pif/eqYn/ulFS/6dj' +
    'X/+nY1//p2Nf/yoICv8uCAr/OQgJ/zkICf85CAn/OQgJ/zkICf8uCAr/QjMYIxsd/yASFP8iGBj/Ixsd/yQaG/8kGhv/JBob' +
    '/yQaG/8jHyH/p2Nf/y4ICv8xCAv/KggK/yoICv8MCwv/DAsL/wwMDP8ODQ3/Dg0N/w4NDf8MDAz/DAwM/2gNFf8sCAr/QzQY' +
    'IBIU/yASFP8gEhT/HAkM/xwJDP8gEhT/IBIU/x8TFf+nY1//JggJ/yYICf8NDAz/DAwM/xkSE/8uLS7/LSss/yspK/8rKSv/' +
    'Ix8h/w0MDP8ODQ3/mxAc/yYICf8xCAv/RDsRDg0N/w0MDP8MDAz/DQwM/zY1Nv84Nzn/ODc5/y4tLv8tKyz/LSss/y4tLv8k' +
    'ISL/DAsL/w0LC/+pDhz/PAkL/zwJC/9FOBUNCwv/DQwM/w0MDP8MDAz/GRIT/0c7Pf89Ozz/MS8x/y4tLv8tKyz/LSss/y4t' +
    'Lv8kISL/Ix8h/w4NDf8MCwv/wxci/6kOHP+PDBr/aA0V/y4ICv9GOBUODQ3/Dg0N/xwUFv8cFBb/Rzs9/zY1Nv82NTb/Li0u' +
    '/y0rLP8oJyj/JCEi/yQaG/8cFBb/HBQW/w4NDf/DFyL/wxci/48MGv99Bhb/aA0V/zEIC/9HNhc7CQv/DAwM/xkSE/8NDAz/' +
    'EA8P/0c7Pf9HOz3/NDM1/zQzNf8rKSv/Ix8h/yAdHv8cFBb/ExER/xwUFv8cFBb/EA8P/5kNG/+bEBz/jwwa/48MGv9oDRX/' +
    'MQgL/0g2Fw4NDf8QDw//Ixsd/yQaG/+NbGr/jWxq/+3s7f8kISL/MS8x/yAdHv8jGx3/EA8P/w4NDf8ODQ3/EA8P/xAPD/8c' +
    'FBb/DQwM/w0MDP+PDBr/jwwa/2gNFf8uCAr/STUYDg0N/w4NDf8TERH/Rzs9/0c7Pf9VNDf/Rzs9/4p/f/8cFBb/JBob/xAP' +
    'D/8cFBb/IB0e/yQhIv8gHR7/HBQW/xwUFv8gHR7/HBQW/xMREf8ODQ3/PAkL/zwJC/88CQv/SjQYDAwM/yAdHv8jGx3/NDM1' +
    '/xAPD/8TERH/EA8P/xAPD/8ODQ3/EA8P/xAPD/8oJyj/PTs8/0c7Pf9VNDf/Rzs9/zEvMf8xLzH/ExER/xwUFv8QDw//Dg0N' +
    '/zwJC/87CQv/SzYVJyUn/w0LC/+wq6n/tKyn/yAdHv8gHR7/IhgY/yUjJf8rKSv/VTQ3/4l2dv+Jdnb/PTs8/y4tLv8qKCr/' +
    'JyUn/yIYGP8MCwv/DAsL/zwJC/8qCAr/TDYUJBob/wQEA/+gnZz/sKup/yMfIf8jHyH/IhgY/yMfIf82NTb/jWxq/41sav84' +
    'Nzn/NDM1/yooKv8oJyj/Kigq/yQaG/8QDw//Dg0N/zsJC/9NNhMODQ3/sKup/zg3Of89Ozz/Kykr/yQhIv8ICAf/NDM1/zQz' +
    'Nf9HOz3/Rzs9/y4tLv8tKyz/Kigq/yMfIf8kISL/JBob/wwMDP8ODQ3/TjUUExER/wwLC/+gnZz/Kykr/zQzNf8tKyz/JyUn' +
    '/xMREf8xLzH/MS8x/z07PP84Nzn/Kigq/yspK/8qKCr/JCEi/yQhIv8jGx3/DQwM/w0MDP9PNBUMCwv/JyUn/yspK/+wq6n/' +
    'ODc5/zQzNf8tKyz/IB0e/yIYGP8iGBj/IhgY/zg3Of84Nzn/NjU2/zY1Nv8rKSv/Ix8h/yQhIv8iGBj/DAsL/w4NDf9QNBUO' +
    'DQ3/Kykr/y0rLP+qpqX/MS8x/y4tLv8qKCr/Ixsd/yQaG/8cFBb/IhgY/zQzNf84Nzn/Rzs9/0c7Pf80MzX/KCco/ygnKP8j' +
    'Gx3/Dg0N/wwMDP9RNBYNDAz/KCco/y0rLP+tqaj/MS8x/y0rLP8qKCr/IB0e/yMbHf8TERH/ExER/yooKv8xLzH/Rzs9/0c7' +
    'Pf9HOz3/Li0u/yooKv8nJSf/IhgY/xMREf8NDAz/UjQWDQwM/yclJ/8rKSv/ramo/zQzNf8xLzH/JyUn/yAdHv8MCwv/JyUn' +
    '/yooKv8xLzH/NDM1/zY1Nv89Ozz/PTs8/zg3Of84Nzn/KCco/yMbHf8TERH/DQwM/1M0Fg4NDf8nJSf/Kigq/62pqP80MzX/' +
    'MS8x/yMfIf8jHyH/EA8P/yooKv8oJyj/LSss/y0rLP8uLS7/Kykr/ygnKP8oJyj/KCco/yUjJf8cFBb/EA8P/w0MDP9UNBYO' +
    'DQ3/JyUn/yooKv+tqaj/NjU2/zEvMf8jGx3/JBob/wgIB/8kISL/KCco/yspK/8qKCr/KCco/yclJ/8nJSf/JyUn/yclJ/8g' +
    'HR7/HBQW/xAPD/8MDAz/VTQVDAwM/yQhIv8qKCr/ramo/zg3Of8xLzH/Ixsd/yAdHv8QDw//Dg0N/wwMDP8ICAf/Dg0N/xwU' +
    'Fv8iGBj/JBob/yQaG/8iGBj/HBQW/wwLC/8NDAz/VjQVDQwM/yUjJf8qKCr/tKyn/zQzNf8rKSv/JBob/wwLC/+NbGr/in9/' +
    '/4+Li/82NTb/LSss/yAdHv8TERH/DAwM/wgIB/8NDAz/EA8P/w0MDP8ODQ3/VzQVDg0N/yMfIf8gHR7/oJ2c/yooKv8oJyj/' +
    'IB0e/xAPD/84Nzn/Rzs9/0c7Pf+Kf3//jWxq/0c7Pf80MzX/JyUn/yAdHv8kGhv/ExER/w0MDP8gEhT/WDQVDAwM/yAdHv8n' +
    'JSf/sKup/yooKv8jHyH/HBQW/wgIB/82NTb/Rzs9/z07PP84Nzn/MS8x/y4tLv8qKCr/JyUn/yAdHv8kGhv/EA8P/wwLC/8c' +
    'CQz/WTQVDQwM/yAdHv8gHR7/ODc5/wwLC/8QDw//Dg0N/xAPD/8gHR7/JCEi/yQhIv8kISL/JCEi/yQhIv8gHR7/JBob/xwU' +
    'Fv8cFBb/DAwM/wwLC/8WCQz/WjQUDAsL/w0MDP8MDAz/DQwM/zEIC/80CAr/NAgK/wwLC/8ICAf/GRIT/xwUFv8cFBb/HBQW' +
    '/xwUFv8ZEhP/ExER/w0MDP8ODQ3/DQwM/w4NDf9bNBYWCQz/DAsL/wQEA/8NDAz/LggK/zEIC/8xCAv/MQgL/w0MDP8NDAz/' +
    'DAwM/wwMDP8NDAz/DAwM/wwMDP8NDAz/DAwM/wwMDP8kGhv/HBQW/wwLC/8MDAz/XDUWCAgH/wQEA/8uLS7/Dg0N/wwLC/80' +
    'MzX/MS8x/yoICv8sCAr/LggK/y4ICv8uCAr/LggK/y4ICv8qKCr/Kigq/yclJ/8jHyH/IhgY/w4NDf8MDAz/Dg0N/101FggI' +
    'B/8EBAP/Li0u/yMfIf8jHyH/Dg0N/z07PP89Ozz/NDM1/yAdHv8NDAz/PTs8/z07PP8xLzH/MS8x/0c7Pf+NbGr/Li0u/yoo' +
    'Kv8jHyH/DAsL/w0MDP9eNBcMCwv/CAgH/yUjJf8kISL/Ix8h/yMfIf8ODQ3/ODc5/zg3Of8rKSv/IhgY/w4NDf8gHR7/JCEi' +
    '/xkSE/8TERH/IB0e/ygnKP8cFBb/EA8P/xMREf8MCwv/DQwM/182FQwLC/8tKyz/LSss/yUjJf8ODQ3/NjU2/zY1Nv8uLS7/' +
    'IB0e/xMREf80MzX/MS8x/ygnKP8oJyj/JSMl/yUjJf8lIyX/JCEi/yMbHf8NDAz/Dg0N/2A2FggIB/8qKCr/Kigq/yAdHv8O' +
    'DQ3/Dg0N/yspK/8uLS7/LSss/yAdHv8QDw//MS8x/zQzNf8rKSv/KCco/ygnKP8oJyj/JSMl/yclJ/8gHR7/EA8P/wwMDP9h' +
    'NhQICAf/JyUn/yclJ/8kISL/DQwM/xwUFv8jGx3/KCco/y4tLv8rKSv/KCco/xMREf8TERH/Dg0N/w4NDf8ODQ3/DAwM/wwM' +
    'DP8MDAz/DAwM/2I0FgwLC/8ICAf/IB0e/yMfIf8jHyH/ExER/wwLC/8MDAz/DQwM/yAdHv8tKyz/JggJ/yYICf8mCAn/KggK' +
    '/yoICv8qCAr/JggJ/yEJC/8cFBb/HBQW/w4NDf9jNBYICAf/EA8P/xMREf8jGx3/Ix8h/yAdHv8gHR7/DAwM/wwMDP8jHyH/' +
    'Ix8h/yYICf9VNDf/8fDw/+jn5//t7O3/LAgK/48MGv+PDBr/LAgK/ywICv8xCAv/ZDUYCAgH/wgIB/8cFBb/Ix8h/xoFBf8a' +
    'BQX/GgUF/yMGBv8hCQv/IwYG/xoFBf8sCAr/Rzs9/7Ssp/+0rKf/tKyn/yEJC//DFyL/wxci/54QHP+iDxz/ZhAX/yYICf8m' +
    'CAn/ZTUYCAgH/wgIB/8cFBb/HBQW/xoFBf82NTb/sKup/6qmpf+wq6n/IwYG/2YQF/8hCQv/Rzs9/9XMxf/VzMX/1czF/zwJ' +
    'C//SHCb/wxci/8MXIv/DFyL/bQwV/yYICf8uCAr/ZjUYCAgH/xMREf8TERH/IQkL/yooKv+Kf3//in9//4+Li/8aBQX/KggK' +
    '/yoICv8mCAn/JggJ/yoICv8qCAr/LAgK/zwJC/+bEBz/mxAc/6IPHP+iDxz/jwwa/yYICf8qCAr/ZzMaDAsL/wgIB/8uLS7/' +
    'MS8x/y4tLv8aBQX/Li0u/5KRkf+SkZH/kpGR/yMGBv8mCAn/KggK/2EhJv9hISb/JggJ/2YQF/9mEBf/qQ4c/48MGv+PDBr/' +
    'aA0V/2YQF/9oDRX/KggK/yoICv9oMhwMCwv/DAsL/yAdHv8jGx3/IQkL/xwJDP8aBQX/GgUF/xwJDP8mCAn/MQgL/ywICv+q' +
    'pqX/MS8x/y4tLv8xCAv/PAkL/30GFv/DFyL/wxci/1U0N/9kFRv/ZBUb/6kOHP+pDhz/mxAc/y4ICv8xCAv/aTIcCAgH/wgI' +
    'B/8ICAf/FwUF/xwJDP8hCQv/YSEm/yoICv8jBgb/ZhAX/54QHP+eEBz/og8c/6IPHP+eEBz/PAkL/2gNFf+PDBr/jwwa/30G' +
    'Fv+eEBz/p2Nf/6djX/+bEBz/jwwa/2YQF/8qCAr/JggJ/2oxHRoFBf8mCAn/IwYG/4l2dv8kISL/Ix8h/yMGBv8xBwf/GgUF' +
    '/xoFBf9VNDf/1kBG/6kOHP+pDhz/qQ4c/+Y2Pf9VNDf/YSEm/5sQHP+bEBz/YSEm/6kOHP+nY1//p2Nf/48MGv9VNDf/YSEm' +
    '/zEIC/8uCAr/ay8fGgUF/xoFBf88CQv/cgoV/3IKFf9kFRv/cgoV/3IKFf8uCAr/PAkL/yoICv8XBQX/8fDw//n5+f/29vb/' +
    '9vb2//Hw8P/08/P/4uDf/9bQzP/VzMX/1tDM/9bQzP/a1tT/6Ofn/+Lg3//o5+f/6Ofn/7Ssp/8aBQX/IQkL/2wvIBQGBf8U' +
    'BgX/YSEm/1U0N/9hISb/YSEm/2EhJv9hISb/YSEm/2QVG/9hISb/IQkL/yYICf8jBgb/IwYG/yYICf8jBgb/JggJ/yYICf8m' +
    'CAn/IwYG/yYICf8mCAn/JggJ/yYICf8mCAn/JggJ/yYICf8mCAn/JggJ/yYICf8mCAn/bS8eGgUF/xEGBv+wq6n/tKyn/7Ss' +
    'p/+0rKf/sKup/7Crqf+loaD/l5WV/5KRkf+XlZX/nJmZ/6CdnP+qpqX/qqal/6qmpf+tqaj/in9//xQGBf8XBQX/HAkM/xwJ' +
    'DP8cCQz/HAkM/yASFP8gEhT/HAkM/yEJC/8hCQv/bi4VFwUF/xoFBf8aBQX/GgUF/xoFBf8aBQX/GgUF/xoFBf8aBQX/FwUF' +
    '/xoFBf8aBQX/GgUF/xoFBf8aBQX/GgUF/xoFBf8aBQX/GgUF/xoFBf8aBQX/by8SFgkM/xYJDP8RBgb/EQYG/xALC/8WCQz/' +
    'FgkM/xYJDP8WCQz/FgkM/xYJDP8WCQz/FgkM/xYJDP8WCQz/FgkM/xYJDP8WCQz/',
    'EzQHOQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/xM/AjkICf85CAn/FDQJOQgJ/zkICf85CAn/lwUX/5cFF/+XBRf/lwUX' +
    '/zkICf85CAn/FD8DOQgJ/zkICf85CAn/FTYOOQgJ/7AGGv/6JjL/+iYy/7AGGv85CAn/OQgJ/zkICf85CAn//////zkICf+w' +
    'Bhr/OQgJ/zkICf8WNw85CAn/sAYa//omMv/6JjL/sAYa/5cFF/85CAn/OQgJ/zkICf85CAn/OQgJ/7AGGv85CAn/OQgJ/zkI' +
    'Cf8XKws5CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/xc3EDkICf94AxX/sAYa//omMv/6JjL/' +
    'sAYa/5cFF/85CAn/OQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/OQgJ/zkICf8YKh45CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv+w' +
    'Bhr/+iYy//omMv/6JjL/sAYa/7AGGv85CAn/OQgJ/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/lwUX/zkICf+w' +
    'Bhr/+iYy/7AGGv+wBhr/OQgJ/zkICf8ZLB05CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv/6JjL/+iYy/7AGGv+wBhr/eAMV/3gD' +
    'Ff85CAn/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/OQgJ/5cFF/85CAn/sAYa//omMv+wBhr/eAMV/3gDFf85CAn/OQgJ/xou' +
    'HjkICf+wBhr/eAMV/3gDFf+wBhr/+iYy//omMv+wBhr/sAYa/7AGGv94AxX/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/OQgJ' +
    '/7AGGv85CAn/lwUX/7AGGv+wBhr/sAYa/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/xsuHzkICf85CAn/eAMV/3gDFf94AxX/' +
    'eAMV/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv85CAn/lwUX/7AGGv+wBhr/' +
    'sAYa/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf8cLCI5CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/eAMV/3gDFf+w' +
    'Bhr/sAYa/7AGGv+wBhr/eAMV/3gDFf94AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/3gDFf94AxX/OQgJ/zkICf85CAn/HSokOQgJ/zkICf94AxX/eAMV/3gDFf94AxX/eAMV/7AGGv85CAn/OQgJ/3gD' +
    'Ff+wBhr/sAYa/7AGGv+wBhr/sAYa/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy//om' +
    'Mv/6JjL/sAYa/7AGGv94AxX/eAMV/zkICf85CAn/HignOQgJ/3gDFf85CAn/eAMV/3gDFf/6JjL/sAYa/7AGGv+wBhr/sAYa' +
    '/7AGGv+wBhr/OQgJ/zkICf85CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa' +
    '/7AGGv+wBhr/sAYa//omMv/6JjL/+iYy/5cFF/94AxX/eAMV/zkICf85CAn/HycpOQgJ/zkICf94AxX/eAMV/7AGGv/6JjL/' +
    '+iYy//omMv/6JjL/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy//omMv/6JjL/lwUX/3gDFf94AxX/OQgJ/zkICf8gJis5' +
    'CAn/OQgJ/zkICf85CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv+wBhr/eAMV/3gDFf94AxX/eAMV/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/6' +
    'JjL/+iYy/5cFF/94AxX/eAMV/zkICf85CAn/ISQEOQgJ/zkICf85CAn/OQgJ/yErJzkICf85CAn/OQgJ/7AGGv+wBhr/sAYa' +
    '/7AGGv/6JjL/+iYy/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/3gDFf94AxX/eAMV/3gDFf94AxX/eAMV' +
    '/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy/7AGGv+XBRf/eAMV/3gDFf85CAn/OQgJ/yIjAjkICf85CAn/' +
    'IiwmOQgJ/7AGGv+wBhr/sAYa/7AGGv/6JjL/+iYy/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/6JjL/+iYy//omMv+w' +
    'Bhr/sAYa/7AGGv+wBhr/sAYa/3gDFf85CAn/eAMV/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/lwUX/5cFF/94' +
    'AxX/OQgJ/zkICf8jLCc5CAn/sAYa/7AGGv+XBRf/+iYy//omMv+wBhr/sAYa/7AGGv+wBhr/eAMV/3gDFf+wBhr/sAYa/7AG' +
    'Gv/6JjL/+iYy//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv85CAn/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AG' +
    'Gv+wBhr/lwUX/3gDFf94AxX/OQgJ/zkICf8kKyg5CAn/OQgJ/7AGGv+wBhr/lwUX//omMv+wBhr/sAYa/7AGGv94AxX/eAMV' +
    '/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/sAYa' +
    '/7AGGv+wBhr/sAYa/7AGGv85CAn/sAYa/7AGGv+XBRf/eAMV/zkICf85CAn/JSsoOQgJ/7AGGv85CAn/sAYa/5cFF/+wBhr/' +
    'sAYa/7AGGv94AxX/eAMV/3gDFf85CAn/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/OQgJ/zkICf+wBhr/sAYa/7AGGv+wBhr/+iYy/zkICf85CAn/sAYa/3gDFf85CAn/OQgJ/yYqKTkICf+w' +
    'Bhr/sAYa/zkICf+wBhr/lwUX/5cFF/+wBhr/eAMV/3gDFf85CAn/OQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy/7AGGv85' +
    'CAn/OQgJ/5cFF/85CAn/JykqOQgJ/zkICf+wBhr/lwUX/5cFF/+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf85CAn/67aS/+u4' +
    'lP85CAn/OQgJ/7AGGv+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/sAYa//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/+iYy//omMv/6JjL/OQgJ/5cFF/85CAn/KCkrOQgJ/7AGGv+XBRf/lwUX/zkICf85CAn/sAYa' +
    '/7AGGv+wBhr/sAYa/zkICf/rtpL/67eT/+u2kv/rtpL/OQgJ/zkICf+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/+iYy' +
    '//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy//omMv+wBhr/OQgJ/zkICf85CAn/OQgJ' +
    '/yknLTkICf85CAn/lwUX/5cFF/+XBRf/OQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/OQgJ/zkICf/rt5P/67eT/+u3k//rtpL/' +
    '67eT/zkICf+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/+iYy//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/+iYy//omMv+wBhr/sAYa/zkICf85CAn/OQgJ/yomLjkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf8k' +
    'DQ//OQgJ/7AGGv+wBhr/sAYa/zkICf/qtpH/67aS/+u3k//rt5P/67iU/3AGEv85CAn/sAYa/7AGGv85CAn/OQgJ/3gDFf94' +
    'AxX/sAYa//omMv/6JjL/sAYa/7AGGv+wBhr/sAYa/zkICf+XBRf/sAYa/5cFF/85CAn/sAYa//omMv+wBhr/sAYa/7AGGv85' +
    'CAn/eAMV/zkICf8rLSckDQ//OQgJ/7AGGv+wBhr/OQgJ/zkICf/qtZH/67aS/+u2kv/rtpL/cAYS/3AGEv85CAn/sAYa/7AG' +
    'Gv85CAn/OQgJ/zkICf94AxX/sAYa//omMv/6JjL/sAYa/7AGGv+wBhr/sAYa/zkICf+XBRf/sAYa/zkICf85CAn/sAYa/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf8sLSckDQ//OQgJ/zkICf+wBhr/OQgJ/+u2kv/rt5P/67aS/+u2kv+GDhn/zRkl' +
    '/6UQHf85CAn/sAYa/zkICf85CAn/67aS/zkICf94AxX/sAYa//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf+wBhr/lwUX' +
    '/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf8tLSYeEBH/JA4Q/zkICf85CAn/OQgJ/+q1kP9wBhL/' +
    'ewkX/70TIP+9EyD/aAkT/+u3k/85CAn/OQgJ/zkICf/rt5P/67eT/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/zkICf+wBhr/lwUX/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv94AxX/OQgJ/y4tJh4QEf8kDhD/OQgJ/zkICf/q' +
    'tZD/6rWR/24HEv9oCRP/ZgsU/+u3k//rtpL/67eT/zkICf85CAn/67aS/+u3k//qtpH/67aS/zkICf+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv+wBhr/OQgJ/7AGGv85CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/3gDFf85CAn/Ly0mJA0P/yQO' +
    'EP85CAn/OQgJ/+q1kP/qtZH/6raR/+u2kv/rtpL/67aS/+u2kv/rt5P/67eT/+u3k//rt5P/67iU/+u2kv/rtpL/OQgJ/zkI' +
    'Cf+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/sAYa/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv94AxX/OQgJ/zkI' +
    'Cf8wLSYkDQ//JA4Q/+exjf85CAn/6LOP/+q1kP/rtpL/67eT/+u3k/8gBgf/IAYH/yAGB/8gBgf/IAYH/yAGB/8gBgf/67aS' +
    '/+q2kf/rtpL/OQgJ/zkICf+wBhr/sAYa/7AGGv+wBhr/OQgJ/zkICf85CAn/lwUX/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa' +
    '/3gDFf85CAn/OQgJ/zEtJh4QEf8kDhD/57GN/+m0j//qtZD/6rWR/+u2kv/rtpL/IAYH/yAGB/8kDhD/oZ6e/6ekpf8gBgf/' +
    'IAYH/+u4lP/rtpL/6raR/+q2kf/rtpL/OQgJ/3gDFf94AxX/eAMV/zkICf85CAn/OQgJ/5cFF/+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/Mi0mJA0P/yQOEP/os4//6bSP/+m0j//qtZD/IAYH/ycKC/8nCgv//////zkICf/4' +
    '9/f/3tva/ywICv/rt5P/67eT/+u2kv/qtpH/67aS/+u3k/85CAn/eAMV/3gDFf94AxX/OQgJ/zkICf+XBRf/lwUX/7AGGv+w' +
    'Bhr/sAYa//omMv/6JjL/OQgJ/7AGGv+wBhr/OQgJ/zkICf8zLSYkDQ//JA4Q/+izj//ptI//6rWQ/+m0j//rtpL/67eT/ywI' +
    'Cv8tCAr/OggK//v6+v/i4eD/JA4Q/+u4lP/rt5P/67eT/+u3k//ruJT/7LqY/zkICf85CAn/OQgJ/zkICf85CAn/eAMV/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/+iYy//omMv/6JjL/sAYa/7AGGv85CAn/OQgJ/zQtJiQND/8kDhD/6LOP/+q1kP/qtZH/6rWR' +
    '/+u2kv/rtpL/MAgK/zoICv97CRf/+/r6/yQOEP/rt5P/67iU/+u3k//rt5P/67eT/+q1kf/ptI//OQgJ/ygeH/8oHh//KB4f' +
    '/zkICf94AxX/eAMV/7AGGv+wBhr/sAYa/7AGGv/6JjL/+iYy/zkICf+wBhr/sAYa/zkICf85CAn/NS0lIw4Q/yQOEP/ruJT/' +
    '67eT/+u2kv/qtZH/6rWR/+q1kf8sCAr/ewkX/zkICf+npKX/67eT/+u2kv/rt5P/67aS/+q2kf/rtpL/7LqY/9+uj/8aFxj/' +
    'JA4Q/yQOEP8XBwj/JA4Q/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa//omMv85CAn/sAYa/7AGGv85CAn/OQgJ/zYvIyQOEP/r' +
    'tpL/67aS/+u3k//rt5P/67eT/+u2kv/rt5P/67eT/+u3k//rt5P/67aS/+u3k//rtpL/6rWR/+izj//rt5P/67eT/+y6mP/r' +
    'uJT/67iU/+u4lP/qtZD/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/+iYy/zkICf+wBhr/sAYa/zkICf85CAn/Ny8iIw4Q/+u2' +
    'kv/rtpL/67eT/+u2kv/rt5P/67iU/+u3k//rt5P/67eT/+u3k//rtpL/67eT/+u3k//supj/7LqY/+u3k//rt5P/67aS/+m0' +
    'j//qtZD/6bSP/+y6mP85CAn/eAMV/3gDFf+wBhr/sAYa/7AGGv85CAn/OQgJ/7AGGv85CAn/OQgJ/zgvIiMOEP/rtpL/67aS' +
    '/+q2kf/rt5P/67eT/+u2kv/rtpL/67eT/+u3k//rtpL/67eT/+u3k//rt5P/6rWR/+u3k//rt5P/67eT/71mZv+9Zmb/vWZm' +
    '/+izj//supj/OQgJ/zkICf94AxX/lwUX/3gDFf+wBhr/OQgJ/7AGGv+wBhr/OQgJ/zkICf85LyEjDhD/67aS/+u2kv/rt5P/' +
    '67eT/+u3k//rt5P/67aS/+u2kv/rt5P/67aS/+u3k//rt5P/67eT/+q2kf/qtZH/6LOP/+izj//nsY3/366P/9+uj//ruJT/' +
    '5sCm/yQOEP85CAn/eAMV/5cFF/94AxX/OQgJ/zkICf+wBhr/OQgJ/zkICf86LyEjDhD/67aS/+u2kv/qtpH/67iU/+u4lP/r' +
    'uJT/67eT/+u3k//rtpL/67aS/+u3k//rt5P/67eT/+q2kf/qtZD/6bSP/+izj//os4//6LOP/+m0j//ruJT/5sCm/yQOEP85' +
    'CAn/eAMV/5cFF/94AxX/OQgJ/7AGGv85CAn/OQgJ/zkICf87LyAjDhD/67aS/+u2kv/rt5P/67aS/+u2kv/qtZH/67eT/+u3' +
    'k//rt5P/67eT/+u2kv/rtpL/6rWR/+u3k//ruJT/67iU/+u4lP/rt5P/366P/+u4lP8iDxD/FAkK/zkICf85CAn/eAMV/5cF' +
    'F/85CAn/OQgJ/zkICf85CAn/OQgJ/zwvHyQOEP8eHB3/67aS/zkICf85CAn/OQgJ/zkICf/rt5P/67aS/+u2kv/rtpL/6raR' +
    '/+q2kf/rtpL/6raR/+u2kv/ruJT/6rWR/+exjf/lsI3/5bCN/x4QEf85CAn/OQgJ/3gDFf94AxX/eAMV/zkICf85CAn/OQgJ' +
    '/zkICf89MBweHB3/Ig8Q/+bApv/rtpL/67aS/+u3k//rtpL/67aS/+q1kf/qtZH/67eT/+u4lP/ruJT/67aS/+m0j//os4//' +
    'HhAR/yQOEP8kDhD/JA4Q/zkICf85CAn/eAMV/3gDFf94AxX/OQgJ/zkICf85CAn/PjEbHhAR/x4cHf/supj/67iU/+u4lP/r' +
    'tpL/67aS/+u2kv/rtpL/6rWQ/+m0j//nsY3/67eT/+y6mP/supj/Eg0O/xcHCP8UCQr/FwcI/zkICf85CAn/eAMV/zkICf85' +
    'CAn/OQgJ/yQOEP8kDhD/PzIYJA0P/yQOEP/qtZH/67iU/+u3k//qtZD/6rWR/+u2kv/rtpL/6LOP/9+uj//fro//vWZm/71m' +
    'Zv+9Zmb/vWZm/ywICv8tCAr/OQgJ/zkICf85CAn/OQgJ/zkICf8tCAr/QDMYHhwd/yQOEP8aFxj/KB4f/ygeH/8oHh//KB4f' +
    '/ygeH/8oHh//vWZm/y0ICv8wCAr/KgkL/yoJC/8MCwv/DAsL/wwMDP8ODQ3/Dg0N/w4NDf8MDAz/CwsK/2MOFv8sCAr/QTQY' +
    'Ig8Q/yMOEP8eEBH/HhAR/x4QEf8eEBH/Ig8Q/yQOEP+9Zmb/IAYH/ycKC/8NDAz/DAwM/xgTFP8tLC3/LSwt/ywqLP8qKSr/' +
    'IiAi/w0MDP8NDQ3/kQ4b/yAGB/8wCAr/QjsRDQ0N/w0MDP8MDAz/DQwM/zc1N/85Nzn/OTc5/y8uL/8tLC3/LSwt/y8uL/8k' +
    'IiT/DAsL/wwLC/+lEB3/OggK/zoICv9DOBUNDAz/DQ0N/w0NDf8MDAz/GBMU/0JBQ/88Oz3/Ly4v/y0sLf8sKiz/LSwt/y0s' +
    'Lf8kIiT/IiAi/w8ODv8LCwr/vRMg/6oOHP+GDhn/ZgsU/y0ICv9EOBUODQ3/Dw4O/xgUFf8XFRf/QkFD/zc1N/83NTf/Ly4v' +
    '/y0sLf8pJyj/JCIk/xwaHP8YFBX/FxUX/w4NDf+9EyD/vRMg/5EOG/9/Cxj/Yw4W/zAICv9FNhc5CAn/DAwM/xgTFP8NDAz/' +
    'EQ8P/0JBQ/9CQUP/NDM1/zQzNf8qKSr/IiAi/x4cHf8XFRf/GBMU/xcVF/8aFxj/EA8P/5EOG/+RDhv/kQ4b/4oOGf9mCxT/' +
    'MAgK/0Y2Fw0NDf8PDg7/HBoc/xwZGv9PTU//T01P/+zr6/8kIiT/MjAy/x8dH/8cGhz/EA8P/w8ODv8ODQ3/EQ8P/xAPD/8a' +
    'Fxj/DQwM/w0MDP+RDhv/hg4Z/2YLFP8wCAr/RzUYDg0N/w4NDf8YFBX/T01P/0tKS/9PTU//QkFD/56DgP8XFRf/HBoc/xAP' +
    'D/8XFRf/Hx0f/yIgIv8fHR//GBQV/xgUFf8jHiD/GhcY/xEPD/8ODQ3/OggK/zoICv86CAr/SDQYDAwM/xwaHP8cGhz/MjAy' +
    '/xAPD/8RDw//EA8P/xAPD/8ODQ3/Dw4O/xAPD/8pJyj/PDs9/09NT/9PTU//SEdJ/zIwMv8yMDL/GBMU/xcVF/8RDw//Dg0N' +
    '/zoICv82CAn/STYVJyUm/wwLC/+tqqn/uK2n/x4cHf8fHR//GxgZ/yYkJv8sKiz/T01P/56DgP+eg4D/PDs9/y0sLf8qKSr/' +
    'JyUm/xsYGv8LCwr/DAsL/zoICv8sCAr/SjYUHBka/wcHB/+hnp7/sayp/yIgIv8iICL/HBka/yIgIv83NTf/T01P/09NT/85' +
    'Nzn/MjAy/yopKv8pJyj/KSco/xwaHP8PDg7/Dg0N/zkICf9LNhMPDg7/sayp/zk3Of9CQUP/LCos/yIgIv8HBwf/NDM1/zQz' +
    'Nf9IR0n/SEdJ/y8uL/8sKiz/Kikq/yIgIv8iICL/HBoc/wwMDP8ODQ3/TDUUGBMU/wsLCv+hnp7/Kyor/zQzNf8sKiz/JiQm' +
    '/xEPD/8yMDL/MjAy/0JBQ/85Nzn/Kikq/ysqK/8qKSr/JCIk/yQiJP8cGhz/DQwM/w0NDf9NNBULCwr/JiQm/ysqK/+xrKn/' +
    'OTc5/zQzNf8sKiz/Hx0f/xoXGP8cGRr/GxgZ/zk3Of85Nzn/NzU3/zQzNf8rKiv/IiAi/yQiJP8bGBr/DAsL/w0NDf9ONBUO' +
    'DQ3/Kikq/y0sLf+qqKj/MjAy/y0sLf8qKSr/Hhwd/xwaHP8aFxj/GhcY/zQzNf85Nzn/QkFD/0JBQ/80MzX/KSco/yknKP8c' +
    'Ghz/Dg0N/wwMDP9PNBYNDAz/KSco/y0sLf+qqKj/Ly4v/y0sLf8qKSr/Hx0f/xwZGv8RDw//EQ8P/yopKv8vLi//QkFD/09N' +
    'T/9LSkv/LSwt/yopKv8mJCb/Gxga/xEPD/8NDQ3/UDQWDQwM/yYkJv8rKiv/qqio/zQzNf8yMDL/JyUm/x8dH/8LCwr/JiQm' +
    '/yopKv8yMDL/NDM1/zc1N/88Oz3/PDs9/zk3Of85Nzn/KSco/xwaHP8aEhP/DQwM/1E0Fg4NDf8mJCb/Kikq/6qoqP8yMDL/' +
    'MjAy/yMeIP8iICL/EA8P/yopKv8pJyj/LCos/y0sLf8tLC3/Kyor/yknKP8pJyj/KSco/yQiJP8aFxj/EA8P/w0MDP9SNBYO' +
    'DQ3/JiQm/yknKP+qqKj/NDM1/y8uL/8cGhz/HBka/wcHB/8kIiT/KSco/ywqLP8qKSr/KSco/yYkJv8mJCb/JiQm/yclJv8f' +
    'HR//GhcY/xAPD/8MDAz/UzQVDAwM/yQiJP8pJyj/qqio/zk3Of8yMDL/Hhwd/x8dH/8QDw//Dg0N/wwMDP8KCQn/Dg0N/xoX' +
    'GP8bGBn/HBoc/xwZGv8bGBr/FxUX/wwLC/8NDAz/VDQVDQwM/yYkJv8pJyj/uK2n/zQzNf8rKiv/HBoc/wsLCv9PTU//noOA' +
    '/6KMi/80MzX/LSwt/x8dH/8YFBX/DAwM/woJCf8NDAz/EA8P/w0NDf8PDg7/VTQVDg0N/yIgIv8fHR//oZ6e/yknKP8pJyj/' +
    'Ix4g/xEPD/85Nzn/QkFD/0JBQ/+eg4D/T01P/0tKS/80MzX/JyUm/x4cHf8cGRr/GBQV/w0MDP8iDxD/VjQWDAwM/x8dH/8m' +
    'JCb/sayp/yopKv8jHiD/FxUX/woJCf83NTf/QkFD/zw7Pf85Nzn/MjAy/y8uL/8qKSr/JyUm/x4cHf8cGhz/EA8P/wsLCv8o' +
    'Hh//JA4Q/1c0Fg0NDf8fHR//Hhwd/zk3Of8KCQn/EA8P/w4NDf8PDg7/Hhwd/yQiJP8kIiT/IiAi/yQiJP8iICL/Hx0f/xwZ' +
    'Gv8YFBX/FxUX/wwMDP8MCwv/FxUX/xoSE/9YNBQMCwv/DQwM/wwMDP8NDQ3/MAgK/zYICf82CAn/CwsK/woJCf8YExT/FxUX' +
    '/xoXGP8aFxj/GBQV/xgTFP8RDw//DQwM/w0NDf8NDAz/DQwM/1k0FBQJCv8KCQn/BwcH/w8ODv8tCAr/MAgK/zAICv8wCAr/' +
    'DQ0N/w0MDP8MDAz/DAwM/w0MDP8LCwr/DAwM/w0MDP8MDAz/DAwM/xoXGP8MDAz/WjQUFAkK/wcHB/8HBwf/DQ0N/wcHB/9C' +
    'QUP/Ly4v/y8uL/8qCQv/LAgK/y0ICv8tCAr/LQgK/y0ICv8tCAr/IiAi/yMeIP8cGhz/Gxga/w4NDf9bNBYUCQr/CwsK/wcH' +
    'B/8NDQ3/BwcH/zw7Pf8vLi//Ly4v/y8uL/8vLi//Ly4v/y8uL/8vLi//LSwt/yclJv8iICL/Ix4g/xwZGv8cGRr/FxUX/wsL' +
    'Cv8MDAz/XDUVCgkJ/wcHB/8ODQ3/DAsL/zQzNf8vLi//Ly4v/y0sLf8bGBn/Dw4O/ysqK/8yMDL/Ly4v/yopKv8pJyj/JyUm' +
    '/yIgIv8aFxj/Dg0N/wwMDP8NDQ3/XTUVCgkJ/wcHB/8tLC3/IiAi/w8ODv88Oz3/PDs9/zQzNf8eHB3/DQ0N/zw7Pf88Oz3/' +
    'MjAy/zIwMv9PTU//T01P/y8uL/8pJyj/IiAi/wsLCv8NDAz/XjUVCgkJ/wcHB/8mJCb/IiAi/w4NDf85Nzn/OTc5/ysqK/8a' +
    'Fxj/Dg0N/x8dH/8iICL/GBQV/xoSE/8fHR//KSco/xcVF/8QDw//EQ8P/wsLCv8NDAz/XzcTCwsK/ysqK/8ODQ3/NzU3/zQz' +
    'Nf8vLi//Hx0f/xEPD/80MzX/MjAy/yknKP8pJyj/JCIk/yQiJP8kIiT/IiAi/x4cHf8NDAz/DQ0N/2A3EwoJCf8PDg7/Dg0N' +
    '/ysqK/8vLi//LSwt/xwaHP8QDw//MjAy/zQzNf8qKSr/KSco/yknKP8pJyj/JiQm/yYkJv8eHB3/Dw4O/wwMDP9hNxEKCQn/' +
    'DQ0N/xcVF/8cGhz/KSco/y0sLf8rKiv/KSco/xgTFP8RDw//Dg0N/w4NDf8NDQ3/DAwM/wwMDP8MDAz/DAwM/2I2EgsLCv8K' +
    'CQn/Hx0f/wwMDP8NDQ3/Hx0f/ywqLP8nCgv/JwoL/ycKC/8qCQv/KgkL/yoJC/8nCgv/JwoL/xoXGP8XFRf/Dg0N/2M2EgoJ' +
    'Cf8QDw//GBMU/wwMDP8MDAz/Hx0f/yMeIP8nCgv/UEVH//Dv7//o5ub/7Ovr/y0ICv+RDhv/ig4Z/ywICv8tCAr/MAgK/2Q3' +
    'EwcHB/8KCQn/FxUX/wwMDP8gBgf/GQYG/y0ICv9VOj3/uK2n/7itp/+4raf/JwoL/70TIP+9EyD/oBAc/6UQHf9jDhb/IAYH' +
    '/ycKC/9lNxMHBwf/EA8P/w4NDf9CQUP/GQYG/zc1N/8nCgv/VTo9/9jMxP/YzMT/2MzE/zoICv/NGSX/vRMg/70TIP+9EyD/' +
    'Yw4W/ycKC/8wCAr/ZjcTDg0N/w8ODv8pJyj/JyUm/yoJC/8nCgv/JwoL/ycKC/8nCgv/JwoL/y0ICv86CAr/oBAc/6AQHP+l' +
    'EB3/pRAd/4YOGf8nCgv/KgkL/2c2FAsLCv8ODQ3/DAwM/wwLC/8gBgf/JwoL/yoJC/9ZLDH/Xh8l/ycKC/9jDhb/YBQb/6UQ' +
    'Hf+KDhn/hg4Z/2MOFv9jDhb/Yw4W/yoJC/8qCQv/aDUVCgkJ/wsLCv8nCgv/MAgK/ywICv+npKX/Ly4v/y8uL/8wCAr/OggK' +
    '/38LGP+9EyD/vRMg/1U6Pf9gFBv/YBQb/6UQHf+lEB3/kQ4b/zAICv8wCAr/aTUVJwoL/yAGB/9jDhb/oBAc/6AQHP+lEB3/' +
    'oBAc/6AQHP86CAr/Yw4W/40OGv+GDhn/fwsY/6AQHP+9Zmb/vWZm/6AQHP+RDhv/YBQb/yoJC/8nCgv/ajUVGQUG/xkFBv9V' +
    'Oj3/4EJH/6oOHP+qDhz/qg4c//AxO/9ZLDH/Xh8l/6AQHP+RDhv/hg4Z/6UQHf+9Zmb/vWZm/5EOG/9ZLDH/WSwx/zAICv8w' +
    'CAr/azMXIAYH/xkFBv8nCgv/GQUG//Py8v/49/f/9fT0//X09P/w7+//9fT0/+Lh4P/Y0c3/2MzE/9jRzf/Y0c3/3NbT/+jm' +
    '5v/i4eD/6Obm/+zr6/+4raf/GQUG/yAGB/9sMxcZBQb/GQUG/yAGB/8gBgf/IAYH/yAGB/8gBgf/IAYH/yAGB/8nCgv/IAYH' +
    '/yAGB/8gBgf/IAYH/ycKC/8nCgv/JwoL/ycKC/8nCgv/IAYH/ycKC/8nCgv/JwoL/20zFSAGB/8ZBQb/sayp/7itp/+xrKn/' +
    'sayp/7Gsqf+xrKn/p6Sl/6KUlP+ilJT/opSU/6KUlP+hnp7/qqio/6ekpf+qqKj/raqp/56DgP8ZBQb/GQUG/24zFRkGBv8Z' +
    'BQb/GQUG/xkFBv8ZBQb/GQUG/xkFBv8ZBQb/GQUG/xkFBv8ZBQb/GQUG/xkFBv8ZBQb/GQUG/xkFBv8ZBQb/GQUG/xkFBv8Z' +
    'BQb/GQYG/280EhQJCv8UCQr/FAkK/xQJCv8UCQr/FAkK/xQJCv8UCQr/FAkK/xQJCv8UCQr/FAkK/xQJCv8UCQr/FAkK/xQJ' +
    'Cv8UCQr/FAkK/w==',
    'FTQHOQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/xU/AjkICf85CAn/FjQJOQgJ/zkICf85CAn/lQgY/5UIGP+VCBj/lQgY' +
    '/zkICf85CAn/Fj8DOQgJ/zkICf85CAn/FzYOOQgJ/7AGGv/6JTH/+iUx/7AGGv85CAn/OQgJ/zkICf85CAn//////zkICf+w' +
    'Bhr/OQgJ/zkICf8YNw85CAn/sAYa//olMf/6JTH/sAYa/5UIGP85CAn/OQgJ/zkICf85CAn/OQgJ/7AGGv85CAn/OQgJ/zkI' +
    'Cf8ZKws5CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/xk3EDkICf94AxX/sAYa//olMf/6JTH/' +
    'sAYa/5UIGP85CAn/OQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/OQgJ/zkICf8aKh45CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv+w' +
    'Bhr/+iUx//olMf/6JTH/sAYa/7AGGv85CAn/OQgJ/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/lQgY/zkICf+w' +
    'Bhr/+iUx/7AGGv+wBhr/OQgJ/zkICf8bLB05CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv/6JTH/+iUx/7AGGv+wBhr/eAMV/3gD' +
    'Ff85CAn/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/OQgJ/5UIGP85CAn/sAYa//olMf+wBhr/eAMV/3gDFf85CAn/OQgJ/xwu' +
    'HjkICf+wBhr/eAMV/3gDFf+wBhr/+iUx//olMf+wBhr/sAYa/7AGGv94AxX/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/OQgJ' +
    '/7AGGv85CAn/lQgY/7AGGv+wBhr/sAYa/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/x0uHzkICf85CAn/eAMV/3gDFf94AxX/' +
    'eAMV/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv85CAn/lQgY/7AGGv+wBhr/' +
    'sAYa/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf8eLCI5CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/eAMV/3gDFf+w' +
    'Bhr/sAYa/7AGGv+wBhr/eAMV/3gDFf94AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/3gDFf94AxX/OQgJ/zkICf85CAn/HyokOQgJ/zkICf94AxX/eAMV/3gDFf94AxX/eAMV/7AGGv85CAn/OQgJ/3gD' +
    'Ff+wBhr/sAYa/7AGGv+wBhr/sAYa/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iUx//ol' +
    'Mf/6JTH/sAYa/7AGGv94AxX/eAMV/zkICf85CAn/ICgnOQgJ/3gDFf85CAn/eAMV/3gDFf/6JTH/sAYa/7AGGv+wBhr/sAYa' +
    '/7AGGv+wBhr/OQgJ/zkICf85CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa' +
    '/7AGGv+wBhr/sAYa//olMf/6JTH/+iUx/5UIGP94AxX/eAMV/zkICf85CAn/IScpOQgJ/zkICf94AxX/eAMV/7AGGv/6JTH/' +
    '+iUx//olMf/6JTH/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iUx//olMf/6JTH/lQgY/3gDFf94AxX/OQgJ/zkICf8iJis5' +
    'CAn/OQgJ/zkICf85CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv+wBhr/eAMV/3gDFf94AxX/eAMV/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/6' +
    'JTH/+iUx/5UIGP94AxX/eAMV/zkICf85CAn/IyQEOQgJ/zkICf85CAn/OQgJ/yMrJzkICf85CAn/OQgJ/7AGGv+wBhr/sAYa' +
    '/7AGGv/6JTH/+iUx/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/3gDFf94AxX/eAMV/3gDFf94AxX/eAMV' +
    '/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iUx/7AGGv+VCBj/eAMV/3gDFf85CAn/OQgJ/yQjAjkICf85CAn/' +
    'JCwmOQgJ/7AGGv+wBhr/sAYa/7AGGv/6JTH/+iUx/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/6JTH/+iUx//olMf+w' +
    'Bhr/sAYa/7AGGv+wBhr/sAYa/3gDFf85CAn/eAMV/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/lQgY/5UIGP94' +
    'AxX/OQgJ/zkICf8lLCc5CAn/sAYa/7AGGv+VCBj/+iUx//olMf+wBhr/sAYa/7AGGv+wBhr/eAMV/3gDFf+wBhr/sAYa/7AG' +
    'Gv/6JTH/+iUx//olMf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv85CAn/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AG' +
    'Gv+wBhr/lQgY/3gDFf94AxX/OQgJ/zkICf8mKyg5CAn/OQgJ/7AGGv+wBhr/lQgY//olMf+wBhr/sAYa/7AGGv94AxX/eAMV' +
    '/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/sAYa' +
    '/7AGGv+wBhr/sAYa/7AGGv85CAn/sAYa/7AGGv+VCBj/eAMV/zkICf85CAn/JysoOQgJ/7AGGv85CAn/sAYa/5UIGP+wBhr/' +
    'sAYa/7AGGv94AxX/eAMV/3gDFf85CAn/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/OQgJ/zkICf+wBhr/sAYa/7AGGv+wBhr/+iUx/zkICf85CAn/sAYa/3gDFf85CAn/OQgJ/ygqKTkICf+w' +
    'Bhr/sAYa/zkICf+wBhr/lQgY/5UIGP+wBhr/eAMV/3gDFf85CAn/OQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iUx/7AGGv85' +
    'CAn/OQgJ/5UIGP85CAn/KSkqOQgJ/zkICf+wBhr/lQgY/5UIGP+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf85CAn/6raS/+u4' +
    'lP85CAn/OQgJ/7AGGv+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/sAYa//olMf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/+iUx//olMf/6JTH/OQgJ/5UIGP85CAn/KikrOQgJ/7AGGv+VCBj/lQgY/zkICf85CAn/sAYa' +
    '/7AGGv+wBhr/sAYa/zkICf/qtpL/6raS/+q2kv/qtpL/OQgJ/zkICf+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/+iUx' +
    '//olMf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iUx//olMf+wBhr/OQgJ/zkICf85CAn/OQgJ' +
    '/ysnLTkICf85CAn/lQgY/5UIGP+VCBj/OQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/OQgJ/zkICf/rt5P/67eT/+u3k//rtpL/' +
    '67eT/zkICf+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/+iUx//olMf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/+iUx//olMf+wBhr/sAYa/zkICf85CAn/OQgJ/ywmLjkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf8g' +
    'DA//OQgJ/7AGGv+wBhr/sAYa/zkICf/qtpH/67aS/+u3k//rt5P/67iU/24GE/85CAn/sAYa/7AGGv85CAn/OQgJ/3gDFf94' +
    'AxX/sAYa//olMf/6JTH/sAYa/7AGGv+wBhr/sAYa/zkICf+VCBj/sAYa/5UIGP85CAn/sAYa//olMf+wBhr/sAYa/7AGGv85' +
    'CAn/eAMV/zkICf8tLScgDA//OQgJ/7AGGv+wBhr/OQgJ/zkICf/qtZH/67aS/+q2k//qtpL/bgYT/24GE/85CAn/sAYa/7AG' +
    'Gv85CAn/OQgJ/zkICf94AxX/sAYa//olMf/6JTH/sAYa/7AGGv+wBhr/sAYa/zkICf+VCBj/sAYa/zkICf85CAn/sAYa/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf8uLScgDA//OQgJ/zkICf+wBhr/OQgJ/+u2kf/rtpH/67aS/+u2kv+CChb/uxYh' +
    '/6kRHf85CAn/sAYa/zkICf85CAn/6raS/zkICf94AxX/sAYa//olMf+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf+wBhr/lQgY' +
    '/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf8vLSYdDA7/JgwN/zkICf85CAn/OQgJ/+q1kP9uBhP/' +
    'ewYV/7sWIf+7FiH/ZAoT/+u3k/85CAn/OQgJ/zkICf/rt5P/67eT/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/zkICf+wBhr/lQgY/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv94AxX/OQgJ/zAtJh0MDv8iDA7/OQgJ/zkICf/q' +
    'tZD/6rWR/24GE/9kChP/ZAoT/+u3k//rtpL/67eT/zkICf85CAn/67aS/+u3k//qtpH/67aS/zkICf+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv+wBhr/OQgJ/7AGGv85CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/3gDFf85CAn/MS0mIAwP/yYM' +
    'Df85CAn/OQgJ/+q1kP/qtZH/6raR/+u2kv/rtpH/67aR/+u2kv/rt5P/67eT/+u3k//rt5P/67iU/+u2kv/rtpH/OQgJ/zkI' +
    'Cf+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/sAYa/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv94AxX/OQgJ/zkI' +
    'Cf8yLSYgDA//JgwN/+exjf85CAn/6bOP/+q1kP/rtpH/67aR/+u3k/8iBwf/IgcH/yIHB/8iBwf/IgcH/yIHB/8lBwj/67aS' +
    '/+q2kf/rtpL/OQgJ/zkICf+wBhr/sAYa/7AGGv+wBhr/OQgJ/zkICf85CAn/lQgY/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa' +
    '/3gDFf85CAn/OQgJ/zMtJh0MDv8mDA3/57GN/+m0j//qtZD/6rWR/+u2kf/rtpH/IgcH/yIHB/8wCgv/oqCg/6Wjo/8iBwf/' +
    'IgcH/+u4lP/rtpL/6raR/+m1kP/rtpL/OQgJ/3gDFf94AxX/eAMV/zkICf85CAn/OQgJ/5UIGP+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/NC0mIAwP/yYMDf/ps4//6bSP/+m0j//qtZD/IgcH/yUHCP8mDA3//////zoJDP/2' +
    '9vb/3tjV/yoHCf/rt5P/67eT/+u2kv/qtpH/67aS/+u3k/85CAn/eAMV/3gDFf94AxX/OQgJ/zkICf+VCBj/lQgY/7AGGv+w' +
    'Bhr/sAYa//olMf/6JTH/OQgJ/7AGGv+wBhr/OQgJ/zkICf81LSYdDA7/IgwO/+mzj//ptI//6rWQ/+m0j//rtpH/67aR/yoH' +
    'Cf8sBwn/PAkM//v6+v/o5eP/JgwN/+u4lP/rt5P/67eT/+u3k//ruJT/7LqX/zkICf85CAn/OQgJ/zkICf85CAn/eAMV/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/+iUx//olMf/6JTH/sAYa/7AGGv85CAn/OQgJ/zYtJiAMD/8kFxj/6LKO/+m1kP/ptZD/6rWR' +
    '/+u2kv/rtpL/MAoL/zwJDP97BhX/+/r6/zQJC//rt5P/67iU/+u3k//rt5P/67eT/+m1kP/ptI//OQgJ/yEeIP8fHB7/Hxwe' +
    '/zkICf94AxX/eAMV/7AGGv+wBhr/sAYa/7AGGv/6JTH/+iUx/zkICf+wBhr/sAYa/zkICf85CAn/Ny0lIAwP/yYMDf/ruJT/' +
    '67eT/+q2kv/qtZH/6rWR/+q1kf8qBwn/aRAX/zoJDP+ioKD/67eT/+u2kv/rt5P/67aS/+q2kf/rtpL/7LqX/+Ovjf8kFxj/' +
    'JgwN/yIMDv8bCw3/JBcY/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa//olMf85CAn/sAYa/7AGGv85CAn/OQgJ/zgvIyQXGP/r' +
    'tpL/67aS/+q2kv/rt5P/67eT/+u2kv/rt5P/67eT/+u3k//rt5P/67aS/+u3k//rtpL/6rWR/+mzj//qtpL/6raS/+y6l//s' +
    'upf/67iU/+u4lP/ptZD/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/+iUx/zkICf+wBhr/sAYa/zkICf85CAn/OS8iIgwO/+u2' +
    'kv/rtpL/6raS/+u2kv/rt5P/67iU/+u3k//rt5P/67eT/+u3k//qtpL/67eT/+u3k//supf/7LqX/+q2kv/qtpL/67aR/+m0' +
    'j//qtZD/6bSP/+i+of85CAn/eAMV/3gDFf+wBhr/sAYa/7AGGv85CAn/OQgJ/7AGGv85CAn/OQgJ/zovIiIMDv/rtpL/67aS' +
    '/+q2kf/rt5P/67eT/+q2k//qtpL/67eT/+u3k//rtpL/67eT/+u3k//rt5P/6rWR/+q2kv/rt5P/67eT/7tdWP+7XVj/u11Y' +
    '/+mzj//supf/OQgJ/zkICf94AxX/lQgY/3gDFf+wBhr/OQgJ/7AGGv+wBhr/OQgJ/zkICf87LyEiDA7/67aS/+u2kv/rt5P/' +
    '67eT/+u3k//rt5P/6raT/+u2kv/rt5P/67aS/+u3k//rt5P/67eT/+q2kf/qtZH/6bOP/+mzj//nsY3/366P/9mskf/ruJT/' +
    '6L6h/yYMDf85CAn/eAMV/5UIGP94AxX/OQgJ/zkICf+wBhr/OQgJ/zkICf88LyEgDA//67aS/+u2kv/qtpH/67iU/+u4lP/r' +
    'uJT/67eT/+u3k//rtpL/67aS/+u3k//rtpH/6raS/+q2kf/qtZD/6bSP/+mzj//oso7/6bOP/+m0j//ruJT/6L6h/yQXGP85' +
    'CAn/eAMV/5UIGP94AxX/OQgJ/7AGGv85CAn/OQgJ/zkICf89LyAgDA//67aS/+u2kv/rt5P/67aS/+u2kf/qtZH/67eT/+u3' +
    'k//rt5P/67eT/+q2kv/rtpH/6rWR/+u3k//ruJT/67iU/+q2kv/rt5P/2ayR/+u4lP8gDA//GwsN/zkICf85CAn/eAMV/5UI' +
    'GP85CAn/OQgJ/zkICf85CAn/OQgJ/z4vHyYMDf8fHB7/67aS/zkICf85CAn/OQgJ/zgHCf/rt5P/67aS/+u2kv/rtpH/6raR' +
    '/+q2kf/rtpL/6raR/+q2kv/ruJT/6bWQ/+iyjv/msIz/46+N/xsLDf85CAn/OQgJ/3gDFf94AxX/eAMV/zkICf85CAn/OQgJ' +
    '/zkICf8/MBwfHB7/IAwP/+i+of/qtpP/67aR/+u2kf/qtpL/6raS/+q1kf/qtZH/6raS/+u4lP/ruJT/6raS/+m0j//ps4//' +
    'IAwP/yYMDf8mDA3/JBcY/zkICf85CAn/eAMV/3gDFf94AxX/OQgJ/zkICf85CAn/QDEbHQwO/x8cHv/supf/7LqX/+u4lP/r' +
    'tpL/6raT/+q2k//rtpL/6rWQ/+m0j//nsY3/67eT/+y6l//supf/GwsN/xcHCP8XBwj/FwcI/zkICf85CAn/eAMV/zkICf85' +
    'CAn/OQgJ/yQXGP8kFxj/QTIYIAwP/yIMDv/qtpP/67iU/+q2kv/qtZD/6rWR/+q2kv/qtpL/6LKO/9mskf/ZrJH/u11Y/7td' +
    'WP+7XVj/u11Y/yoHCf8sBwn/OQgJ/zkICf85CAn/OQgJ/zkICf8sBwn/QjMYHxwe/yQXGP8kFxj/Hxwe/x8cHv8kFxj/JBcY' +
    '/yQXGP8jHyH/u11Y/ywHCf8wCgv/KwoM/ysKDP8MCwv/DAsL/wwMDP8PDg7/DQ0N/w0NDf8MDAz/CwsK/2QMFP8sBwn/QzQY' +
    'IxcY/yAMD/8gDA//HQwO/x0MDv8gDA//IgwO/yQXGP+7XVj/IgcH/yUHCP8MDAz/DAwM/xYTFP8uLS7/LSst/ywqK/8qKCr/' +
    'JCEj/w0NDf8NDQ3/lQoZ/yUHCP80CQv/RDsRDQ0N/w0LC/8MDAz/DAwM/zc2OP83Njj/Ojk7/y4tLv8tKy3/LSst/y4tLv8k' +
    'ISP/DAsL/w0LC/+pER3/PAkM/zwJDP9FOBUNCwv/DQ0N/w0NDf8MDAz/FhMU/0RCQ/8+PT7/MC4w/y4tLv8tKy3/LSst/y0r' +
    'Lf8kISP/Ix8h/w8ODv8LCwr/uxYh/64THv+CChb/ZAoT/ywHCf9GOBUPDg7/Dw4O/xYTFP8ZFRb/REJD/zc2OP81MzX/MC4w' +
    '/y0rLf8oJij/JCEj/x4ZG/8WExT/GRUW/w8ODv+7FiH/uxYh/5UKGf+CChb/ZAwU/zAKC/9HNhc6CQz/DAwM/xYTFP8NDQ3/' +
    'EA8Q/0RCQ/9EQkP/NTM1/zUzNf8qKCr/Ix8h/x8cHv8ZFRb/FhMU/xYTFP8dFxj/EA8Q/5UKGf+VChn/lQoZ/4gKFv9kDBT/' +
    'NAkL/0g2Fw0NDf8PDg7/Hhkb/x4ZG/+ia2j/Uj9C/+zq6f8kISP/MjEz/x8cHv8eGRv/EA8Q/w8ODv8PDg7/EA8Q/xAPEP8Z' +
    'FRb/DQsL/wwMDP+VChn/iAoW/2QKE/8wCgv/STUYDQ0N/w8ODv8WExT/REJD/0RCQ/9SP0L/REJD/5aFhf8ZFRb/Hhkb/xAP' +
    'EP8ZFRb/IR4g/yQhI/8fHB7/FhMU/xYTFP8hHiD/GRUW/xMREf8NDQ3/PAkM/zwJDP88CQz/SjQYDAwM/x8cHv8fHB7/MjEz' +
    '/xAPEP8TERH/EA8Q/xAPEP8PDg7/Dw4O/xAPEP8oJij/Pj0+/1I/Qv9SP0L/REJD/zAuMP8wLjD/FhMU/xkVFv8QDxD/Dw4O' +
    '/zwJDP80CQv/SzYVJyUn/w0LC/+tqKf/taqk/x8cHv8fHB7/Hhkb/yUjJf8sKiv/Uj9C/5h5d/+YeXf/Ojk7/y4tLv8qKCr/' +
    'KCYo/x4ZG/8MCwv/DAsL/zwJDP8qBwn/TDYUHhkb/wYGBf+fnZ3/sKmm/yMfIf8jHyH/Hhkb/yMfIf81MzX/omto/6JraP86' +
    'OTv/MjEz/yooKv8oJij/Kigq/x4ZG/8PDg7/Dw4O/zoJDP9NNhMPDg7/sKmm/zc2OP9EQkP/LCor/yQhI/8GBgX/NTM1/zUz' +
    'Nf9EQkP/REJD/y4tLv8sKiv/Kigq/yMfIf8kISP/Hhkb/wwMDP8NDQ3/TjUUFhMU/wsLCv+fnZ3/Kigq/zUzNf8sKiv/JyUn' +
    '/xMREf8yMTP/MC4w/z49Pv83Njj/Kigq/ywqK/8qKCr/JCEj/yQhI/8eGRv/DAwM/w0NDf9PNBULCwr/JyUn/ywqK/+wqab/' +
    'Ojk7/zIxM/8tKy3/Hxwe/x0XGP8eGRv/HRcY/zc2OP83Njj/NzY4/zUzNf8sKiv/JCEj/yQhI/8eGRv/DAsL/w0NDf9QNBUP' +
    'Dg7/Kigq/y0rLf+qp6f/MjEz/y0rLf8qKCr/Hxwe/x4ZG/8ZFRb/HRcY/zUzNf86OTv/REJD/0RCQ/8yMTP/KCYo/ygmKP8e' +
    'GRv/Dw4O/wwMDP9RNBYNDQ3/KCYo/y0rLf+qp6f/MC4w/y0rLf8qKCr/Hxwe/x4ZG/8TERH/ExER/yooKv8wLjD/REJD/1I/' +
    'Qv9EQkP/Li0u/yooKv8nJSf/Hhkb/xMREf8NDQ3/UjQWDAwM/yclJ/8sKiv/qqen/zUzNf8yMTP/KCYo/x8cHv8LCwr/JyUn' +
    '/yooKv8wLjD/MjEz/zc2OP8+PT7/Pj0+/zo5O/83Njj/KCYo/x4ZG/8TERH/DAwM/1M0Fg0NDf8nJSf/Kigq/6qnp/8yMTP/' +
    'MC4w/yEeIP8jHyH/EA8Q/yooKv8oJij/LCor/y0rLf8uLS7/LCor/yooKv8oJij/KCYo/yQhI/8ZFRb/EA8Q/wwMDP9UNBYN' +
    'DQ3/KCYo/yooKv+tqKf/NTM1/zAuMP8eGRv/Hhkb/wYGBf8kISP/KCYo/ywqK/8qKCr/KCYo/yclJ/8nJSf/JyUn/yclJ/8h' +
    'HiD/GRUW/xAPEP8MDAz/VTQVDAwM/yQhI/8oJij/rain/zc2OP8wLjD/Hxwe/x8cHv8QDxD/DQ0N/wwMDP8LCwr/DQ0N/x0X' +
    'GP8eGRv/Hhkb/x4ZG/8eGRv/GRUW/wwLC/8MDAz/VjQVDAwM/yUjJf8qKCr/taqk/zUzNf8sKiv/Hhkb/wsLCv+ia2j/mHl3' +
    '/5aFhf81MzX/LSst/yEeIP8WExT/DAwM/wsLCv8NCwv/EA8Q/w0NDf8PDg7/VzQVDQ0N/yMfIf8hHiD/n52d/yooKv8oJij/' +
    'IR4g/xAPEP83Njj/REJD/0RCQ/+YeXf/omto/0RCQ/81MzX/JyUn/x8cHv8eGRv/FhMU/wwMDP8bCw3/WDQVDAwM/x8cHv8n' +
    'JSf/rain/yooKv8jHyH/GRUW/wsLCv83Njj/REJD/z49Pv83Njj/MjEz/y4tLv8qKCr/JyUn/x8cHv8eGRv/EA8Q/wwLC/8i' +
    'DA7/WTQVDQ0N/x8cHv8fHB7/NzY4/wsLCv8QDxD/Dw4O/w8ODv8fHB7/JCEj/yQhI/8kISP/JCEj/yMfIf8hHiD/Hhkb/xYT' +
    'FP8WExT/DAwM/wwLC/8iFxj/WjQUDAsL/wwMDP8MDAz/DQ0N/zQJC/80CQv/NAkL/wsLCv8LCwr/FhMU/xkVFv8dFxj/GRUW' +
    '/xYTFP8WExT/ExER/w0NDf8NDQ3/DAwM/w8ICf9bNBYdDA7/Dw4O/wYGBf8+PT7/LAcJ/zAKC/80CQv/NAkL/w0NDf8MDAz/' +
    'DAwM/wwMDP8MDAz/CwsK/wwMDP8MDAz/DAwM/wwMDP8TERH/EA8Q/wYGBf8GBgX/XDUWDQ0N/wYGBf8+PT7/Li0u/y4tLv8u' +
    'LS7/Li0u/yoHCf8sBwn/LAcJ/ysKDP8sBwn/LAcJ/ywHCf8eGRv/Hhkb/w0NDf8ZFRb/ExER/wsLCv8GBgX/CwsK/101Fg0N' +
    'Df8GBgX/Pj0+/y4tLv8uLS7/MC4w/y4tLv8wLjD/MC4w/y4tLv8tKy3/JyUn/yMfIf8hHiD/Hhkb/x4ZG/8ZFRb/DAsL/wwM' +
    'DP8dFxj/BgYF/w8ICf9eNBcPDg7/DAsL/zUzNf8wLjD/Li0u/y0rLf8dFxj/Dw4O/ywqK/8wLjD/Li0u/yooKv8qKCr/JyUn' +
    '/yMfIf8dFxj/DQ0N/wwMDP8NDQ3/DAsL/w0LC/8GBgX/DwgJ/182FQ8ODv8+PT7/Pj0+/zIxM/8fHB7/DQ0N/zo5O/8+PT7/' +
    'MjEz/zIxM/9SP0L/omto/y4tLv8qKCr/Ix8h/wsLCv8MDAz/HRcY/xYTFP8PCAn/CwsK/2A2Fg0NDf86OTv/Ojk7/ywqK/8d' +
    'Fxj/DQ0N/x8cHv8kISP/FhMU/xMREf8fHB7/KCYo/xYTFP8QDxD/ExER/wsLCv8NDQ3/Hhkb/x4ZG/8WExT/CwsK/wYGBf9h' +
    'NhQNDQ3/NTM1/zUzNf8uLS7/Hxwe/xMREf81MzX/MjEz/ygmKP8oJij/JSMl/yQhI/8kISP/JCEj/x8cHv8MDAz/DQ0N/wYG' +
    'Bf8GBgX/BgYF/2I0Fg8ODv8NDQ3/LCor/y4tLv8tKy3/Hxwe/xAPEP8wLjD/NTM1/yooKv8oJij/HAYG/xwGBv8XBwj/IgcH' +
    '/yIHB/8iBwf/HAYG/xwGBv8TERH/EA8Q/wsLCv9jNBYNDQ3/GRUW/x4ZG/8oJij/Li0u/ywqK/8qKCr/FhMU/xMREf8PDg7/' +
    'Dw4O/xwGBv81MzX/sKmm/6qnp/+qp6f/IgcH/2kQF/9kDBT/IgcH/xwGBv8iBwf/ZDUYDAwM/w0NDf8fHB7/LSst/ysKDP8l' +
    'Bwj/JgwN/ysKDP8rCgz/KwoM/yUHCP8lBwj/Kigq/5aFhf+WhYX/loWF/xcHCP+CChb/ggoW/2kQF/94AxT/PAkM/xwGBv8c' +
    'Bgb/ZTUYDAwM/wwMDP8hHiD/IR4g/yUHCP9SP0L/8vHx/+jl4//s6un/KwoM/5UKGf+IChb/LAcJ/ywHCf8wCgv/mZeY/ywH' +
    'Cf+VChn/iAoW/4gKFv+IChb/ZAoT/xwGBv8iBwf/ZjUYDAwM/xkVFv8ZFRb/MAoL/zo5O/+1qqT/taqk/7WqpP8mDA3/rhMe' +
    '/64THv+qEh7/qREd/2YOFf8lBwj/JQcI/zUHCf9uBhP/bgYT/3cDFf93AxX/ZAwU/xwGBv8cBgb/ZzMaEA8Q/w0NDf8+PT7/' +
    'REJD/z49Pv8iBwf/Uj9C/9jPyf/Yz8n/2M/J/zwJDP/VHSj/uxYh/7sWIf+7FiH/aRAX/yUHCP8wCgv/ewYV/2QKE/9kChP/' +
    'PAkM/zwJDP88CQz/IgcH/yIHB/9oMhwPDg7/Dw4O/ygmKP8nJSf/KwoM/ysKDP8lBwj/JQcI/ysKDP8rCgz/MAoL/zwJDP+a' +
    'Chn/lQoZ/6oSHv+pER3/iAoW/ysKDP8rCgz/ggoW/2EtMf88CQz/PAkM/3sGFf97BhX/Zg4V/yIHB/8iBwf/aTIcDQ0N/wwM' +
    'DP8MCwv/IgcH/ysKDP8rCgz/YS0x/2ceI/8mDA3/ZAwU/2kQF/+qEh7/iAoW/4gKFv9kDBT/Zg4V/2QMFP8rCgz/KwoM/2YO' +
    'Ff9pEBf/xkpM/8ZKTP9oFRv/aRAX/2QMFP8cBgb/HAYG/2oxHSUHCP8wCgv/LAcJ/6Wjo/8wLjD/Li0u/zAKC/88CQz/ggoW' +
    '/7sWIf+7FiH/YS0x/2gVG/9oFRv/qhIe/6oSHv+VChn/MAoL/zAKC/9nHiP/Zx4j/2ceI//GSkz/xkpM/2ceI/9nHiP/Zx4j' +
    '/yUHCP8iBwf/ay8fKwoM/yUHCP9mDhX/qhIe/6oSHv+qEh7/qhIe/6oSHv88CQz/ZAwU/4wJFv+CChb/aBUb/6oSHv+7XVj/' +
    'u11Y/5UKGf+VChn/aRAX/yoHCf8lBwj/mZeY/5mXmP+fnZ3/qqen/6elpf+qp6f/qqen/5aFhf8XBwj/HAYG/2wvIBwGBv8c' +
    'Bgb/YS0x/8ZKTP+uEx7/qhIe/64THv/cNjv/YS0x/2ceI/9hLTH/YS0x/2EtMf+qEh7/omto/6JraP9hLTH/YS0x/2EtMf80' +
    'CQv/MAoL/xwGBv8cBgb/HAYG/xwGBv8cBgb/HAYG/xwGBv8cBgb/HAYG/xwGBv8cBgb/bS8eKgcJ/xwGBv/y8fH/9vb2//b2' +
    '9v/29vb/8vHx//Tz8//i3tv/2M/J/9jPyf/Yz8n/2dPP/97Y1f/o5eP/6OXj/+jl4//s6un/taqk/xwGBv8iBwf/EQkJ/xEJ' +
    'Cf8RCQn/EQkJ/xcHCP8XBwj/FwcI/xcHCP8XBwj/bi4VIgcH/yIHB/8iBwf/IgcH/yUHCP8iBwf/JQcI/yUHCP8iBwf/IgcH' +
    '/yIHB/8lBwj/JQcI/yUHCP8lBwj/JQcI/yUHCP8lBwj/JQcI/yUHCP8lBwj/by8SIAwP/yAMD/8bCw3/GwsN/x0MDv8dDA7/' +
    'IAwP/yAMD/8dDA7/IAwP/yAMD/8dDA7/IAwP/yAMD/8gDA//IAwP/yAMD/8gDA//',
    'EzQHOQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/xM/AjkICf85CAn/FDQJOQgJ/zkICf85CAn/mAgY/5gIGP+YCBj/mAgY' +
    '/zkICf85CAn/FD8DOQgJ/zkICf85CAn/FTYOOQgJ/7AGGv/6JjL/+iYy/7AGGv85CAn/OQgJ/zkICf85CAn//////zkICf+w' +
    'Bhr/OQgJ/zkICf8WNw85CAn/sAYa//omMv/6JjL/sAYa/5gIGP85CAn/OQgJ/zkICf85CAn/OQgJ/7AGGv85CAn/OQgJ/zkI' +
    'Cf8XKws5CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/xc3EDkICf94AxX/sAYa//omMv/6JjL/' +
    'sAYa/5gIGP85CAn/OQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/OQgJ/zkICf8YKh45CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv+w' +
    'Bhr/+iYy//omMv/6JjL/sAYa/7AGGv85CAn/OQgJ/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/mAgY/zkICf+w' +
    'Bhr/+iYy/7AGGv+wBhr/OQgJ/zkICf8ZLB05CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv/6JjL/+iYy/7AGGv+wBhr/eAMV/3gD' +
    'Ff85CAn/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/OQgJ/5gIGP85CAn/sAYa//omMv+wBhr/eAMV/3gDFf85CAn/OQgJ/xou' +
    'HjkICf+wBhr/eAMV/3gDFf+wBhr/+iYy//omMv+wBhr/sAYa/7AGGv94AxX/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/OQgJ' +
    '/7AGGv85CAn/mAgY/7AGGv+wBhr/sAYa/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/xsuHzkICf85CAn/eAMV/3gDFf94AxX/' +
    'eAMV/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv85CAn/mAgY/7AGGv+wBhr/' +
    'sAYa/zkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf8cLCI5CAn/OQgJ/zkICf85CAn/OQgJ/zkICf85CAn/eAMV/3gDFf+w' +
    'Bhr/sAYa/7AGGv+wBhr/eAMV/3gDFf94AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/3gDFf94AxX/OQgJ/zkICf85CAn/HSokOQgJ/zkICf94AxX/eAMV/3gDFf94AxX/eAMV/7AGGv85CAn/OQgJ/3gD' +
    'Ff+wBhr/sAYa/7AGGv+wBhr/sAYa/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy//om' +
    'Mv/6JjL/sAYa/7AGGv94AxX/eAMV/zkICf85CAn/HignOQgJ/3gDFf85CAn/eAMV/3gDFf/6JjL/sAYa/7AGGv+wBhr/sAYa' +
    '/7AGGv+wBhr/OQgJ/zkICf85CAn/OQgJ/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa' +
    '/7AGGv+wBhr/sAYa//omMv/6JjL/+iYy/5gIGP94AxX/eAMV/zkICf85CAn/HycpOQgJ/zkICf94AxX/eAMV/7AGGv/6JjL/' +
    '+iYy//omMv/6JjL/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy//omMv/6JjL/mAgY/3gDFf94AxX/OQgJ/zkICf8gJis5' +
    'CAn/OQgJ/zkICf85CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv+wBhr/eAMV/3gDFf94AxX/eAMV/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/6' +
    'JjL/+iYy/5gIGP94AxX/eAMV/zkICf85CAn/ISQEOQgJ/zkICf85CAn/OQgJ/yErJzkICf85CAn/OQgJ/7AGGv+wBhr/sAYa' +
    '/7AGGv/6JjL/+iYy/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/3gDFf94AxX/eAMV/3gDFf94AxX/eAMV' +
    '/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy/7AGGv+YCBj/eAMV/3gDFf85CAn/OQgJ/yIjAjkICf85CAn/' +
    'IiwmOQgJ/7AGGv+wBhr/sAYa/7AGGv/6JjL/+iYy/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/6JjL/+iYy//omMv+w' +
    'Bhr/sAYa/7AGGv+wBhr/sAYa/3gDFf85CAn/eAMV/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/mAgY/5gIGP94' +
    'AxX/OQgJ/zkICf8jLCc5CAn/sAYa/7AGGv+YCBj/+iYy//omMv+wBhr/sAYa/7AGGv+wBhr/eAMV/3gDFf+wBhr/sAYa/7AG' +
    'Gv/6JjL/+iYy//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv85CAn/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AG' +
    'Gv+wBhr/mAgY/3gDFf94AxX/OQgJ/zkICf8kKyg5CAn/OQgJ/7AGGv+wBhr/mAgY//omMv+wBhr/sAYa/7AGGv94AxX/eAMV' +
    '/3gDFf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/sAYa' +
    '/7AGGv+wBhr/sAYa/7AGGv85CAn/sAYa/7AGGv+YCBj/eAMV/zkICf85CAn/JSsoOQgJ/7AGGv85CAn/sAYa/5gIGP+wBhr/' +
    'sAYa/7AGGv94AxX/eAMV/3gDFf85CAn/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/OQgJ/zkICf+wBhr/sAYa/7AGGv+wBhr/+iYy/zkICf85CAn/sAYa/3gDFf85CAn/OQgJ/yYqKTkICf+w' +
    'Bhr/sAYa/zkICf+wBhr/mAgY/5gIGP+wBhr/eAMV/3gDFf85CAn/OQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy/7AGGv85' +
    'CAn/OQgJ/5gIGP85CAn/JykqOQgJ/zkICf+wBhr/mAgY/5gIGP+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf85CAn/6raS/+y4' +
    'k/85CAn/OQgJ/7AGGv+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/sAYa//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/+iYy//omMv/6JjL/OQgJ/5gIGP85CAn/KCkrOQgJ/7AGGv+YCBj/mAgY/zkICf85CAn/sAYa' +
    '/7AGGv+wBhr/sAYa/zkICf/qtpL/6reT/+q2kv/qtpL/OQgJ/zkICf+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/+iYy' +
    '//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/+iYy//omMv+wBhr/OQgJ/zkICf85CAn/OQgJ' +
    '/yknLTkICf85CAn/mAgY/5gIGP+YCBj/OQgJ/zkICf85CAn/sAYa/7AGGv+wBhr/OQgJ/zkICf/qt5P/6reT/+q3k//rtpL/' +
    '6reT/zkICf+wBhr/sAYa/zkICf85CAn/eAMV/7AGGv+wBhr/+iYy//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/+iYy//omMv+wBhr/sAYa/zkICf85CAn/OQgJ/yomLjkICf85CAn/OQgJ/zkICf85CAn/OQgJ/zkICf8g' +
    'DQ//OQgJ/7AGGv+wBhr/sAYa/zkICf/qtpH/67aS/+q3k//qt5P/7LiT/3IFE/85CAn/sAYa/7AGGv85CAn/OQgJ/3gDFf94' +
    'AxX/sAYa//omMv/6JjL/sAYa/7AGGv+wBhr/sAYa/zkICf+YCBj/sAYa/5gIGP85CAn/sAYa//omMv+wBhr/sAYa/7AGGv85' +
    'CAn/eAMV/zkICf8rLScgDQ//OQgJ/7AGGv+wBhr/OQgJ/zkICf/qtpH/67aS/+q2kv/qtpL/cgUT/2wIEv85CAn/sAYa/7AG' +
    'Gv85CAn/OQgJ/zkICf94AxX/sAYa//omMv/6JjL/sAYa/7AGGv+wBhr/sAYa/zkICf+YCBj/sAYa/zkICf85CAn/sAYa/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf8sLSceDA//OQgJ/zkICf+wBhr/OQgJ/+q2kf/rtpL/67aS/+u2kv+HDhn/yxkk' +
    '/6MRHf85CAn/sAYa/zkICf85CAn/6raS/zkICf94AxX/sAYa//omMv+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf+wBhr/mAgY' +
    '/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/eAMV/zkICf8tLSYeDA//JA4Q/zkICf85CAn/OQgJ/+q0kP9yBRP/' +
    'eQoW/70TIP+9EyD/aAoT/+y4k/85CAn/OQgJ/zkICf/qt5P/6reT/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/zkICf+wBhr/mAgY/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv94AxX/OQgJ/y4tJh4MD/8kDhD/OQgJ/zkICf/q' +
    'tJD/6raR/2wIEv9oChP/aAoT/+y4k//rtpL/7LiT/zkICf85CAn/67aS/+u2kv/qtpH/67aS/zkICf+wBhr/sAYa/7AGGv+w' +
    'Bhr/sAYa/7AGGv+wBhr/OQgJ/7AGGv85CAn/OQgJ/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/3gDFf85CAn/Ly0mHgwP/yQO' +
    'EP85CAn/OQgJ/+q0kP/qtpH/6raR/+u2kv/qtpH/6raR/+u2kv/rtpL/67aS/+u2kv/rtpL/7LiT/+u2kv/qtpH/OQgJ/zkI' +
    'Cf+wBhr/sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/sAYa/zkICf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv94AxX/OQgJ/zkI' +
    'Cf8wLSYeDA//Jg4P/+exjv85CAn/6bSP/+q0kP/qtpH/67aS/+u2kv8gBgf/HgYH/x4GB/8gBgf/IAYH/x4GB/8mBwj/67aS' +
    '/+q2kf/rtpL/OQgJ/zkICf+wBhr/sAYa/7AGGv+wBhr/OQgJ/zkICf85CAn/mAgY/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa' +
    '/3gDFf85CAn/OQgJ/zEtJh4MD/8kDhD/57GO/+m0j//qtJD/6raR/+q2kf/qtpH/JgcI/yYHCP8mDg//qJ6a/6iemv8eBgf/' +
    'IAYH/+y4k//rtpL/6raR/+q2kf/rtpL/OQgJ/3gDFf94AxX/eAMV/zkICf85CAn/OQgJ/5gIGP+wBhr/sAYa/7AGGv+wBhr/' +
    'sAYa/7AGGv+wBhr/sAYa/zkICf85CAn/Mi0mIA0P/yQOEP/ptI//6bSP/+q0kP/qtJD/IAYH/yYHCP8oDA3//////zsKDf/3' +
    '9vb/3drZ/y4HCf/qt5P/67aS/+u2kv/qtpH/67aS/+q3k/85CAn/eAMV/3gDFf94AxX/OQgJ/zkICf+YCBj/mAgY/7AGGv+w' +
    'Bhr/sAYa//omMv/6JjL/OQgJ/7AGGv+wBhr/OQgJ/zkICf8zLSYeDA//JA4Q/+m0j//qtJD/6rSQ/+q0kP/qtpH/67aS/yYH' +
    'CP8uBwn/OwoN//r5+f/m5eX/Jg4P/+y4k//qt5P/67aS/+q3k//suJP/77qW/zkICf85CAn/OQgJ/zkICf85CAn/eAMV/7AG' +
    'Gv+wBhr/sAYa/7AGGv+wBhr/+iYy//omMv/6JjL/sAYa/7AGGv85CAn/OQgJ/zQtJh4MD/8kDhD/6LOO/+q0kP/qtpH/6raR' +
    '/+u2kv/rtpL/LQoM/zsKDf9+DBf/+vn5/zULDf/rtpL/7LiT/+y4k//qt5P/6reT/+q2kv/os47/OQgJ/yUbHP8lGxz/JRsc' +
    '/zkICf94AxX/eAMV/7AGGv+wBhr/sAYa/7AGGv/6JjL/+iYy/zkICf+wBhr/sAYa/zkICf85CAn/NS0lIg0Q/yYOD//suJP/' +
    '6reT/+q2kv/qtpH/6raR/+q2kf8uBwn/eQoW/zULDf+onpr/6reT/+u2kv/qt5P/67aS/+q2kf/rtpL/6reT/+Wwjf8lGxz/' +
    'Jg4P/yQOEP8WCAn/Jg4P/zkICf94AxX/sAYa/7AGGv+wBhr/sAYa//omMv85CAn/sAYa/7AGGv85CAn/OQgJ/zYvIyQOEP/r' +
    'tpL/67aS/+q3k//rtpL/67aS/+u2kv/rtpL/7LiT/+q3k//qt5P/67aS/+q3k//rtpL/6raR/+izjv/qt5P/6reT//C9mv/q' +
    't5P/6reT/+q3k//qtJD/OQgJ/3gDFf+wBhr/sAYa/7AGGv+wBhr/+iYy/zkICf+wBhr/sAYa/zkICf85CAn/Ny8iIg0Q/+u2' +
    'kv/rtpL/6reT/+u2kv/rtpL/7LiT/+q3k//qt5P/7LiT/+u2kv/qtpL/67aS/+u2kv/vupb/8LuX/+q3k//qt5P/6raR/+q0' +
    'kP/qtJD/6rSQ//C9mv85CAn/eAMV/3gDFf+wBhr/sAYa/7AGGv85CAn/OQgJ/7AGGv85CAn/OQgJ/zgvIiINEP/rtpL/67aS' +
    '/+q2kf/rtpL/67aS/+q2kv/qtpL/6reT/+y4k//rtpL/67aS/+u2kv/rtpL/6raR/+q3k//qt5P/6reT/6pWVf+qVlX/qlZV' +
    '/+m0j//wu5f/OQgJ/zkICf94AxX/mAgY/3gDFf+wBhr/OQgJ/7AGGv+wBhr/OQgJ/zkICf85LyEiDRD/67aS/+u2kv/qt5P/' +
    '6reT/+u2kv/rtpL/6raS/+u2kv/qt5P/67aS/+u2kv/suJP/7LiT/+q2kf/qtpH/6bSP/+m0j//lsI3/3K2P/8unkf/qt5P/' +
    '7MCi/yYOD/85CAn/eAMV/5gIGP94AxX/OQgJ/zkICf+wBhr/OQgJ/zkICf86LyEiDRD/67aS/+u2kv/qtpH/7LiT/+y4k//s' +
    'uJP/6reT/+u2kv/rtpL/67aS/+u2kv/rtpL/6reT/+q2kf/qtJD/6bSP/+m0j//os47/6LOO/+m0j//qt5P/7MCi/yYOD/85' +
    'CAn/eAMV/5gIGP94AxX/OQgJ/7AGGv85CAn/OQgJ/zkICf87LyAiDRD/67aS/+u2kv/qt5P/67aS/+q2kf/qtpH/6reT/+u2' +
    'kv/rtpL/67aS/+q2kv/qtpH/6raR/+q3k//suJP/7LiT/+q3k//qt5P/3K2P/+q3k/8gDQ//EQsL/zkICf85CAn/eAMV/5gI' +
    'GP85CAn/OQgJ/zkICf85CAn/OQgJ/zwvHyQOEP8gHB3/67aS/zkICf85CAn/OggJ/zoICf/qt5P/67aS/+u2kv/qtpH/6raR' +
    '/+q2kf/rtpL/6raR/+q2kv/suJP/6raS/+exjv/lsI3/5bCN/x0MD/85CAn/OQgJ/3gDFf94AxX/eAMV/zkICf85CAn/OQgJ' +
    '/zkICf89MBwgHB3/Ig0Q/+zAov/qtpL/6raR/+u2kv/qtpL/6raS/+q2kf/qtpH/6reT/+y4k//qt5P/6raS/+q0kP/os47/' +
    'HgwP/yQOEP8mDg//Jg4P/zkICf85CAn/eAMV/3gDFf94AxX/OQgJ/zkICf85CAn/PjEbHQwP/yAcHf/wvZr/6reT/+y4k//r' +
    'tpL/6raS/+q2kv/rtpL/6rSQ/+m0j//nsY7/6reT//C9mv/wvZr/GQ0P/xYICf8WCAn/FggJ/zkICf85CAn/eAMV/zkICf85' +
    'CAn/OQgJ/yYOD/8mDg//PzIYIA0P/yQOEP/qtpL/7LiT/+q3k//qtJD/6raR/+q2kv/qtpL/6LOO/9ytj//Lp5H/qlZV/6pW' +
    'Vf+qVlX/qlZV/yYHCP8tCgz/OQgJ/zkICf85CAn/OQgJ/zkICf8uBwn/QDMYIBwd/yYOD/8lGxz/JRsc/yUbHP8lGxz/JRsc' +
    '/yUbHP8lGxz/qlZV/y4HCf8tCgz/LQoM/y0KDP8LCwv/DAsL/wwMDP8ODQ3/Dg0N/w4NDf8MDAz/CwsK/2QOFf8uBwn/QTQY' +
    'JA4Q/yAND/8eDA//HQwP/x0MD/8eDA//JA4Q/yYOD/+qVlX/JgcI/yYHCP8NDAz/DAwM/xUTFP8tLC3/LSwt/ywrLP8rKSv/' +
    'IyEj/w0MDP8ODQ3/oREd/yYHCP8zBwr/QjsRDg0N/w0MDP8MDAz/DQwM/zg2OP84Njj/ODY4/y8tL/8tLC3/LSwt/y8tL/8j' +
    'ISP/CwsK/wwLC/+nER7/OwoN/zsKDf9DOBUNDAz/DQ0M/w0NDP8MDAz/FRMU/0VCRP9APkD/Ly0v/y0sLf8sKyz/LSwt/y0s' +
    'Lf8lIiT/IiAi/w4NDf8LCwr/vRMg/6cRHv+HDhn/aAoT/y4HCf9EOBUODQ3/Dg0N/xcVFv8XFRb/RUJE/zg2OP82NDb/Ly0v' +
    '/y0sLf8pJif/IyEj/xsZG/8XFRb/GBYY/w4NDf+9EyD/vRMg/48OGv9+DBf/ZgwU/y0KDP9FNhc1Cw3/DAwM/xUSE/8NDAz/' +
    'FQ8Q/0VCRP9FQkT/MzI0/zMyNP8rKSv/IiAi/yAcHf8XFRb/FRIT/xcVFv8YFhj/FBER/48OGv+bDRv/jw4a/4sOGf9mDBT/' +
    'MwcK/0Y2Fw4NDf8ODQ3/HBsc/xsZG/+CZWP/gmVj/+rq6v8lIiT/MzI0/yEcHv8cGxz/FQ8Q/w4NDf8ODQ3/FBER/w4NDf8Y' +
    'Fhj/DQwM/w0MDP+PDhr/hw4Z/2YMFP8uBwn/RzUYDg0N/w4NDf8VExT/SUJE/0lCRP9PP0L/RUJE/4mCgP8XFRb/HBsc/xUP' +
    'EP8XFRb/IB4g/yIgIv8gHiD/FxUW/xUTFP8gHiD/GRcZ/xUSE/8ODQ3/OwoN/zsKDf87Cg3/SDQYDAwM/xwbHP8cGxz/MzI0' +
    '/xUPEP8UERH/FBER/w4NDf8ODQ3/Dg0N/w4NDf8pJif/Ozk7/08/Qv9PP0L/RUJE/zAvMf8wLzH/FRMU/xcVFv8UERH/Dg0N' +
    '/zsKDf81Cw3/STYVJiQl/wwLC/+uoZv/uaKV/yEcHv8gHiD/Ghga/yYkJf8sKyz/Tz9C/4N1dP+DdXT/Ozk7/y0sLf8qKSr/' +
    'KSYn/xoYGv8LCwv/DAsL/zsKDf8uBwn/SjYUGhga/wYEA/+onpr/rqGb/yIgIv8iICL/Gxkb/yIgIv82NDb/iWxq/4lsav87' +
    'OTv/MzI0/yopKv8pJif/Kikq/xwbHP8ODQ3/Dg0N/zsKDf9LNhMODQ3/rqGb/zg2OP9APkD/LCss/yMhI/8IBwf/MzI0/zMy' +
    'NP9JQkT/SUJE/y8tL/8sKyz/Kikq/yIgIv8jISP/HBsc/wwMDP8ODQ3/TDUUFRMU/wsLCv+onpr/Kykr/zMyNP8sKyz/JiQl' +
    '/xQREf8wLzH/MC8x/0A+QP84Njj/Kikq/yspK/8qKSr/IyEj/yMhI/8cGxz/DQwM/w0NDP9NNBULCwr/JiQl/yspK/+uoZv/' +
    'Ozk7/zMyNP8sKyz/IB4g/xkXGf8aGBr/GRcZ/zg2OP84Njj/ODY4/zY0Nv8rKSv/IyEj/yMhI/8aGBr/DAsL/w4NDf9ONBUO' +
    'DQ3/Kykr/ywrLP+uoZv/MC8x/y0sLf8qKSr/HBsc/xsZG/8YFhj/GRcZ/zMyNP84Njj/RUJE/0VCRP8zMjT/KSYn/ykmJ/8c' +
    'Gxz/Dg0N/wsLC/9PNBYNDAz/KSYn/y0sLf+uoZv/MC8x/ywrLP8qKSr/IRwe/xwbHP8UERH/FBER/yopKv8wLzH/RUJE/08/' +
    'Qv9JQkT/LSwt/yopKv8mJCX/Gxkb/xQREf8NDQz/UDQWDQwM/yYkJf8rKSv/rqGb/zMyNP8wLzH/KSYn/yAeIP8LCwr/JiQl' +
    '/yopKv8wLzH/MzI0/zg2OP9APkD/Ozk7/zs5O/84Njj/KSYn/xwbHP8VEhP/DQwM/1E0Fg4NDf8pJif/Kikq/66hm/8zMjT/' +
    'MC8x/yAeIP8iICL/Dg0N/yopKv8pJif/LCss/y0sLf8tLC3/Kykr/ykmJ/8pJif/KSYn/yUiJP8YFhj/Dg0N/w0MDP9SNBYO' +
    'DQ3/KSYn/yopKv+uoZv/NjQ2/zAvMf8cGxz/Gxkb/wgHB/8jISP/KSYn/ywrLP8qKSr/KSYn/yYkJf8mJCX/JiQl/yYkJf8g' +
    'HiD/GRcZ/xQREf8NDQz/UzQVDAwM/yMhI/8pJif/rqGb/zg2OP8wLzH/HBsc/yEcHv8UERH/Dg0N/wwMDP8KCQn/Dg0N/xkX' +
    'Gf8aGBr/HBsc/xsZG/8aGBr/GBYY/wwLC/8NDAz/VDQVDQwM/yYkJf8qKSr/rqGb/zMyNP8rKSv/HBsc/wsLCv+CZWP/iYKA' +
    '/5eQjf82NDb/LCss/yAeIP8VExT/DAwM/woJCf8NDAz/FQ8Q/w0NDP8ODQ3/VTQVDg0N/yIgIv8gHiD/qJ6a/yopKv8pJif/' +
    'IB4g/xQREf84Njj/RUJE/0VCRP+DdXT/gmVj/0lCRP8zMjT/KSYn/xwbHP8bGRv/FRMU/w0MDP8kDhD/VjQUDAwM/yEcHv8m' +
    'JCX/rqGb/yopKv8jISP/FxUW/woJCf82NDb/RUJE/0A+QP84Njj/MzI0/y8tL/8qKSr/JiQl/yEcHv8bGRv/FQ8Q/wsLC/9X' +
    'NBQNDQz/IRwe/yAcHf84Njj/CgkJ/xQREf8ODQ3/Dg0N/yAcHf8lIiT/IyEj/yIgIv8jISP/IiAi/yAeIP8bGRv/FxUW/xUT' +
    'FP8NDQz/CwsL/1g0FgwLC/8NDAz/DAwM/w0NDP8zBwr/NQsN/zMHCv8LCwr/CgkJ/xUTFP8YFhj/GRcZ/xgWGP8XFRb/FRMU' +
    '/xQREf8NDAz/Dg0N/w0MDP8MDAz/IyEj/yQOEP9ZNBYWCAn/CgkJ/wYEA/8ODQ3/LgcJ/y4HCf8zBwr/MwcK/w0NDP8NDAz/' +
    'DAwM/wwMDP8NDAz/CwsK/wwMDP8NDAz/DAwM/wwMDP8ODQ3/Dg0N/yUbHP8iDRD/WjUTCgkJ/wYEA/8MDAz/CwsK/yYkJf8c' +
    'Gxz/Gxkb/y4HCf8uBwn/LgcJ/y0KDP8tCgz/LQoM/y4HCf8aGBr/FRMU/xUTFP8ODQ3/DQwM/1s1EwoJCf8GBAP/Dg0N/wgH' +
    'B/9APkD/LSwt/y8tL/8tLC3/Kykr/ykmJ/8gHiD/IiAi/yUiJP8jISP/IiAi/yIgIv8bGRv/GRcZ/w0NDP9cNRMKCQn/CAcH' +
    '/w0NDP8GBAP/QD5A/y8tL/8vLS//LSwt/y8tL/8vLS//LSwt/y0sLf8lIiT/IyEj/yIgIv8gHiD/Gxkb/xsZG/8ODQ3/XTcT' +
    'DQ0M/wYEA/9APkD/Ly0v/y8tL/8vLS//Ly0v/zAvMf8vLS//Ly0v/y0sLf8pJif/IiAi/yAeIP8bGRv/Gxkb/xcVFv8LCwv/' +
    'DAwM/143Ew4NDf8LCwv/MzI0/y8tL/8vLS//LSwt/xkXGf8ODQ3/Kykr/zAvMf8vLS//Kikq/yopKv8mJCX/IB4g/xkXGf8O' +
    'DQ3/DAwM/w4NDf9fNxMKCQn/KSYn/w4NDf87OTv/QD5A/zMyNP8gHB3/DQ0M/zs5O/9APkD/MzI0/zMyNP9PP0L/gmVj/y8t' +
    'L/8qKSr/IiAi/wsLCv8NDAz/YDYUCgkJ/woJCf8gHiD/Dg0N/zs5O/84Njj/Kykr/xkXGf8ODQ3/IRwe/yMhI/8VExT/FRIT' +
    '/yEcHv8pJif/FxUW/xQREf8UERH/CwsK/w0MDP9hNhQKCQn/FBER/xUTFP8ODQ3/NjQ2/zY0Nv8vLS//IRwe/xQREf8zMjT/' +
    'MzI0/ykmJ/8pJif/JSIk/yUiJP8lIiT/IyEj/xwbHP8NDAz/DQ0M/2I3EwgHB/8ODQ3/Dg0N/ywrLP8bBwf/GwcH/xsHB/8g' +
    'Bgf/IAYH/yAGB/8bBwf/GwcH/ykmJ/8pJif/JiQl/yYkJf8cGxz/Dg0N/wwMDP9jNxEIBwf/DQ0M/xgWGP8cGxz/GwcH/zY0' +
    'Nv+uoZv/qJ6a/66hm/8gBgf/ZBIZ/2QOFf8gBgf/IAYH/yYHCP8MDAz/DAwM/2Q4EAgHB/8MDAz/DQ0M/yAGB/8qKSr/KAwN' +
    '/yYHCP8oDA3/LQoM/ysLDf8tCgz/JgcI/yYHCP87Cg3/GwcH/xsHB/9lNhILCwr/CgkJ/y8tL/8MDAz/DAwM/xsHB/8vLS//' +
    'JgcI/08/Qv/x7/D/5uXl/+7t7f8tCgz/jw4a/4sOGf8tCgz/LgcJ/y0KDP9mNRUKCQn/CgkJ/yAcHf8cGxz/IAYH/xsHB/8b' +
    'Bwf/GwcH/y0KDP9WMzf/uaKV/+LIt/+5opX/KAwN/70TIP+9EyD/oREd/6MRHf9kDhX/JgcI/yYHCP9nNRUKCQn/CAcH/wgH' +
    'B/8WCAn/GwcH/yAGB/9iGB7/OwoN/yYHCP9PP0L/1s3G/9XPy//Wzcb/OwoN/8sZJP+9EyD/vRMg/70TIP9kDhX/JgcI/y0K' +
    'DP9oNRUeBgf/JgcI/yAGB/+DdXT/IyEj/yIgIv8rCw3/KAwN/yYHCP8mBwj/LQoM/ysLDf8tCgz/OwoN/5sNG/+bDRv/oxEd' +
    '/6MRHf+HDhn/KAwN/y0KDP9pMxcbBwf/GwcH/zsKDf95Chb/eQoW/3kKFv95Chb/IAYH/ygMDf8rCw3/YCIo/2IYHv8oDA3/' +
    'ZA4V/2QSGf+nER7/iw4Z/4cOGf9kDhX/ZA4V/2YMFP8tCgz/LQoM/2ozFwYEA/8GBAP/YCIo/4sOGf8mBwj/NQsN/y4HCf+u' +
    'oZv/Ly0v/y8tL/8zBwr/OwoN/34MF/+9EyD/vRMg/1YzN/9kEhn/ZBIZ/6cRHv+nER7/jw4a/y0KDP81Cw3/azMXGwcH/wYE' +
    'A/8oDA3/IAYH/2QSGf+hER3/oREd/6cRHv+hER3/oREd/zsKDf9mDBT/jw4a/4cOGf9+DBf/oREd/6pWVf+qVlX/oREd/48O' +
    'Gv9kEhn/JgcI/yYHCP9sMxcbBwf/GwcH/xsHB/8bBwf/VjM3/9s9Qv+nER7/pxEe/6cRHv/bPUL/VjM3/2AiKP+hER3/jw4a' +
    '/2AiKP+nER7/iWxq/4lsav+PDhr/hw4Z/2AiKP8zBwr/LQoM/200FhYICf8tCgz/GwcH//Px8v/59/j/9/b2//X09P/x7/D/' +
    '9fT0/+Hg4P/Vz8v/1s3G/9XPy//X0c7/29XT/+bl5f/m5eX/5uXl/+rq6v+5opX/GwcH/yAGB/9uNRUmBwj/JgcI/yYHCP8m' +
    'Bwj/JgcI/yYHCP8mBwj/JgcI/yYHCP8mBwj/JgcI/yYHCP8mBwj/JgcI/yYHCP8mBwj/JgcI/yYHCP8mBwj/JgcI/yYHCP9v' +
    'NhIiDRD/HgwP/xkND/8ZDQ//GQ0P/x0MD/8eDA//HgwP/x4MD/8eDA//HgwP/x0MD/8eDA//IA0P/yAND/8eDA//IA0P/yAN' +
    'D/8='
  ];
  const styles = document.createElement('style');
  styles.textContent = `
    .ga-wear {
      --c-bg:#F5F5F5; --c-surface:#FFF; --c-subtle:#EDEDED; --c-border-strong:#BDBDBD;
      --c-text:#111; --c-ink:#111; --c-on-ink:#FFF;
      --ga-s1:4px; --ga-s2:8px; --ga-s3:12px; --ga-s4:16px;
      box-sizing:border-box; display:grid; gap:var(--ga-s3); min-width:0;
      padding:var(--ga-s3); color:var(--c-text); background:var(--c-surface);
      border:2px solid var(--c-ink); box-shadow:inset 0 0 0 2px var(--c-subtle);
      font:700 16px/1.4 "Cubic 11","Noto Sans TC",sans-serif;
    }
    .ga-wear h2,.ga-wear p { margin:0; }
    .ga-wear h2 { font-size:24px; }
    .ga-wear canvas { display:block; image-rendering:pixelated; }
    .ga-wear .ga-wear-preview { margin-inline:auto; width:320px; max-width:100%; height:auto; }
    .ga-wear button {
      min-width:44px; min-height:44px; padding:var(--ga-s1) var(--ga-s2);
      border:1px solid var(--c-ink); border-radius:0; color:var(--c-text);
      background:var(--c-surface); font:inherit; cursor:pointer;
    }
    .ga-wear button:active { transform:translateY(2px); }
    .ga-wear button:focus-visible { outline:2px solid var(--c-ink); outline-offset:2px; }
    .ga-wear button[aria-pressed="true"],.ga-wear .ga-wear-primary {
      color:var(--c-on-ink); background:var(--c-ink);
    }
    .ga-wear button:disabled { cursor:default; }
    .ga-wear-bar { display:flex; flex-wrap:wrap; gap:var(--ga-s2); align-items:center; }
    .ga-wear-bar > button { flex:1; }
    .ga-wear-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:var(--ga-s2); }
    .ga-wear-grid button { display:grid; justify-items:center; align-content:start; font-size:12px; }
    .ga-wear small { font-size:12px; }
    .ga-wear-stock { display:grid; gap:var(--ga-s2); }
    .ga-wear-product {
      display:grid; grid-template-columns:minmax(0,1fr) auto; gap:var(--ga-s2);
      padding:var(--ga-s2); border:1px solid var(--c-border-strong); align-items:center;
    }
    .ga-wear-product button:first-child {
      display:flex; gap:var(--ga-s2); align-items:center; text-align:start; font-size:12px;
    }
    .ga-wear-lock {
      display:inline-block; position:relative; width:10px; height:7px;
      margin-inline-end:var(--ga-s1); background:currentColor;
    }
    .ga-wear-lock::before {
      content:""; position:absolute; left:2px; top:-4px; width:6px; height:5px;
      box-sizing:border-box; border:1px solid currentColor;
    }
    .ga-wear-toast {
      position:fixed; left:50%; bottom:76px; transform:translateX(-50%); z-index:9;
      width:max-content; max-width:calc(100% - 32px); padding:var(--ga-s2) var(--ga-s3);
      background:var(--c-ink); color:var(--c-on-ink); text-align:center;
    }
    .ga-wear-toast:empty { visibility:hidden; }
  `;
  document.head.append(styles);

  const shaperAvatar = { skin: 'skin-2', hair: 'hair-spiky', outfit: 'outfit-hoodie' };

  // 依主要角色或編號選出固定造型，讓同一位組員在各畫面都長得一樣。
  function memberAvatar(id) {
    if (id === 'me') return window.Game.get().avatar;
    if (window.STUDENTS.find(student => student.id === id)?.roles[0] === 'SH') {
      return {...window.DEFAULT_AVATAR, ...shaperAvatar};
    }
    let number = 0;
    for (const char of String(id)) number = (number * 31 + char.charCodeAt(0)) >>> 0;
    return Object.fromEntries(slots.map(slot => {
      const options = items.filter(item => item.slot === slot.id);
      const choice = options[number % options.length];
      number = Math.floor(number / options.length);
      return [slot.id,choice.id];
    }));
  }

  const previewBodies = new Map();
  let previewHair;
  let previewFace;
  let previewOutfit;
  let shaperSide;
  let shaperWalk;

  // 將左側素材疊成一張透明畫布，供大預覽與街道共用。
  function getShaperSide() {
    if (!shaperSide) {
      shaperSide = document.createElement('canvas');
      shaperSide.width = shaperSide.height = 128;
      const ctx = shaperSide.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      const [body, pants, shoes, hoodie, cargo, rightFace, hair] = shaperSidePixels;
      ctx.drawImage(decodeLayer(body, {skin: rgb(shaperAvatar.skin), skinReference: 591}), 0, 0);
      for (const clothing of [pants, shoes, hoodie, cargo]) ctx.drawImage(decodeLayer(clothing), 0, 0);
      ctx.save();
      ctx.translate(128, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(decodeLayer(rightFace), 0, 0);
      ctx.restore();
      ctx.drawImage(decodeLayer(hair, {warmHair: true}), 0, 0);
    }
    return shaperSide;
  }

  // 保留自訂帽子和配件，完整套裝才使用專屬側面。
  function hasShaperLook(avatar) {
    return Object.entries(shaperAvatar).every(([slot, id]) => avatar[slot] === id)
      && avatar.hat === window.DEFAULT_AVATAR.hat && avatar.acc === window.DEFAULT_AVATAR.acc;
  }

  // 將原尺寸像素還原到透明畫布，並可依換裝部位調整顏色。
  function decodeLayer(encoded, {skin, outfit, skinReference = 665, warmHair = false} = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const image = ctx.createImageData(128, 128);
    const bytes = atob(encoded);
    let i = 0;
    while (i < bytes.length) {
      const row = bytes.charCodeAt(i++);
      const start = bytes.charCodeAt(i++);
      const length = bytes.charCodeAt(i++);
      for (let column = start; column < start + length; column++) {
        const r = bytes.charCodeAt(i++), g = bytes.charCodeAt(i++);
        const b = bytes.charCodeAt(i++), a = bytes.charCodeAt(i++);
        const isSkin = r > 130 && r - g > 20 && g - b > 7;
        const isOutfit = row >= 69 && row <= 94 && column >= 51 && column <= 76 && r > 95 && !isSkin;
        const tint = isSkin ? skin : isOutfit ? outfit : null;
        const offset = (row * 128 + column) * 4;
        if (tint) {
          const shade = (r + g + b) / (isSkin ? skinReference : 705);
          image.data.set([tint[0] * shade, tint[1] * shade, tint[2] * shade, a], offset);
        } else if (warmHair) {
          image.data.set([r * 1.12, g + r * 0.08, b + r * 0.12, a], offset);
        } else {
          image.data.set([r, g, b, a], offset);
        }
      }
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
  }

  // 將商品色轉成三個色彩通道。
  function rgb(id) {
    const hex = itemById.get(id)?.color;
    return hex?.match(/[\da-f]{2}/gi).map(channel => parseInt(channel, 16));
  }

  // 以素材的原始畫布尺寸疊合正面預覽。
  function drawPreview(ctx, avatar, x, y, frame, zoom) {
    const key = avatar.skin + ':' + avatar.outfit;
    if (!previewBodies.has(key)) {
      previewBodies.set(key, decodeLayer(bodyPixels, {
        skin: avatar.skin === 'skin-1' ? null : rgb(avatar.skin),
        outfit: avatar.outfit === 'outfit-tee' || avatar.outfit === 'outfit-hoodie' ? null : rgb(avatar.outfit)
      }));
    }
    const body = previewBodies.get(key);
    ctx.imageSmoothingEnabled = false;
    ctx.save();
    ctx.translate(x - 64 * zoom, y - 112 * zoom);
    ctx.scale(zoom, zoom);
    ctx.drawImage(body, 0, 0, 128, 101, 0, 0, 128, 101);
    // 讓鞋子和對應的腳使用相同步伐。
    function step(layer) {
      ctx.drawImage(layer, 0, 101, 64, 27, 0, frame ? 99 : 101, 64, 27);
      ctx.drawImage(layer, 64, 101, 64, 27, 64, frame ? 101 : 99, 64, 27);
    }
    step(body);
    if (avatar.outfit === 'outfit-hoodie') {
      previewOutfit ??= [pantsPixels, hoodiePixels, cargoPixels, shoesPixels].map(encoded => decodeLayer(encoded));
      const [pants, hoodie, cargo, shoes] = previewOutfit;
      ctx.drawImage(pants, 0, 0);
      ctx.drawImage(hoodie, 0, 0);
      ctx.drawImage(cargo, 0, 0);
      step(shoes);
    }

    // 在原尺寸預覽的部件位置畫一個色塊。
    function detail(px, py, w, h, color = ink) {
      ctx.fillStyle = color;
      ctx.fillRect(px, py, w, h);
    }
    previewFace ??= decodeLayer(facePixels);
    ctx.drawImage(previewFace, 0, 0);
    if (avatar.hair === 'hair-spiky') {
      previewHair ??= decodeLayer(hairPixels);
      ctx.drawImage(previewHair, 0, 0);
    } else {
      const hair = itemById.get(avatar.hair)?.color || ink;
      detail(51, 29, 24, 4, hair); detail(46, 33, 34, 7, hair);
      detail(45, 39, 6, 12, hair); detail(51, 39, 8, 4, hair);
      if (avatar.hair === 'hair-long') {
        detail(45, 44, 6, 23, hair); detail(77, 40, 6, 26, hair);
      }
      if (avatar.hair === 'hair-bun') detail(71, 23, 10, 8, hair);
    }
    const hat = itemById.get(avatar.hat)?.color;
    if (avatar.hat === 'hat-cap') {
      detail(46, 22, 35, 11); detail(48, 24, 31, 7, hat); detail(68, 31, 19, 4, hat);
    }
    if (avatar.hat === 'hat-crown') {
      detail(47, 25, 33, 8, hat);
      for (const px of [48, 61, 75]) detail(px, 19, 5, 9, gold);
    }
    if (avatar.hat === 'hat-grad') {
      detail(44, 24, 40, 5, hat); detail(54, 29, 21, 4, hat); detail(82, 28, 2, 12, gold);
    }
    const acc = itemById.get(avatar.acc)?.color;
    if (avatar.acc === 'acc-glasses') {
      ctx.strokeStyle = acc;
      ctx.strokeRect(52.5, 47.5, 9, 8); ctx.strokeRect(66.5, 47.5, 9, 8);
      detail(62, 49, 4, 1, acc);
    }
    if (avatar.acc === 'acc-laptop') { detail(63, 77, 20, 13); detail(65, 79, 16, 9, acc); }
    if (avatar.acc === 'acc-coffee') { detail(74, 77, 9, 13); detail(75, 79, 7, 10, acc); detail(74, 76, 9, 3, light); }
    ctx.restore();
  }

  // 畫出地圖小人或原尺寸正面預覽，座標是腳底中心。
  function drawAvatar(ctx, avatar, x, y, scale=1, frame=0, facing='down', nativePreview=false, walking=false) {
    if ((facing === 'left' || facing === 'right') && hasShaperLook(avatar)) {
      if ((!nativePreview || walking) && !shaperWalk) shaperWalk = shaperWalkPixels.map(encoded => decodeLayer(encoded));
      const sprite = nativePreview
        ? (walking ? shaperWalk[frame % 4] : getShaperSide())
        : shaperWalk[frame ? 2 : 0];
      ctx.imageSmoothingEnabled = false;
      ctx.save();
      ctx.translate(x, y);
      if (facing === 'right') ctx.scale(-1, 1);
      if (nativePreview) {
        ctx.drawImage(sprite, -64 * scale, -112 * scale, 128 * scale, 128 * scale);
      } else {
        ctx.drawImage(sprite, 16, 16, 96, 96, -8 * scale, -16 * scale, 16 * scale, 16 * scale);
      }
      ctx.restore();
      return;
    }
    if (nativePreview) {
      drawPreview(ctx, avatar, x, y, frame, scale);
      return;
    }
    ctx.imageSmoothingEnabled = false;
    const left = Math.round(x - 8 * scale), top = Math.round(y - 16 * scale);
    const side = facing === 'left' || facing === 'right', back = facing === 'up';
    ctx.save();
    // 讀取對應部位的商品色。
    const color = slot => itemById.get(avatar[slot])?.color || ink;
    const fair = avatar.skin === 'skin-1';
    const red = avatar.hair === 'hair-spiky';
    const skin = fair ? fairSkin : color('skin');
    const hair = red ? redHair.R : color('hair');
    const hoodie = avatar.outfit === 'outfit-hoodie';
    const cloth = hoodie ? redHair.R : color('outfit');
    // 以腳底為基準畫矩形，朝左時逐格鏡射。
    function pixel(px,py,w,h,fill=ink) {
      const dx = facing === 'left' ? 16-px-w : px;
      ctx.fillStyle = fill;
      ctx.fillRect(left+dx*scale,top+py*scale,w*scale,h*scale);
    }

    // 把正面素材逐格疊上，透明格保留下方部件。
    function layer(rows, px, py, palette) {
      for (const [row, line] of rows.entries()) {
        for (let column = 0; column < line.length; column++) {
          const fill = palette[line[column]];
          if (fill) pixel(px + column, py + row, 1, 1, fill);
        }
      }
    }

    if (fair && !side && !back) {
      layer(fairHead, 3, 1, { '#': ink, S: skin });
      pixel(2,5,1,2,skin); pixel(13,5,1,2,skin);
      pixel(7,7,2,2,skin);
    } else {
      pixel(3,1,10,7); pixel(4,0,8,8);
      pixel(4,2,8,5,skin); pixel(5,7,6,1,skin);
    }
    if (red && !side && !back) layer(redFringe, 3, 0, redHair);
    else { pixel(4,1,8,2,hair); pixel(3,3,2,3,hair); }
    if (back) pixel(4,2,8,6,hair);
    else if (side) {
      pixel(4,3,3,4,hair); pixel(11,4,1,1);
    } else {
      pixel(6,4,1,1); pixel(10,4,1,1); pixel(8,6,1,1);
    }
    if (avatar.hair === 'hair-long') { pixel(3,5,2,5,hair); pixel(11,5,2,5,hair); }
    if (avatar.hair === 'hair-bun') { pixel(2,0,3,2,hair); pixel(1,1,2,2,hair); }
    if (red && (side || back)) {
      pixel(5,0,1,3,redHair.D); pixel(8,0,1,3,redHair.H); pixel(11,0,1,2,hair);
    }

    pixel(3,9,10,4); pixel(4,8,8,6); pixel(5,9,6,4,cloth);
    pixel(4,10,1,2,skin); pixel(11,10,1,2,skin);
    if (fair && !side && !back) {
      pixel(7,8,2,1,skin);
      pixel(3,11,1,1,skin); pixel(12,11,1,1,skin);
    }
    if (hoodie) {
      pixel(7,10,2,3,ink);
      pixel(5,13,6,1);
    }
    if (avatar.outfit === 'outfit-tee') pixel(6,10,2,1,light);
    if (avatar.outfit === 'outfit-suit' && !back) { pixel(7,9,2,3,light); pixel(8,10,1,2,ink); }
    if (avatar.outfit === 'outfit-lab' && !back) pixel(8,10,1,3,ink);
    pixel(side ? 5 : 7,10,1,2,cloth);
    pixel(5+(side && frame ? 1 : 0),14,2,frame ? 1 : 2);
    pixel(9-(side && frame ? 1 : 0),14,2,frame ? 2 : 1);
    if (hoodie) {
      pixel(5+(side && frame ? 1 : 0),frame ? 14 : 15,2,1,redHair.R);
      pixel(9-(side && frame ? 1 : 0),frame ? 15 : 14,2,1,redHair.R);
    }

    if (avatar.hat === 'hat-cap') {
      pixel(4,0,8,3); pixel(5,1,6,1,color('hat'));
      if (!back) { pixel(8,2,6,2); pixel(9,2,4,1,color('hat')); }
    }
    if (avatar.hat === 'hat-crown') {
      pixel(3,1,10,3); pixel(4,2,8,1,color('hat'));
      for (const px of [4,7,11]) pixel(px,0,1,2,gold);
    }
    if (avatar.hat === 'hat-grad') { pixel(2,0,12,2,color('hat')); pixel(6,2,5,1); if (!back) pixel(12,2,1,2,gold); }
    if (avatar.acc === 'acc-glasses' && !back) {
      const frames = color('acc');
      if (side) { pixel(7,3,6,1,frames); pixel(12,4,1,2,frames); }
      else {
        pixel(5,3,7,1,frames); pixel(5,4,1,2,frames); pixel(7,4,1,2,frames);
        pixel(9,4,1,2,frames); pixel(11,4,1,2,frames);
      }
    }
    if (avatar.acc === 'acc-laptop') { pixel(10,9,5,4); pixel(11,10,3,2,color('acc')); }
    if (avatar.acc === 'acc-coffee') { pixel(11,9,4,4); pixel(12,10,2,2,color('acc')); pixel(11,9,4,1,light); }
    ctx.restore();
  }

  // 顯示部件、價格與即時試穿。
  function mountAvatarEditor(el, onFinish) {
    const game = window.Game;
    const draft = {...game.get().avatar};
    let active = slots[0].id, preview = draft, animation, facing = 'down', walking = false;
    el.innerHTML = `
      <section class="ga-wear">
        <h2>換裝屋</h2>
        <canvas class="ga-wear-preview" width="320" height="180" role="img" aria-label="小人大預覽"></canvas>
        <div class="ga-wear-bar" role="group" aria-label="部件分類"></div>
        <div class="avatar-choices ga-wear-grid"></div>
        <div class="ga-wear-bar">
          <button type="button" data-shaper>預覽形塑者</button>
          <button type="button" data-shaper-side="left" aria-pressed="false">查看左側</button>
          <button type="button" data-shaper-side="right" aria-pressed="false">查看右側</button>
          <button type="button" data-shaper-walk aria-pressed="false">走路預覽</button>
        </div>
        <div class="ga-wear-bar">
          <button type="button" data-shuffle>隨機</button>
          <button class="ga-wear-primary" type="button" data-finish>完成</button>
        </div>
        <p class="ga-wear-toast" role="status"></p>
      </section>`;
    const view = el.firstElementChild;
    const ctx = view.querySelector('canvas').getContext('2d');
    const tabs = view.querySelector('[role="group"]');
    const choices = el.querySelector('.avatar-choices');
    const toast = view.querySelector('[role="status"]');
    let toastTimer;
    tabs.innerHTML = slots.map(slot => `<button type="button" data-slot="${slot.id}">${slot.name}</button>`).join('');

    // 重畫分類和部件縮圖。
    function showChoices() {
      for (const tab of tabs.children) tab.setAttribute('aria-pressed', tab.dataset.slot === active);
      choices.innerHTML = items.filter(item => item.slot === active).map(item => {
        const owns = game.get().owned.includes(item.id);
        return `<button type="button" data-item="${item.id}" aria-pressed="${preview[active] === item.id}">
          <canvas width="40" height="40" aria-hidden="true"></canvas><span>${item.name}</span>
          ${owns ? '' : `<small><i class="ga-wear-lock" role="img" aria-label="未擁有"></i>${item.price} 金幣</small>`}
        </button>`;
      }).join('');
      for (const button of choices.children) {
        const avatar = {...draft, [active]: button.dataset.item};
        drawAvatar(button.querySelector('canvas').getContext('2d'), avatar, 20, 36, 0.375, 0, 'down', true);
      }
    }

    // 顯示短暫的換裝提示。
    function notify(message) {
      clearTimeout(toastTimer);
      toast.textContent = message;
      toastTimer = setTimeout(() => { toast.textContent = ''; }, 2000);
    }

    // 依時間交替步伐。
    function animate(time) {
      if (!view.isConnected) return;
      ctx.fillStyle = '#4B3F72';
      ctx.fillRect(0, 0, 320, 180);
      ctx.fillStyle = '#E3CC97';
      ctx.fillRect(100, 160, 120, 8);
      const frame = walking ? Math.floor(time / 200) % 4 : Math.floor(time / 150) % 2;
      drawAvatar(ctx, preview, 160, 162, 1.5625, frame, facing, true, walking);
      animation = requestAnimationFrame(animate);
    }

    // 操作部件分類、部件或完成按鈕。
    function choose(event) {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-shaper-walk')) {
        walking = !walking;
        if (facing === 'down') facing = 'left';
      } else {
        facing = button.dataset.shaperSide || 'down';
        walking = false;
      }
      view.querySelector('[data-shaper-walk]').setAttribute('aria-pressed', walking);
      for (const sideButton of view.querySelectorAll('[data-shaper-side]')) {
        sideButton.setAttribute('aria-pressed', facing === sideButton.dataset.shaperSide);
      }
      if (facing !== 'down') {
        preview = {...window.DEFAULT_AVATAR, ...shaperAvatar};
        showChoices();
        return;
      }
      if (button.dataset.slot) {
        active = button.dataset.slot;
        preview = draft;
        showChoices();
      } else if (button.dataset.item) {
        const id = button.dataset.item;
        if (game.get().owned.includes(id)) {
          draft[active] = id;
          preview = draft;
        } else {
          preview = {...draft, [active]: id};
          notify('尚未擁有，僅供試穿');
        }
        for (const option of choices.children) option.setAttribute('aria-pressed', option === button);
      } else if (button.hasAttribute('data-shaper')) {
        preview = {...window.DEFAULT_AVATAR, ...shaperAvatar};
        if (game.get().owned.includes(shaperAvatar.hair)) {
          Object.assign(draft, preview);
          preview = draft;
          notify('已選用形塑者造型，按完成儲存');
        } else {
          notify('形塑者試穿中，購買紅髮後可儲存這套造型');
        }
        showChoices();
      } else if (button.hasAttribute('data-shuffle')) {
        const random = crypto.getRandomValues(new Uint32Array(slots.length));
        for (const [index, slot] of slots.entries()) {
          const available = items.filter(item => item.slot === slot.id && game.get().owned.includes(item.id));
          draft[slot.id] = available[random[index] % available.length].id;
        }
        preview = draft;
        showChoices();
      } else if (button.hasAttribute('data-finish')) {
        game.get().avatarDone = true;
        game.setAvatar(draft);
        game.reward('finishAvatar',null,true);
        preview = draft;
        showChoices();
        onFinish?.();
      }
    }

    showChoices();
    animation = requestAnimationFrame(animate);
    view.addEventListener('click', choose);
    // 離開換裝屋時停止動畫和提示。
    return function unmount() {
      cancelAnimationFrame(animation);
      clearTimeout(toastTimer);
      view.removeEventListener('click', choose);
    };
  }

  window.drawAvatar = drawAvatar;
  window.memberAvatar = memberAvatar;
  window.mountAvatarEditor = mountAvatarEditor;
})();
