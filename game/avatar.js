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
    .ga-wear [data-move] { min-width:44px; min-height:44px; touch-action:manipulation; }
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
    .ga-wear .ga-wear-colors { display:flex; flex-wrap:wrap; gap:var(--ga-s1); }
    .ga-wear .ga-wear-colors[hidden] { display:none; }
    .ga-wear-colors button { display:grid; place-items:center; }
    .ga-wear-colors label { display:flex; align-items:center; gap:var(--ga-s1); width:100%; }
    .ga-wear-colors i {
      width:20px; height:20px; border-radius:50%; border:1px solid currentColor;
      background:var(--swatch); box-shadow:inset 0 -4px var(--swatch-dark);
    }
    .ga-wear-bar { display:flex; flex-wrap:wrap; gap:var(--ga-s2); align-items:center; }
    .ga-wear-bar > button { flex:1; }
    .ga-wear-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:var(--ga-s2); }
    .ga-wear-grid button { display:grid; justify-items:center; align-content:start; font-size:12px; }
    .ga-wear .ga-wear-grid .ga-wear-large-card { padding-inline:var(--ga-s1); }
    .ga-wear-grid canvas.ga-wear-large-thumb { width:100%; height:auto; }
    .ga-wear-grid h3 { grid-column:1/-1; margin:var(--ga-s2) 0 0; font-size:14px; }
    .ga-wear-grid .ga-wear-fixed-part { display:grid; justify-items:center; align-content:start; font-size:12px; }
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

  // 共用角色正面素材來自 body-20261204-002407.piskel。
  const rolePortraits = {
    SH: { name: "形塑者", pixels:
      'FEIGOwAP/zsBDv87ARD/OwEP/zkCDv85Ag//FTkDOAEO/zgBDv86AQ//FUAHNwEO/zoBD//3PEz/+ThH/8UXLf82AQ3/OAAP' +
      '/xY4BDgBD//QGTL/xxYq/zcCD/8WQAcmAAj/sAYa/7AGGv/9QEz/1xsz/ykCDP86AQ7/FzYGNgEM/zABDP+wBhr/sAYa/7IU' +
      'J/81AQ7/Fz4IOwEN/y8AC//9PEf/sAYa/7AGGv/BFSz/PgAO/zkBD/8XTAM6AQ3/NwEN/zkBDv8YNRo6AQ//QQMR/x0ABf+w' +
      'Bhr/yxgu/7oSKv87AA7/NAEM/0EFC/+wBhr/sAYa/7AGGv+wBhr/zBkw/7gMJf81AQ7/OwIP/0ECEP9CAxH/QwQS/0IDD/9C' +
      'Aw//QgEO/zwBEP81AAz/OQEP/xkxAjgDD/84Ag//GTUaOQEO/zYFEP+wBhr/sAYa/84ZMP95BRr/MgEN/7AGGv+wBhr/sAYa' +
      '//w4R//8PEr/sAYa/7QNJf9kAhb/PQEP/z4BDv82AQ3/PwAO/7AGGv+wBhr/NgAM/zoBDv86AQ//jQkZ/zkBD/8aMAM6Aw//' +
      'OQEP/zoBD/8aNBs9AhD/ryMv/7AGGv+wBhr/yBMs/7sQJ/92Bxz/sAYa/7AGGv+wBhr/sAYa/8ESKf+4FCz/sAYa/3cDGv8/' +
      'AA//sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/aHTH/OAEN/zkBD/8bMAM6AQ7/OAIO/zsBD/8bNBo1Ag7/qiYt' +
      '/7AGGv+wBhr/0xgx/7ESJv+wBhr/sAYa/7AGGv/nIjf/wBMq/7UTKv+tDiT/sAYa/9MaM/+wBhr/sAYa/7AGGv+wBhr/sAYa' +
      '/7AGGv+wBhr/0hgs/7wPJf+rDCb/PQIP/xwvHzoBDv84Ag//qwwl/zgBDv83Ag//sAYa/7AGGv+wBhr/4xo0/9gcNP+0DiL/' +
      'sAYa//kwQf/TFy7/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr//DpG//w3SP/mHjb/swwi/6oOJv+7ESv/' +
      'OAEN/0ACEP8cUgE4AQ7/HS4lOgEO/zYCDv/oKj//pgwk/zoADv+wBhr/sAYa/7AGGv/8Okf/xBYt/7wULP+zECT/sAYa/+0i' +
      'Of+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/+ojOP/oHzb/zBYt/7AGGv+wDCL/sAYa/0QCD/82AQz/NgEO/zoB' +
      'Dv83AQ7/OAEO/zoCD/88ARD/OAAN/x4uJTwCEP8/AQ7/xRYs/58MJP9MAhT/sAYa/7AGGv+wBhr/6B42/7sSJ/+8Eyr/sAYa' +
      '/7AGGv+wBhr/sAYa/7AGGv+wBhr/cwMb/3MDG/+wBhr/7DJE/+80RP/EGS7/wREq/7cQKf+8ECf/sAYa/7AGGv+5ES3/uBIr' +
      '/7AGGv+wBhr/sAYa/7AGGv+wBhr/xhcv/zkADv8fLiU6AQ7/PQIP/8MVLP/NFC3/xBUt/7AGGv+wBhr/sAYa/+siOv+6ESj/' +
      'vBMp/7AGGv+wBhr/sAYa/7AGGv/8OUb/cwMb/3MDG/+wBhr/sAYa/8IUKf+9FSr/rgsi/6gLI/+yDSX/rg0j/7AGGv+wBhr/' +
      'uxcv/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv88AQ7/IC4kOwEP/zYCDv/AFC3/xxQs/8cWLf+wBhr/sAYa/7AGGv+w' +
      'Bhr/vRMo/7oTKv+wBhr/sAYa/7AGGv+wBhr/sAYa/3MDG/9zAxv/sAYa/7AGGv+wBhr/cwMb/7AGGv+wBhr/sAYa/7AGGv+w' +
      'Bhr/sAYa/7AGGv+wBhr/sAYa//w5SP+wBhr/sAYa/7ESLf88AA//ISwrOQAO/zcBDv85AQ7/OwEP/3gCGf/FFSz/yBUt/7AG' +
      'Gv+wBhr/sAYa/+shOf+8FCr/vxUt/7AGGv+wBhr/sAYa/7AGGv+wBhr/cwMb/3MDG/9zAxv/sAYa/7AGGv9zAxv/sAYa/7AG' +
      'Gv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AOJ/8/AQ//PQAP/zkAD/86AQ7/OQEP/zkBDv86Ag//OgEP/yIr' +
      'LDsBD/85AQ//YQMU/2AFF/9jBRb/cAMZ/8wWKv/JGC3/sAYa/7AGGv+wBhr/8CQ6/70VKf+wBhr/sAYa/7AGGv+/FSz/sAYa' +
      '/3MDG/9kAxb/qgsk/3MDG//DFyz/cwMb/7AGGv+wBhr/sAYa/7AGGv+ZByH/5Rs1/+ggN//nIDf/xBMq/7MLI/+kDCT/bAMX' +
      '/+kfNv+wBhr/sAYa/7AGGv+wBhr/sAYa/6YLI/83AQ7/IyssOAEO/zoEEf+wBhr/sAYa/8kZMf97BBn/pwoj/6MJIf+jCB7/' +
      'sAYa/+kjOf+/Eyr/vxQq/70VK/+wBhr/wRQr/7AGGv+wBhr/cgMY/18CFf+dCyP/cwMb/3MDG/9zAxv/sAYa/7AGGv+wBhr/' +
      'sAYa/7AGGv9fAhP/bgMX/3cEGv9wAhf/dAMY/8YWLf/bHjX/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/nwwg/zgBDv8kKiw6' +
      'Ag//PAEO/7AGGv+wBhr//TxI/7AGGv+wBhr/cwMb/3MDG/9zAxv/cwMb/3cEGf+8FSn/vhQq/8IXLP+wBhr/wRQr/7AGGv/E' +
      'Fiz/dAMb/1oCE/+hCiL/cwMb/3MDG/8+AA7/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/tA8j/6wQJf+yECT/qxIo/8wXLP+w' +
      'Bhr/sAYa/7AGGv+wBhr/sAYa/80YL/+GBRz/OQAP/yUqKzsBEP+wBhr/sAYa/7AGGv+wBhr/sAYa//w+SP+wBhr/sAYa/7AG' +
      'Gv+AAhj/cwMb/3QEG/+/Eyn/vRMp/7AGGv/CFSr/xBUr/8AWLP93Axr/VgMU/3cEG/9yAxr/dQMZ/3QEGv9CAA7/sAYa/7AG' +
      'Gv+wBhr/sAYa/7AGGv/RFyz/wxUr/8cWLP/JGC3/xhcs/8gWLP/DFiz/xxgr/64NJv+nDSb/OwEP/zoBDv8mKSs4AQ7/YAQY' +
      '/7AGGv+8FCj/mQgg/2MCFf+wBhr/sAYa/7oTKf/XGC7/0Rgu/7AGGv/QGTD/ewQa/3oEG/+2Eyf/vxIo/zcADf+7Fyv/whUq' +
      '/3YDGv89AQ7/SgEQ/0cBEf9DAg//QgEP/0ICEf87AA7/sAYa/7AGGv9zAxv/sAYa/9EZLf+7FSf/xhQr/8QWK//HFiz/wRUq' +
      '/8MWLP9vARj/SAAP/zsADv86AQ7/JycBIhsd/ycpLDoBDv+BBB3/SgEQ/1EBEf9SARH/UwER/1MCEv9bAhX/YAIV/2UCFv9x' +
      'Axn/dQMa/7AGGv+wBhr/NgEO/zoADv+7FSz/NgIN/zkBDv+3Fyz/dgQb/zUCDP86Ag//OQEP/zcBDv87AQ//OQEO/zkBD/81' +
      'AQ7/cwMb/3MDG/83Ag7/OgEN/z4BD/9zBBn/eQMa/3YDGf95BBv/cgQb/8EVKv/HGC3/whYr/zYDDf85AQ3/J1gBIhsd/ygp' +
      'LTkCD/86AA7/NQEO/8MYL//DFy3/yhkx/28CGP9xAhn/cQEY/3QDGP9wAhj/NAEO/z0CD/+wBhr/PQIR/9mleP84AQ//OAEO' +
      '/9ikd/89AhH/NwEP/z0BDv/Xo3b/2KR3/9ikd//YpHf/2KR3/9ikd/86AA7/cwMb/3MDG/87AQ7/2KZ4/9imeP85AQ7/dQMZ' +
      '/3gEGv93BBv/ewUc/3sEG//ZHjT/3h0z/90hNv9PARD/PAIQ/ykpLTgADf84AQ7/PAIP/9IcNP/IGC7/vhMq/3kBGP91Axr/' +
      'sAYa/7AGGv84AA3/NwEP/9qjd/89AhH/2KR3/9mleP/ZpXj/2aV4/9ikd//YpHf/16N2/9ejdv/Xo3b/2KR3/9ikd//YpHf/' +
      '2KR3/9ikd/89AhH/cwMb/3MDG/89AhH/2KZ4/9imeP87AQ7/egQc/3QDGv96BBr/fAMa/3IDGP/qIjn/zBkv/8kXLf+mDST/' +
      'OgEO/yorKzoCD/9tBBj/eQQa/24FGv/AFCr/sAYa/7AGGv89AQ//OwAP/z0CEf89AhH/PQIR/9mleP/ZpXj/2aV4/9imeP/X' +
      'pXf/16V3/9Wjdv/Vo3b/1aN2/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/z4BEf9zAxv/PQIR/z0CEf89AhH/PQIR/zkBDv+/' +
      'FCv/wxQp/8EWLf/FFSv/dwUa/3ABFv81AA//OgEP/z0BD/8rKyo4AQ7/iAQc/7oVK//AFiz/sAYa/7AGGv/AFiv/NgEO/z4B' +
      'D/+wBhr/sAYa/7AGGv89AhH/PQIR/z0CEf/Ypnj/16V3/9eld//Vo3b/1aN2/9Wjdv/YpHf/2KR3/9ikd//YpHf/2KR3/9ik' +
      'd/89AhH/PQIR/z0CEf+wBhr/sAYa/7AGGv83AQ7/xhgu/74UKv+wBhr/sAYa/84XLf+wESX/xQ8u/zoBD/8sKyo7AQ//fQQb' +
      '/8IUKf/BFSr/sAYa/7AGGv81AQ3/SQMQ/z0CEf89AhH/PQIR/z0CEf+wBhr/sAYa/7AGGv89AhH/PQIR/z0CEf89AhH/PQIR' +
      '/z0CEf89AhH/PQIR/z0CEf89AhH/PQIR/z0CEf+wBhr/sAYa/7AGGv89AhH/PQIR/z0CEf89AhH/NwIP/7AGGv+wBhr/sAYa' +
      '/7AGGv+1ESb/rhAo/zgADv8tKyo4AA//sAYa/7AGGv+wBhr/sAYa/7AGGv8+AQ//2qN3/9qjd//Zonb/2aJ2/9ejdv89AhH/' +
      'PQIR/z0CEf+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv89AhH/PQIR/z0CEf/Vo3b/' +
      '1aN2/9Wjdv/XpXf/OAIP/7AGGv+wBhr/sAYa/7AGGv+wBhr/7iBA/zsCEP8uKyo4AQ3/sAYa/7AGGv+wBhr/sAYa/7AGGv8/' +
      'ARD/2qN3/04PFP9OExX/URMX/9ejdv/Xo3b/2KR3/9ikd/89AhH/PQIR/z0CEf89AhH/PQIR/z0CEf89AhH/PQIR/z0CEf89' +
      'AhH/PQIR/z0CEf/YpHf/2KR3/9Wjdv/Vo3b/ThEX/1ARFv9ODxX/ThEV/7AGGv+wBhr/sAYa/7AGGv8+AA//RQAM/zkBD/8v' +
      'Kyo4Ag7/OwEP/7AGGv+wBhr/sAYa/7AGGv83AQ//2qN3/9qjd/9LEBP/nhkf/1APF/9TExj/URMY/9ikd//XpXf/16V3/9el' +
      'd//XpXf/16V3/9eld//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/1MRF/9QEhj/pxYf/50ZIP9VEBb/NwIP/7AG' +
      'Gv+wBhr/sAYa/8QVK/8tAQv/OwEP/zoCEP8wLCg4Ag//zBcw/7AGGv9zAxv/cwMb/0ACEP/YpHf/2KR3/9ikd/9KExb/mxgb' +
      '/6QXHP+lGR3/bxMa/1QTF//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/1ATGP+DGB3/phkd' +
      '/6obHv9QExn/TRMX/9ekef/XpHn/OQEO/7AGGv/FFin/thcr/y8DDf85Ag7/MSwoOyYV/zcBDv+wBhr/sAYa/3MDG/85Ag//' +
      '2KR3/9ikd//YpHf/2KR3/9ikd/9OEhf/TxMZ/2UVGv+jGh7/XBIY/04TFf/YpHf/2KR3/9ikd//YpHf/2KR3/9ikd/9QExn/' +
      'ThAU/48UG/+oGiD/VRQZ/0YSFf/XpHn/16R5/9ekef/XpHn/16R5/zwBEP+wBhr/wBUq/zoADv87Ag7/OyYV/zIsKDsmFf87' +
      'AQ//qxcn/7AGGv9zAxv/OwIP/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/SxIY/z8QFv9KERb/2KR3/9ikd//Y' +
      'pHf/2KR3/9ikd//YpHf/UBUa/z0PFP9DERX/VBUZ/9ikd//XpHn/16R5/9ekef/XpHn/16R5/9ekef87AA7/sAYa/78VKv89' +
      'Ag//PQIQ/zsmFf8zLSY6AhD/PgEQ/7AGGv9zAxv/PAIQ/9ikd/8sFBj/KxQX/y0UF/8rEhb/KxMW/zAWGv/YpHf/2KR3/9ik' +
      'd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd/8sExf/LBMX/ysTF/8sFBf/KRIW/ysT' +
      'Ff82AQ3/sAYa/z8BEf87Ag//PAIP/zQuJDsmFf82AQv/OgEP/3MDG//VoHT/26d7/ysVGP8rEhb/KREW/y0UGP8rExf/KRQX' +
      '/ygSFf/YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/ysUGP8pFBf/LRMX/ygSFf8wFhr/KxQY' +
      '/ygTFf/bqX7/OQAN/zYDD/9HAhH/OyYV/zUsKDsmFf87JhX/OyYV/zgADv84AQ7/OwIQ/9ikd//YpHf/MRcb/7e3uv+1tbj/' +
      'JhIV/y0UGf8rFBf/MhYa/ywUGP/YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/zAUGf8tFRn/LRQY/y8VGf8oEhX/' +
      'vsLE/7a3uv8vFRr/MxYb/9ilev83AQ7/OgAO/zsCDf87JhX/OyYV/zsmFf82Kyo7JhX/OyYV/0QpJ/9EKCD/OhgK/zcBDv8/' +
      'AhL/26d7/9une//YpHf/t7m7/7G0t/8zFxz/LxQX//j4+P8FAAD/MRUZ/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//Y' +
      'pHf/JxAU/zIVGv/39/f/39rb/zAUGP/BwsL/s7O2/ykTFv/YpXr/2ad7/zkBDv86AQ//QB0L/0AiFv8/KSD/OyYV/zsmFf83' +
      'Kiw7JhX/OyYV/3BWUf/Npon/zqOD/7OCX/+PWDL/2J90/9ehdf/VoHb/2KN5//n6+v/9/f3/aCkl/zIVF/8uEhb/NhUZ/9ik' +
      'd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd/8xFBn/MhMY/y4SF/9tLir/9vP1//z9/f/XpHn/1KJ3/9qm' +
      'e//bpHr/ilIv/6JxSv/NoH3/y6eH/2hQSP87JhX/OyYV/zgqLDsmFf87JhX/t31T/9Ohf/+MVTP/k1Iu/5RPKv/bmnT/26N6' +
      '/9ije//Yo3v/2KN7//n5+f9hKCX/iD83/4U/Of9yNC//16V3/9eld//XpXf/16V3/9eld//YpHf/2KR3/9ikd//YpHf/2KR3' +
      '/3IxLP+DPzj/ikE4/2ovKP/69vf/2qN3/9ikd//apnn/26d8/9uedv+RTCj/kE0p/5NUL//VoYD/t31T/zsmFf87JhX/OSos' +
      'OyYV/zsmFf/Oo4P/26N8/7J0Tf+nYT3/k0Yl/5JIJv/ZnXb/26Z//9ije//Yo33/2KN9/9ijff9zNC7/czQt/3c2Mf/XpXf/' +
      '16V3/9eld//XpXf/16V3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/3Q3Lv9zNi//2qN5/9uief/ao3n/2qN3/9mldv/bo3X/' +
      'k0wn/5dKJv+lWzb/uHNO/9ukf//To4X/OyYV/zsmFf86Kiw7JhX/OyYV/9amhv/Zn3f/26B4/6VkPP+xZUD/l00o/9uke//W' +
      'n3b/2qJ9/9qiff/aon3/2qJ7/9ijef/XpXf/16V3/9eld//XpXf/16V3/9eld//XpXf/2KR3/9ikd//YpHf/2KR3/9ikd//Y' +
      'pHf/2KR3/9ikd//ao3n/2qN5/9qie//Yo3n/2KR3/9uoe/+PTCT/tG1E/65sQv/bnXX/26F5/9Ohgf87JhX/OyYV/zsrKjsm' +
      'Ff+3fVP/16F+/9afdv/Rlmv/x4Jb/49JJ//UmnT/06B6/9ijff/dNjb/3TY2/902Nv/Yo3n/16V3/9eld//XpXf/16V3/9el' +
      'd//XpXf/16V3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/3TY2/902Nv/dNjb/1aR9/9Gje//XpHv/jFEr/8KB' +
      'Wf/NkWX/1Zxz/9mkfv+3fVP/OyYV/zwrKjsmFf87JhX/zqeK/9Olff/apnn/2593/9idev87JhX/zqGC/9Wkff/dNjb/3TY2' +
      '/902Nv/Yo3n/16V3/9eld//XpXf/16V3/9eld//XpXf/16V3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//Xonj/3TY2' +
      '/902Nv/dNjb/0qV//9awkf87JhX/zJt2/9qme//VoHT/0aN7/8yliP87JhX/OyYV/z0rKjsmFf87JhX/OyYV/9Csiv/QqIL/' +
      'zaB9/8+khP87JhX/t31T/9KohP/SpHr/2KV8/9ije//XpHn/16V3/9eld//XpXf/16V3/9eld//XpXf/16V3/9ikd//YpHf/' +
      '2KR3/9ikd//YpHf/2KR3/9ikd//Yo3n/26eA/9mkfv/TpX3/yKJ//5BWPf87JhX/zaiI/8mkgP/MpoD/yqaE/zsmFf87JhX/' +
      'OyYV/z4tJjsmFf87JhX/OyYV/zsmFf87JhX/OyYV/zsmFf+QVj3/t31T/9amev/Ypnj/2KZ4/9eld//XpXf/16V3/9eld//X' +
      'pXf/16V3/9eld//YpHX/2KR1/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9urgf/WoHv/t31T/5BWPf87JhX/OyYV/zsmFf87' +
      'JhX/OyYV/zsmFf87JhX/Py4DOyYV/zsmFf87JhX/PzIcOyYV/zsmFf87JhX/kFY9/7d9U//PoHj/1aV5/9Wld//VpXf/16V3' +
      '/9eld//XpXf/16V3/6MFBf+jBQX/owUF/6MFBf/YpHf/2KR3/9ikd//XpXf/1aV7/9mlgf+QVj3/kFY9/zsmFf87JhX/OyYV' +
      '/z9PAzsmFf87JhX/OyYV/0A0GDsmFf87JhX/kFY9/7d9U//Qpn//0qV4/9Omd//Wp3j/1KR4/9ene//Xp3v/06N3/9Kldv/T' +
      'o3P/26t8/9umd//apnn/1aN2/9arfv/Pp4H/t31T/5BWPf87JhX/OyYV/0E1FjsmFf87JhX/kFY9/5BWPf+QVj3/kFY9/8+l' +
      'fv/XqIP/16N9/9qgev/Ynnb/2aF4/9unfv/bp37/2aR8/9Ciev/Qpn//kFY9/5BWPf+QVj3/OyYV/zsmFf9CNxIuAwz/LwMM' +
      '/y4CDP8tAwz/LAIM/zsmFf+PVTn/kFY9/5BWPf+QVj3/kFY9/49XOP87JhX/LQMM/y4CC/8vAQv/LwML/y4CDP9DNhQqAQz/' +
      'jRMi/8MpOf/AKTn/siIx/1MHEv87JhX/kFY9/5BWPf+QVj3/kFY9/5BWPf+QVj3/OyYV/2gIFf+tHS3/vSc4/8AoNv+lHCr/' +
      'LwEL/0Q1FjIDDv9VBhH/xio7/8MpOv8sAgv/MgMN/1oFE/87JhX/kFY9/6ZlQf+vZT3/rF87/7BqSP+QVj3/OyYV/1wHE/8w' +
      'Ag3/JgEI/8IpN//AJzn/XwcR/y8DDP9FNRYoAQr/uCIz/8QnOP/FJjb/wCc3/7woOP8jAQj/OQMO/5BWPf+/h2D/yIhd/8aG' +
      'W//DiWP/kFY9/zMUEf8rAwz/vic4/8AkNf/DJzj/xCc4/7MeLv82BA3/RjQZNQMO/7UcLv+2HS3/tBwt/6waKv+6Jjf/xSc1' +
      '/8UoN/+vJjb/PwcS/1cGEv/Yo3n/2KZ4/9Onfv9kBxT/UQkU/8UnN//FJzf/tyEx/64YKf+kFyb/sR8v/6wcLf8xAgv/MQEL' +
      '/0c0GSUDCv9tCxr/UgYT/zECDP8tAgv/SwUR/5UUJf+eFCX/qhoo/8QoOP+LGSX/PgEM/2AHE/8pAwv/vCY4/7omN/+mGiv/' +
      'jhAh/1YFEf8sAgz/KwIL/1MGE/91DRr/NAQM/zUDDP9INBktAgz/NgUO/ysDC/9WBxT/dwwb/zkDDv80AQz/JwMK/2MMGf+K' +
      'ESL/vic3/5YhLv8pAwv/vSQ1/8AmOf+SESL/eAka/zkCDv84Ag7/dwsa/2AKF/8pAgv/KgIL/zQCC/81BAz/STQYNgUO/zIC' +
      'Df92DRz/sx4w/6ATI/+CDBz/cAgX/2EIGf8qFhb/3+Dh/2EJFP+UEiH/YgcT/30OHf88BhD/ycbJ/z8EDv9nDBj/ewwc/5YR' +
      'I/+3Hi//gRAe/yQACf82BQ7/SjMaNgUO/zYFDv8rAgz/sB4u/7QcLv+2HC7/rhUn/6ASIv+UEiP/Yh0f//////9eBxP/PgEN' +
      '/zYBC/8xAgz/ehUk//f19f94Chn/hwwe/6QVJ/+0HC7/th0v/7ofL/83BA7/NgUO/zYFDv9LMhw2BQ7/NgUO/ywDDP+iFCb/' +
      'vB8v/7gfMP+2HjD/th0w/7UgMP+uHS7/Yhsd//////+HEh3/ohUk/5cTI/+aFSb/ahAe//bz8/90DRr/vB4v/7UeLv+xHi7/' +
      'th4v/7YfMP+YFiT/MAQO/zYFDv82BQ7/TDEeNgUO/zYFDv8sBQv/rhsr/7kfMP+9HzD/oRQk/1cHFf+zGy3/ux8w/7EfL/9N' +
      'Fhb//f///48SIf+4HS7/tBwt/7UhMf9qDhz/9PHx/2YNGP+4IDD/sBgp/1oHFf+hFSX/tR8w/7IgMf+tJDT/lhYl/zYFDv82' +
      'BQ7/TTAgNgUO/zYFDv+AEyT/mxoq/7geL/+2IDH/tR8v/4APHP8vAw3/rxcp/7ofMP+0IDH/aAwU/2AmL/+RFCD/tx8v/7Ye' +
      'L/+4IDD/bhAe/3stOf+GFSL/tCAu/6AYKP8uAgz/ig8f/7UfMP+1HjD/tR8w/7whMv+WEyX/NgUO/zYFDv9OLyI2BQ7/NgUO' +
      '/1YJFv+rHC3/tx0u/7gfL/+9HzD/rhco/4YPHf8tAw3/pBgr/7UeL/+0IDD/rBgq/5EOHP+xGy7/tB4v/7UdLv+5Hy//uBor' +
      '/5MPIP+xGy7/sR8u/6EWJ/8uAwz/eQwc/5oTI/+4Hi//tx4v/7cfMP+0HC7/YQkW/zYFDv82BQ7/Ty8jNgUO/yoDC/+wITP/' +
      'th0t/7gdLf+7Hy//tB8w/50VJf95Dx7/LgMN/6YXKP+0HC7/tR4v/7cfL/+2Hi//tRwt/7UdLv+3HS7/uB0u/7geLv+2HC7/' +
      'tB0w/7MfL/+oGCn/NQMO/24NHP+XEyX/uB4v/7oeL/+3Hi//sx0v/7AgMf8rAwz/NgUO/zYFDv9QLiU2BQ7/NgUO/5cVJf+3' +
      'Hi7/uR0t/7YeL/+2IDL/nRUl/40SIv9qChn/MQMN/6gYKf+pGSr/qxoq/7McLP+1HS3/tR0t/7YdLv+1HS3/tR4v/7YeLv+2' +
      'Hi7/tR4v/60YKf+iFib/MQIM/2QJGv+MECH/nxYm/7UeMP+2HzD/uR8v/7oeMP+jFCb/XQoU/zYFDv82BQ7/US0mNgUO/zYF' +
      'Dv8/Agj/tx0t/7ceLv+zHS3/sR0t/5wUI/+XEyT/ihEg/1kKF/8tAw3/rRgr/6kYKP+kFyj/aggU/2oKF/9sCRb/cQgW/3IJ' +
      'F/9vCRf/dAgX/3QKGP9tDRn/oxYm/58VJf8qAwv/QgUQ/4YQIf+cFCX/phcn/7UcLf+3Hi//th0v/7QdLv9iDBj/MwIK/zYF' +
      'Dv9SLSY2BQ7/qRYp/6cZKv+1Hi7/tR0t/7QdLP+yHC3/sR0t/6EUJP95Dh3/KwMN/y4EDf+1Giz/rBgr/1cIFf+3Hi//ux8w' +
      '/7ogMv+6IDL/uSAx/7shMv+8ITP/tyEz/3QOGf9cBxT/pxYn/zQBDP8xBA3/aQkY/5QUJf+0HC//tBws/7YdLv+4Hy7/tBwu' +
      '/6sZK/+dEyX/KwIL/1MtJigEDP+REST/lxEj/5oSI/+TEyP/lBMk/6kZKv+lFin/pBss/ygDDP+GEiP/qBkr/60aLP+GESD/' +
      'WAgU/7EdLP+7Hy//uiAx/7kfMP+5ITH/uyEx/7shMf+2IDH/ixIi/1kIFf+oGSr/rBkr/5IQI/8kAgn/ig4i/6sXKf+nFyj/' +
      'lxAh/5QQIf+QESH/kBAi/5kSJP8rAgz/VC0mOyYV/yMCC/8tBAj/qhUl/6IVJ/9xDBv/VAgW/1gIFP9wCxn/KwQM/48SJP+q' +
      'Fyj/XAYS/2sKFv+REiL/lhEi/5wRIv+dEyL/nhYm/5gTI/+gEyT/nhMj/5gTJf+OESL/kRMl/18JF/+tGCn/nxQl/y4CDP9i' +
      'Chj/YAkX/1kIFP9iCBX/mhQl/5YSJP9WChT/JgIL/zsmFf9VLCg7JhX/OyYV/yYDC/8fAgj/mhUm/64aLf+rGSv/ew4d/ysD' +
      'DP8tAwz/LgMN/5wVJv+cFSX/fA0d/1wHFP9jCxb/ig4f/4wPHv+aEiT/mxMk/5sSI/+aESL/jQ4e/4wQIf+KEyL/XQcW/4UQ' +
      'H/+WEiP/mBQk/zICDP8vAg3/NQMO/2YJFP+mFyj/qRgp/5USJf9RBhH/KQEL/zsmFf87JhX/ViwoOyYV/zsmFf/TpoT/16J4' +
      '/yMCCv9iDBv/kBYl/3cSH/8mBAz/OyYV/xEKDf8SCg7/EAkM/xEKDf8NBgr/DwgL/w8IC/8PBwv/DgcL/w8IDP8PCQv/DgcK' +
      '/xAIDP8QCQz/DwkM/w4IC/8PBwr/EAkL/w4IC/8OBwr/OyYV/zEDDf8wAgn/mBUj/2ALGv8pAwv/KwMK/9Wphf87JhX/OyYV' +
      '/1csKDsmFf87JhX/z6SC/9mmff/Vo3r/JwIH/ykBCP8lAgn/JgMK/zsmFf8QCAz/JR0g/zMqLf8VDhH/Ew0R/zEpLP8xKCv/' +
      'Miot/zMrLf8XDBH/Mywu/xsVGP80Ky7/Miot/zMrLf8SCQ3/NSwv/x8ZHP8hGRz/DwgL/zsmFf8pBAv/KQEI/ywECv8sAwv/' +
      '0aF6/9Oie//Qp4b/OyYV/zsmFf9YLSY7JhX/t31T/82ifv/QoX7/2KKB/9uegP+jbWj/bEpK/w8IC/8SCg7/JB0f/xIKDf8S' +
      'Cg7/EQkN/xAIDP8OCAv/DgcK/xIJDf8SCg7/EwoO/xMLD/8QCAz/DAYJ/w8HC/8RCQz/EQkN/xYMEf8lHiH/EwoP/w4IC/9e' +
      'Qjb/i1g6/9efe//Yp4P/0aeE/9ikd/+3fVP/OyYV/1ktJjsmFf87JhX/t31T/9KrjP/Xp4n/t31T/5BWPf87JhX/EAkM/y4m' +
      'K/8iGx7/JyAi/zEoK/8zKy3/NCsu/zUsMP8uJin/JBwf/xUOEf8wKCz/Ixwf/zQsL/81LTD/Ni0w/zMrLv8yKy3/KCAj/yQc' +
      'H/8pISP/EQgN/zsmFf+QVj3/t31T/9ikd//YpHf/t31T/zsmFf87JhX/Wi4kOyYV/zsmFf+3fVP/t31T/7d9U/+QVj3/OyYV' +
      '/xIKDv8dFBj/Jh8h/zQsLv80Ky7/NS0v/zUsL/81LS//LCQn/yQdH/8VDBD/MCgr/yEaHf8yKi3/NSwv/zUuMP83LjD/NS0v' +
      '/zMrLv8mHiH/HhUZ/w8IDP87JhX/kFY9/7d9U/+3fVP/t31T/zsmFf87JhX/Wy8iOyYV/zsmFf87JhX/OyYV/w4HCv8RCg3/' +
      'HRUY/ywkJv8zKi3/NCsu/zQsLv82LTD/NS4v/zUtL/8sJCf/Ihsd/xMJDv8mHiH/Ixwf/zUtL/80LC7/NSwv/zUsLv81LC//' +
      'NCou/zMrLv8uJCf/HBQX/w0HCv87JhX/OyYV/zsmFf87JhX/OyYV/1wyHA8IDP8PCAv/EQkM/xAJDP8OBwr/EAgM/xQOEP8y' +
      'KSz/NCsu/zYtMP82LTD/LCUn/xkRFP8PCAv/EAkN/yIbHv8yKi7/Mysu/zQsLv81LC//Miot/w8IC/8QCAz/DwgL/xAJDP8P' +
      'CAv/DwgL/xAJDP9dMg0OCAv/TUJF/1RJTP9VS07/VElN/1FGSv8SCQ3/NS0v/zUsL/82LTD/Ni4w/ykiJv8MBQj/XUENFQwQ' +
      '/zIrLf8xKSv/Miks/zQsLv81LC7/EQoO/1NIS/9SR0r/U0hL/1VKTf9USkz/DwgL/14xDg8JDP83LDD/LSYo/zEpKv8wKCr/' +
      'Licp/1FHS/8MBwr/NCsu/zYtMP82LjD/IBkc/xUOEv8PCAv/XkEODggM/yEZHP8nHyL/NCst/zUsLv8yKiv/DAcJ/1JHSf8x' +
      'KSv/Lycq/y4mKf8tJSf/LSUn/w8IC/9fMQ4RCQz/GhIW/ygfI/8nHiL/LyQp/y4kKv8NBwr/EAgM/zQrLv8zKy3/Myst/yMc' +
      'H/8UDhH/DgcK/19BDhAJDf8hGRz/Ixwe/zEpK/8zKi3/NCwv/w8JDP8NBgn/KB8i/ycfIv8tIyj/LiMo/x8WGv8PCAv/YDIN' +
      'EQkN/yMbHv9TSE3/VElM/xMKDv8hGx3/DwcL/zMrLv8zKi3/LiYp/zEqLP8UDhH/DwgL/2BBDRAJDP8jGx3/MSot/yggI/8y' +
      'Kiz/NCsu/xEJDf8jGx//DQcK/1FGSv9RRkr/Jh4i/xAJDP9hMg0SCg7/GxQX/1FFSf9USk7/EAkM/zMsL/8OBgr/Myst/zQq' +
      'Lv8zKy3/Miot/xUOEf8PCAv/YUENDwgM/yMbHv81LC//NCwu/zQrLv8zKi3/EgoN/zkvM/8PCAv/UUZJ/1FGSv8iGh3/EAkM' +
      '/2IxDhAJDP83LjL/FAsP/1FHSv9SRkr/EAkN/zsyNP8QCAz/Myot/zQtL/80LC7/Mios/xYPEv8QCQz/YkEOEAkM/yMaHv81' +
      'LC//Ni0w/zQsLv8yKiz/EAkM/z0zN/8QCAz/UEZK/05DSP8XDRD/OTE0/w8IDP9jMQ4PCAz/OC8y/yAZG/8QCAz/DwcL/xEI' +
      'DP84LjH/EAgM/zMqLf8xKi3/Ixse/xQMD/8RCg3/EAkM/2NBDg8IDP8MBwn/FQ0Q/yIaHf8zKy7/NS0w/xAKDf87MzX/EgkN' +
      '/xAJDP8RCQ3/Ihoc/zgvMv8OCAv/ZDENDwgK/xQNEP87MjX/PDM3/zgvM/83LzL/Myou/w8HCv8zKy7/Lycp/yIbHv8PBwv/' +
      'FAwQ/2RCDRAIDP8QCQz/Ihod/zMrLv81LTD/EgoN/zctMP84LzL/OTA0/zkwNP87MjX/HRUY/w4JC/9lMwsQCAv/HRcZ/yAZ' +
      'HP8pIST/MSks/zQsMP80LC7/Licq/yMbHv8QCAz/EAoP/2VCCxAIDP8QCQ3/Ihoe/zUsL/80LC//NCsu/zAoK/8uJSf/IRod' +
      '/x0VGP8QCAv/ZjMMEAgM/x0VGf8jHB7/Ihsd/yIcHf83LzH/NCwu/zIqLP8jHB//Fg8S/w4HCv8QCQz/ZkEMDwgL/w8IC/8a' +
      'ERT/JR0h/zQsLv80LC7/Miot/yIbHf8jHB//JBwf/xwTF/8QCQz/ZzEOHAoO/xAJDP8iGx7/KSEi/ygfIv8lHSD/JB0f/ygg' +
      'JP8zKy//Mysu/zIqLf8iGh7/FA0R/w4IC/9nQQ4QCg3/Jh8i/yskJv80LC7/Myot/zMrLv8pISP/KSEj/ykgI/8nHyL/KCAj' +
      '/yQdIP8PCQv/HwsQ/2gxDhwLD/8OCAv/EwwP/yAYHP8gFxv/Hxcb/x4WGv8fFxv/Hxgb/x4XG/8fFxv/FQsQ/xAJDf8OCAv/' +
      'aEEOEAgN/xELDv8YERX/HBQY/yEaHf8gGBz/IRod/yEaHf8fGBv/Hhca/yEZHf8TCw//DggL/xsJDv9pMQ4YCQz/oR8s/w8I' +
      'C/8PCAr/DwgL/w4ICv8PCAr/DwkM/w8IDP8OBwv/DggL/w8IC/88DBP/HAoO/2lBDh8KD/8QCQ7/EQoN/xAJDP8OCAz/DggK' +
      '/w4IDP8OCQz/EAgM/w8IDP8PCAv/DwgL/10VGP8cCQ//ajENOyYV/xoLDv9NEBb/1M/R/31ucv8dCw//JQ0S/8/Jzf/V0dT/' +
      'IgoR/4cXIP+GFyP/IAwQ/2pCDR8MEf+DFiH/kBkg/xQIC//Szc//0c7Q/yMLEP8aCA3/1tHV/9HMz/82DBH/GgsP/zsmFf9r' +
      'MA87JhX/HgsQ/xoLD/+2rLD/49/j/21dZP8eBAz/GAEH/8vEyv/VztP/siUt/yUNE/8WCAr/tqyv/xoLD/9rQQ8ZCw//npWW' +
      '/xYIC/8oDhP/tywz/9PKzP/Pyc3/FgEH/xkFC/+Id3z/5OHm/3BXXf8YCQ3/HQsQ/zsmFf9sMA8aCg7/qCEs/9YuOv/dOUL/' +
      '3DQ+/9gyP//YLzv/1i87/8opNf+JGCP/GwsP//Tt8f/GwcX/vba7/xoMEP9sQQ8aCw//vre9/7+6v//p4+T/HgwR/4gcJv/I' +
      'Ljn/1TI+/9IuPP/XMj7/1S88/9c0QP/dM0D/pyAq/xgKDv9tLxAcDBD/GQoN/2wVHv+NFyH/jRgh/5UaI/+QGiP/kRok/48a' +
      'Jf+LFyD/ixkj/x4LD/8eDBH/Ig0S/xYJDP8dDRH/bUEQGwwR/xUJDP8jDxT/Hw4T/x4LEP+IGCL/kRkj/4sZIv+RGiT/jxoj' +
      '/5YbJf+MGCL/mBok/2MTG/8dDBD/HQ0R/24vEBsMEP/LxMj/r6at/83Iy//y7fD/8ezt//Lu8P/08fL/7+rs/9HM0P/Jwsf/' +
      'qaGo/6ulrP++t73/vLW6/x0OEv9uQRAcDhL/u7W6/7+6vv+1rrL/q6Or/8fAxv/Pys7/9vP0//Lu7//18PL/7urs/+3p6v/T' +
      'zND/tq+2/8G8v/8aDBD/bzAOFgoO/yQRF/8ZDhH/IRAV/yERFf8gERX/Gg8S/yEQF/8kERj/IBEW/xwOEv8fERX/GwwR/zsm' +
      'Ff9vQg47JhX/Gw0R/yIRFv8XDRH/Gw8U/yURF/8ZDhL/IBAV/x0RFP8iEhf/HxIV/xwQFP8kEhf/FQoN/w==' },
    IMP: { name: "執行者", pixels:
      'GD8HGAEB/x0CAv8cAgL/GQEB/xkCAv8eAgL/GwIC/xk6DxUDA/8cAQH/GAEB/xYAAv8RAAH/Mh8h/048P/9OPD7/V0VH/089' +
      'P/9KOjz/Uz8//xgEBv8XBAX/JAgI/xo3EiUOD/8jDxD/JBYV/0k1Nv9FMzb/RDM2/0g1N/9DMTL/aFlc/459g/+QgYX/koOI' +
      '/5GBhv+Qg4b/i32A/yIHBv8VBQX/JwoK/xs3Ex4EA/8VAgP/EwEA/3tsb/9/cHb/gXJ2/4Jzdv95a27/e25x/3hqbf+ShYn/' +
      'kIKG/5GBhf+ShYj/kICE/5CChf+Rg4f/kICD/xcAAP8cNRciBAT/FgMC/5WIjP+Ke3//inyA/4x9gf+PgIT/kIGE/4V1d/9W' +
      'Skv/VkpM/1VKTf+Thon/i3x//5KEh/+PgIT/lYiK/5KChf+ShIf/kH6E/45/hP8bBAT/HQMC/x0zHB4DBP8bAQL/DgMC/4t5' +
      'fv+MfoH/jX+C/459gv+PfoP/kYGF/5KEh/+UhYj/lYeK/5SEiP+Vh4v/TEFE/01BRf9PREf/U0hL/6GRlf+/r7P/l4iL/5KD' +
      'h/+Sgob/kYSI/1hHSv8WAQL/IAQE/yYPEf8eMh0KBQX/DgAA/xAAAP9rXmD/kIKG/4x+gf+PgIP/koOH/5eHi/+ai47/mYqO' +
      '/5mKjv+Vhor/lIWI/5WHi/+Tg4f/mYqO/5KAhv+Uhon/QDY5/8zAwf/Ctbj/koOH/5KCh/+Of4T/TkFC/xcAAP8RAAD/LRwd' +
      '/x8wICEBAf8gAAH/EAEC/4h4fP+Ke3//jHyB/4p5fv90aGv/T0JH/1ZKTf9TSEv/VkpN/1VJTP9WSk7/gnV4/41/g/+Sg4f/' +
      'pZib/8G0t//AsrT/l4WJ/5SEh/9eU1X/ZFdZ/56Nk/+QgIT/koaI/1hLTv+Je4D/iXd9/xgAAv8VAgH/IDAhEQAA/yAFA/9S' +
      'Q0b/jX6C/4x6gP+Idnv/Sj1B/1JER/+Xio7/kYGF/5KFif+QgIT/j3+D/4x9gf9VSEv/U0dK/1FGSf+QhIf/vq6w/7+vsv/C' +
      's7b/lIaJ/5B+gv87MTT/kX+F/5GChv+PfoP/U0ZK/5CBhf+PfoP/int//46Bgf8eAQL/IS4jHgME/x8CAv9kV13/cGBk/418' +
      'g/+NfIH/koKH/2xeYP+Ke3//kYCF/5ODh/+UhIj/k4SH/5SDh/+Vhov/koGG/5KDh/+VhYn/koCF/zwyNP82LC7/sqKl/7+z' +
      't/+Sgof/kH2D/ykeIP9mWFz/jn+D/1ZJTP+Sgob/j4CE/46BhP+LfoD/inx+/xkCAv8iLCUWAgP/NiQk/xwBAv8UAQH/YlVZ' +
      '/4d2ev+GdXj/WUtQ/1JFSP9QQkX/k4WI/5KBhf+UhYf/k4CF/458gP+Zioz/wLO1/7+ws/+7ra//l4WJ/5OFif+Vhov/mIuP' +
      '/zEpKv+DdXf/oJCT/5CChv+Sg4f/Oy8y/417gP9USEv/kICE/4x8gP+Je37/X1JX/15RUv8bAwP/IysnFwEC/35xd/8dBAT/' +
      'FwEC/xUCAf9GOz7/QDU4/z41OP86LjD/i36A/7inqv+Tgob/k4WI/4x9gf94bG7/pZSX/8CxtP+/srT/Xk9S/1xPUf+Vh4n/' +
      'lISI/5SEh/+Ug4f/k4aJ/ykhI/99cHH/kIGE/49+g/86MTP/XlBU/4N0eP9VSU3/UENG/05ER/9HPT7/T0RE/xUCAv8VAgL/' +
      'JCspHAIC/4J1ef98bHD/Hg4P/yMSE/9GOz3/RDk7/0g8P/+KfoH/vq6x/76wsv+yoaT/e2pv/35ucv+YiYz/wLO1/7CipP8n' +
      'GR7/HBAT/yMXGP8jGhv/Rzo+/5OEiP+Ug4j/lYWJ/1lLT/9IPj//j36D/4+Chf81LS7/WEtQ/1BDR/9dUFL/ZVZY/5CBhf+P' +
      'gIT/kYOH/5CAhP8cCQn/HQkK/yQQEP8lKykaAQL/fGtx/4NyeP+Uhon/v7K0/7mprf/AsrX/wrK1/8G0t//CtLb/v7K0/4Ry' +
      'dv/Gubv/wrW3/8CxtP/CtLf/c2dr/yUbHf9ANjf/SDw+/0lAQv8rIiP/PjI0/5WHiv+Wh4v/mYuO/z41OP+QgoX/jn6D/y4l' +
      'KP9XSEz/kYGF/4t7fv+gkJT/lIWI/5OEiP+Sg4f/k4SI/4+BhP8JAAD/HQQE/yYrKhABAf8nEhT/gXN4/4Bydf+HeXz/lYWJ' +
      '/8K0tv+/rrD/xbm5/5iGiv9fU1b/gHN2/7usrv/AsrX/wbW2/7+vsv9VSUr/KB4g/1BER/9fUlX/dGdp/0o9QP8vJij/XE9S' +
      '/5SCh/+ShIf/PzY5/5GChv9cT1H/T0RH/5SDiP+0pKj/v7K0/72tsP+voaT/qpyf/5KEh/+RgIX/kYKH/1ZERf8TAgL/GgcH' +
      '/ycsKRkBAv8PAwP/TkJF/1tMT/+VhIj/lYaK/419gf+HeHv/VkhL/2BTV/+Xio3/loiM/5iGi/+3q67/qZyg/ysiI/8oHh//' +
      'LCIk/0Y7PP9/cHX/XExQ/1lMTv9HPD//koGF/5mNj/9EOz3/Zlhc/0xBQ/+Tg4b/kIGE/6qZnP+aj5H/inyA/5GFh/+Ie33/' +
      'fXJ1/5GChv+Qg4X/j4CD/w0AAP8WAgP/KCosIAYG/xMCA/9AJyn/empu/5KDh/+SgYX/lYeK/1NGSv9ZTE//Zlle/4d3ev9l' +
      'V1v/loiM/5aIjP+Xh4r/lYaK/4+FiP8kGhz/OC0v/xsEBP8bBAT/GwQE/xsEBP8bBAT/GwQE/xsEBP8bBAT/GwQE/xsEBP8b' +
      'BAT/GwQE/xsEBP8bBAT/VUdL/1tPUv9nWl7/Z1ld/1ZGSv9eUlb/kYKG/5B+g/9mV1r/Oysq/x4EBP8pKS0eBAT/IgUF/x4F' +
      'Bf+HeHv/iXt//5GChv+SgoX/XVBV/1RJS/+Rg4j/j4GF/11PVP+Ug4f/loaK/5qNj/+bjZH/lYWI/2RWW/8bBAT/GwQE/xsE' +
      'BP/7y7P/+8y0//vMs//8zLT//Mu0//zMs//8y7P//Muz//vLtP/8zLT//My0/xsEBP8bBAT/GwQE/5KEh/+Tgob/k4WI/5SG' +
      'if+Ien3/SDw+/5CBhf+PgYT/W0lL/xgCAv8qKS0aAQL/em1x/4V3e/+Le3//jH6B/1JHS/9VSUv/U0dK/5WHjP+Tgof/k4SI' +
      '/1lLTv+XiIz/l4iL/1VITP+Zi47/lYeK/xsEBP/7y7P//Myz//zMtP/8zLT//My0//zMtv/8zLT/+8u0//zMtP/8zLT//My0' +
      '//vMtf/8zLT/+8u0//zLtP/8zbX/GwQE/xsEBP9PREj/k4KF/5KBhf+SgYX/lomN/zQqK/9ANjj/VUVF/xkCAv8rKiwVBAT/' +
      'DwYF/3JhZf+Le37/W05R/5CBhf+VhYn/lYeK/5ODhv9VS03/W05R/5eIjf+Vhor/KSAi/5SFif+bj5L/GwQE//zMtP/7zLT/' +
      '/Mu0//vLs//8zLT//My0//vLs//7y7P//My0//zMtP/7zLT//My0//vMtP/7zLT//My1//vMtP/8zLT/GwQE/xsEBP9UR0v/' +
      'dGZp/5SGif+Rgob/j36D/zEmKf8zJCT/HwMB/ywqLB8DBP8eAgP/KR0f/yYbHf+ThYj/kICF/5ODh/9nWFz/TEFE/y8nKP9c' +
      'TlL/lYeK/5SGif8iGBv/k4WJ/5iLjv8bBAT//M20//zLs//8zLP/+8uz//zLtP/8zLT//My0//zLs//7zLT/+8uz//vMtP/8' +
      'zbX//My0//zMtP/8zLT/+8y0//zMtf/8zbT/GwQE/xsEBP9ZTE//TUNF/4d2ef+OfYD/fm9z/1hJSf8VAgL/LSosFwED/xsE' +
      'BP9yYmX/XlFT/yogIv8lGx7/KR8h/ykhI/8lHB3/Rzw+/15QVP+Uhor/LiMm//zLs/84LCv/loeN/xsEBP/8zLT//My1//zM' +
      'tf/7zLP/+8uz//vMs//7y7P/+suy//zMs//7zLT//Muz//vLtP/8zLT//My0//vMs//7zLT/+8u0//rLs/9USUv/GwQE/418' +
      'gv+Le4H/Migq/0c7PP+AcHT/VkdG/x4DAv8uKisYAwP/FAME/3pscP98a3D/KyEj/yQbHP8lGx3/LSQl/0g/Qv/8zLT/Qjk7' +
      '/0I5O/9COTv/Qjk7/0I5O/+Wh47/GwQE//zMtf/8zLX//Mu0//vLs//8zLT/+8uz//vMs//8zLP/+8y1//vLs//7y7T//My0' +
      '/0I5O/9COTv/Qjk7/0I5O/9COTv/+8u0//vLtP8bBAT/j4CC/46AhP9yY2b/Oi8x/xcCA/8dAgL/LyksFAID/yADA/99b3L/' +
      'eGht/0o+QP81KSz/SDs9/0s/Qv9oWFz/GwQE/xsEBP8bBAT/koOH/zUrLv9PQkT/Qjk7/0I5O/9COTv/STo4//vMs//8zLT/' +
      '+8uz//vLsv/8zLT/+8y0//vMtP/8zbX//My1/0I5O/9COTv/Qjk7//vMs//8zLP/+8y0//zMtP/7zLX//cy0/xsEBP9XSkz/' +
      'W05Q/4Z2ev9cTlL/GAMD/xcCA/8wKSwaBAT/HQMD/3pscP9XSk3/TD5B/29gZP92Z2v/fG1x/xsEBP8bBAT/+8uz/xsEBP8b' +
      'BAT/QTg8/xsEBP9RR0v/Qjk7/0I5O/9COTv/+8y0//vKsv/8y7L/+8uz//vLs//7y7P/+8u0//zMtP9COTv/Qjk7/0I5O//8' +
      'zLX//My0//vLtP/8zbX//M21//vNtf/7zLX/GwQE/29gZP9eUFP/VUhM/2RZXP8TAQL/HgIC/zEpLCEFBf8XAwP/b2Bj/zUq' +
      'LP9XSU3/hHV4/4F0d/8bBAT/GwQE//zMtP/8zLP//M21/xsEBP8bBAT/GwQE/xsEBP8bBAT/T0RG/0I5O/9COTv/+8u0//zL' +
      's//8zLT//Muz//zMs//8zLT/Qjk7/0I5O//8zbX//My1//vMtP/7y7T//My0//zMtP/8zbb/+8y0//zNtf8bBAT/GwQE/3lr' +
      'b/9JPkH/YVNW/xkEBP8aAgL/MispGQIC/x4EBf9zZGn/YVNW/0I3Ov8bBAT//My1//zMtP/8zLT//M21//vLs/9YSEr/+8y0' +
      '//zNtP8bBAT/GwQE/xsEBP8bBAT//Muz//vMs//8zLP/+8uz//zMtP/7y7T//My0//vMtP/8y7T//My1/xQAAP8MAAD/DAAA' +
      '/woAAP8LAAD/DAAA//zNtf/8zLb/GwQE/3xscP9vY2f/IgYG/xoCAv8zKykVAwP/FwME/25gZP9IPUD/b2Bl/xsEBP/7y7T/' +
      '/My1/xsAAP8eAAD/GgEB/xoAAf8cAQD/IAIB/0EeGP82Hxv/GwQE//vLtP/7y7T//Mu0//vMtP/8zLP//Muz//zMtP/7y7P/' +
      '/My0/zQcGP81IRv/HQAA/x0BAf8bAAH/HQEB/x4BAP8UBwb/EwAA//vMtf8bBAT/fG9y/15PUv8dAwP/GwMD/zQsKCADA/8z' +
      'HiD/Qzg6/2tbYP8bBAT//Mu0/xUNC/8ZAQD/IA0M/ysYGf8lAgD/HgUF/xYCAv8ZAAD/JwQC/x8GBP/8zLP//Myz//zLs//7' +
      'y7T/+8yz//zMtP/8zLT//c21/xMMC/8lAgD/FgEA/xcDAv8gBQT/FAAA/yYUFf8mERP/HgEA/0MjHf/7y7X/GwQE/3ZnbP8b' +
      'Bgf/GQQE/yMNDv81LCgaCRH/GwID/zcqLf9qXGL/GwQE//zMtf9FJSD/JQEA/8O5u//Atbj/FwgI/yQZGv8oGxz/8O/v//v5' +
      '+v8hAgH/GgAA//vLs//7y7L//Myz//zLs//7zLT//My0/xQJCP8kAAD/+vv6//////8qHx//KB0f/xsICf+/srf/s6mt/yUB' +
      'Af9pSD7/+8u1/xsEBP9yZGj/IAMC/xIGC/8hERb/NisqDAMH/xsIEv8bAgH/HgIB/xsEBP8bBAT/+8y1//zLtf85GRb/5+Pl' +
      '/+/q6/8rDQ7/Kh8h/xwJCf9TSk7/TEhJ/xECAv/8zLT/+8y1//zLs//8zLT//cy0//zNtf/8zLT//M21/w8DA/9HQUP/amFg' +
      '/x0QEf8xIyX/JBMS/+zo6v/Vzc//+8y1//vLtf/8zbf/GwQE/yUCAv8ZAQH/LBIR/xkIEP8bCxL/NysqDwUK/yQDA/9kRDv/' +
      '+8my/9+kkP9OQ0P/Wk1O//vKs//7zLT//Pr4//37+/8uICL/Rjw9/x8DBP8VAQP/KyAi/xoOD//8zLX//Mu0//3NtP/8zbb/' +
      '/My1//zNtf/7zLT/+820/y4cHv8tJCX/FwEB/zYlJv9LQkT/MiYm//v4+f/99O//+8y2//vMtf/7zLf/GwQE/9aTgf/8yrH/' +
      'JQgI/xoGBf8NBQj/OCosFQYN/xUCA/9JLCb//Mu1/8FxZP/AcmX/vW9j//vKsf/8zbb//Mu0//38/P/8+Pj/MCYn/3Vnav90' +
      'Zmj/eGlr/3FjZP80Jyf//M21//zNtf/7zLT//My0//zNtv/7zLX//cy2//zMtP8wJCb/a1xe/3tsb/9xY2f/gnN1/y0jJP/9' +
      '/f3//fLq//vNtf/8zrf//M21/75uY/++c2j/wHJp/1k6Mv8PAQD/CwcI/xUGDf85KiwWBw3/DAYH//zMtf/7y7X/3JeE/9GG' +
      'c/++bWD/vGtg//vMtf/8y7P//Mu1//3p3/9ROzv/QTU4/3xucP99b3H/UURF/0IwLP/8zLT//Mu0//zNtf/7zbX//My1//vN' +
      'tf/7zLT//Mu0/0k3Nf9XSkr/gnR2/31xcv89MzT/STs9//z6+P/9zrX//864//vPuf+9b2T/vGtf/82Ccf/foY3//c22//vL' +
      'tP8VCA3/FAYN/zoqLBQHDf8SCAr//My1//zKs//8yLH/1op0/9OPe/+9bmH//M63//vKsf/7y7T/+8y0//vLtP/8zLT//M21' +
      '//zNtf/8zbX/+8u0//zMtP/8zLT/+821//zMtP/7zLT/+8y0//vMtP/8zLT//Myz//zMtf/8zbT/+8y0//zMtP/8zLT//M22' +
      '//3Otv/8zLX//M64/7xuYv/UkXz/2I56//zIr//8y7P/+smy/xYIDf8WBw7/OysqFQgN//fKsv/7y7P/+8uz//S8pP/prpr/' +
      'vGpf//zKsv/8zLT//YeE//uMif/7jIn/+Hx9//zMtP/7zLT/+8y0//vMtP/8zLX/+8y0//vLs//7zLT//Mu0//zMtf/8zLT/' +
      '+8y0//zMtP/7zLX//c21//zMtf/5h4n//IWF//yOiv/7j4r//M22//zOt/+9b2P/66yY//G6pP/7ybL//My0//bDqv8ZCA//' +
      'PCsqGgsS/xEHC//5y7P/+8u0//vMtv/8yLH/9sSr/xUIDP/5zbb//Y2J//uPiv/8hIL/+4iD//vMs//8zLT/+8y1//vMs//7' +
      'y7P/+8y0//vMtP/8zLT/+8yz//zMtf/8zLT//My1//3Ntf/8zbT/+8y0//zMtP/7gH3/+oeE//uGg//8jYj//9bA/xcJEP/3' +
      'waf/+824//vLtP/6yrL/+cu1/yAHEv8UBwz/PSwoEAQK/x4KFP/5zLb/+cy2//rGrv/0yrj/IQIC//nTwP/7yrH//Muz//vL' +
      'tf/7zLT//M2z//vMs//8zLT//Mu0//vMs//8zLP//My0//vLs//7zLP/+8uz//zMtf/7zLP//My0//zMtf/8zbT/+8y0//3N' +
      'tv/8zbX//My0//vLsv//2sf/IQgI//LPvv/5xav/+cu1//rHsP8aCBH/IxAX/z4tJhoIEf8VBw3/FQYN/xgIDv8fAQH/GwAA' +
      '/wAAAP/8y7b//My2//zLs//7zLX//My0//zMtP/8zLT/+8yz//vMtP/7zLT/NgoF/zUKBf8yCAX/MAkE//3Ntf/8zLT//My0' +
      '//zNtv/8zbX//M21//3Ntv/8y7b//c23//zNt/8AAAD/IAEB/xgIDv8UBwz/FQgN/xUHDf8bCA//Py4DAAAA/wAAAP8AAAD/' +
      'PzIcEgYL/xQHDf8AAAD/+9G7//vLs//8zLb/+8y0//3NtP/8zLT//M21//vMtP/8zbX/+8uz//vMtP/7zLT//My0//vMtP/8' +
      'zLT//My0//zMtf/7y7P//My1//zNtv/7y7P/+9C8/wAAAP8VBw7/EQYL/z9PAwAAAP8AAAD/AAAA/0A0GBoJEP8AAAD/+8+4' +
      '//zMtf/7y7T//M20//zNtf/8zbb//M21//zNtv/8zLX//My1//zNtP/7zLT//Mu0//zMtf/8zbX//My1//zLtP/8zrj/+8uz' +
      '//rNtv8bEhL/GwgQ/0E1FhQHDf8cCBH/EgUK/8aejf/7z7n//Mu0//zJsf/8zbX/+8yz//zNt//7y7T/+sq0//vMtf/7y7P/' +
      '/M64//zKsf/7zLT/+864/zgtKf8SBQr/HQgR/xIGC/9CNxIAAAD/GgcP/xAHCv8WBg3/GwcR/yQTEv/AcGX/vGlg/75tYv+9' +
      'bmT/vW1i/8F0af8SCAz/EwcM/xcGDv8ZBg7/EwgM/wAAAP9DNxEpGRv/KRkb/ykZG/9COTv/FAUM/ycVF/+7bWH/vW5k/7ps' +
      'Yf+8bmP/vm5i/71xZf8QBAv/Qjk7/ykZG/8pGRv/KRkb/0Q3EVhLUP9YS1D/KRkb///28/9COTv/NSEg/82EcP/Pi3f/zoh0' +
      '/9CJdf/Sjnr/Qjk7/0I5O///9vP/KRkb/1hLUP8pGRv/RTUVKRkb/ykZG/9YS1D/WEtQ/ykZG///9vP/Qjk7/0I5O//rtZ//' +
      '6auS/+uvmP/qsJn/6q2T/0I5O///9vP///bz/ykZG/9YS1D/WEtQ/ykZG/8pGRv/RjQXKRkb/ykZG/8pGRv/WEtQ/1hLUP8p' +
      'GRv/KRkb///28/9COTv/Qjk7/0I5O//7zLX/Qjk7/0I5O///9vP///bz/ykZG/8pGRv/Zllh/1hLUP8pGRv/KRkb/ykZG/9H' +
      'MxkpGRv/KRkb/+7l5v8pGRv/WEtQ/1hLUP9YS1D/KRkb///28///9vP///bz/0I5O/9COTv/Qjk7///28///9vP///bz/ykZ' +
      'G/9YS1D/Zllh/1hLUP8pGRv/7uXm/ykZG/8pGRv/SDIbKRkb/ykZG//u5eb/taeq/ykZG/9JQEX/WEtQ/1hLUP8pGRv///bz' +
      '///28/9wXmL/cF5i/3BeYv9wXmL/cF5i///28/8pGRv/KRkb/2ZZYf9mWWH/WEtQ/ykZG/+1p6r/7uXm/ykZG/8pGRv/STIc' +
      'KRkb/+7l5v/68u//taeq/ykZG/9JQEX/SUBF/1hLUP9YS1D/KRkb/3BeYv9wXmL/7uXm/7ChpP/u5eb/cF5i/3BeYv8pGRv/' +
      'WEtQ/2ZZYf9mWWH/Zllh/ykZG/+1p6r/7uXm//ry7/8pGRv/KRkb/0oxHikZG/8pGRv/+vLv/7Wnqv+1p6r/KRkb/0lARf9J' +
      'QEX/SUBF/1hLUP8pGRv/KRkb/+7l5v/u5eb/sKGk/1JGSv/u5eb/KRkb/ykZG/9mWWH/Zllh/2ZZYf9mWWH/KRkb/7Wnqv+1' +
      'p6r/+vLv/+7l5v8pGRv/KRkb/0swICkZG/8pGRv/+vLv/+7l5v+1p6r/taeq/0lARf9JQEX/SUBF/0lARf9JQEX/WEtQ/ykZ' +
      'G/8pGRv/7uXm/7ChpP/u5eb/KRkb/ykZG/9YS1D/Zllh/2ZZYf9mWWH/Zllh/ykZG/+1p6r/taeq/+7l5v/68u//7uXm/ykZ' +
      'G/8pGRv/TC8hKRkb/ykZG//u5eb/+vLv/+7l5v+1p6r/KRkb/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/1hLUP8pGRv/KRkb' +
      '/7ChpP8pGRv/KRkb/1hLUP9mWWH/Zllh/2ZZYf9mWWH/Zllh/2ZZYf+1p6r/taeq/+7l5v/68u//7uXm/+7l5v8pGRv/TS8i' +
      'KRkb/+7l5v/68u//7uXm/+7l5v+1p6r/KRkb/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/0lARf9YS1D/KRkb/ykZG/8pGRv/' +
      'WEtQ/2ZZYf9mWWH/Zllh/2ZZYf9mWWH/Zllh/2ZZYf8pGRv/taeq/7Wnqv/u5eb/+vLv/+7l5v8pGRv/KRkb/04uJCkZG//u' +
      '5eb/7uXm//ry7//u5eb/taeq/7Wnqv8pGRv/SUBF/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/0lARf9YS1D/KRkb/zcnKv9m' +
      'WWH/Zllh/2ZZYf9mWWH/Zllh/2ZZYf9mWWH/Zllh/ykZG/+1p6r/taeq/+7l5v/u5eb/+vLv/+7l5v8pGRv/KRkb/08tJSkZ' +
      'G//u5eb/7uXm//ry7//u5eb/7uXm/7Wnqv+1p6r/WEtQ/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/ywg' +
      'I/9mWWH/Zllh/2ZZYf9mWWH/Zllh/2ZZYf9mWWH/Zllh/1hLUP8pGRv/taeq/7Wnqv/u5eb/7uXm/+7l5v/68u//7uXm/ykZ' +
      'G/9QLSYpGRv/7uXm//ry7//u5eb/7uXm/+7l5v+1p6r/KRkb/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF' +
      '/ywgI/+Id3r/LCAj/2ZZYf9mWWH/Zllh/2ZZYf9mWWH/Zllh/2ZZYf9YS1D/WEtQ/7Wnqv+1p6r/7uXm/+7l5v/u5eb/7uXm' +
      '/+7l5v/u5eb/KRkb/1EsJykZG/9oWFr/aFha/+7l5v/u5eb/7uXm/7Wnqv+1p6r/KRkb/0lARf9JQEX/SUBF/0lARf9JQEX/' +
      'SUBF/0lARf9JQEX/Nycq/0lARf8sICP/Zllh/2ZZYf9mWWH/Zllh/2ZZYf9mWWH/WEtQ/1hLUP9YS1D/WEtQ/7Wnqv+1p6r/' +
      'taeq/+7l5v/u5eb/6N/g/2hYWv9oWFr/KRkb/1IsKCkZG//o3+D/6N/g/2hYWv9oWFr/7uXm/7Wnqv+1p6r/KRkb/0lARf9J' +
      'QEX/NSgs/3tqbv97am7/e2pu/zUoLP9JQEX/Nycq/1hLUP8sICP/Zllh/2ZZYf9mWWH/Zllh/1hLUP9YS1D/WEtQ/1hLUP9Y' +
      'S1D/WEtQ/ykZG/+1p6r/taeq/+7l5v/o3+D/aFha/+jf4P/o3+D/7uXm/ykZG/9TKykpGRv/6N/g/+jf4P/o3+D/6N/g/+jf' +
      '4P9oWFr/aFha/7Wnqv9YS1D/SUBF/0lARf81KCz/NSgs/zUoLP81KCz/NSgs/0lARf83Jyr/LCAj/4h3ev8sICP/Zllh/1hL' +
      'UP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/KRkb/7Wnqv+1p6r/aFha/2hYWv/o3+D/6N/g/+jf4P/o3+D/KRkb/1Qr' +
      'KCkZG//o3+D/6N/g/+jf4P/o3+D/6N/g/2JSWP/o3+D/KRkb/1hLUP9JQEX/SUBF/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF' +
      '/zcnKv9YS1D/LCAj/2ZZYf9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP8pGRv/taeq/2hYWv9iUlj/6N/g' +
      '/+jf4P/o3+D/6N/g/ykZG/9VLCgpGRv/c2Fl/+jf4P/o3+D/6N/g/+jf4P/o3+D/KRkb/1hLUP9JQEX/SUBF/0lARf9JQEX/' +
      'SUBF/0lARf9JQEX/SUBF/zcnKv9YS1D/LCAj/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP8pGRv/' +
      '7uXm/7Wnqv9zYWX/6N/g/+jf4P9zYWX/c2Fl/ykZG/8AAAD/ViwoKRkb/ykZG/9zYWX/c2Fl/+jf4P/o3+D/c2Fl/+7l5v8p' +
      'GRv/WEtQ/1hLUP9JQEX/SUBF/0lARf9JQEX/SUBF/0lARf83Jyr/LCAj/4h3ev8sICP/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9Y' +
      'S1D/WEtQ/1hLUP8pGRv/KRkb/+7l5v/u5eb/taeq/3NhZf9zYWX/taeq//vLtf8SBQv/GAgP/1csKBIFC/8ZCRH/KRkb/ykZ' +
      'G/9zYWX/c2Fl/ykZG/8pGRv/KRkb/ykZG/8pGRv/WEtQ/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/zcnKv8sICP/WEtQ/1hL' +
      'UP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb//vLtP/6yrT/GwcR/xMG' +
      'DP9YLSYaChL/98u1//vMtf8pGRv//Mu0//vMuP+7aFz/KRkb/ykZG/8pGRv/KRkb/1hLUP9YS1D/SUBF/1hLUP9YS1D/WEtQ' +
      '/ykZG/8pGRv/KRkb/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/ykZG/9ANjr/QDY6/ykZG/9gTkb/vm5h//zLtP/7y7P/+8u0' +
      '//zLtP/10cD/EQYL/1ktJhMFDP8XCw//99TD//zMs//9zbb/+8ix//rJs/8pGRv/QDY6/0A2Ov8pGRv/KRkb/1hLUP9YS1D/' +
      'WEtQ/ykZG/8pGRv/Sj5E/0A2Ov9ANjr/KRkb/ykZG/9YS1D/WEtQ/1hLUP8pGRv/Sz9E/0s/RP9ANjr/QDY6/ykZG//8zLf/' +
      '/Mqy//zNtv/6ybL/9NPC/wwHB/8cChH/Wi4kEgYL/xACCf/30sD/9sq1//fOu//uu6P/KRkb/0A2Ov9ANjr/Sj5E/0o+RP8p' +
      'GRv/KRkb/ykZG/9KPkT/Sj5E/0o+RP9ANjr/QDY6/0s/RP9LP0T/KRkb/ykZG/8pGRv/Sz9E/0s/RP9LP0T/QDY6/0A2Ov8p' +
      'GRv/9822//fQvv/2y7b/9826/yIKE/8QBAr/Wy8iGwgR/xIFC/8VBw3/FQcN/ykZG/9ANjr/QDY6/0o+RP9KPkT/Sj5E/0o+' +
      'RP9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0A2Ov9ANjr/QDY6/0s/RP9LP0T/Sz9E/0s/RP9LP0T/Sz9E/0s/RP9LP0T/QDY6/0A2' +
      'Ov8pGRv/FgcN/xQFDP8UBw3/GwgQ/1wzGikZG/9ANjr/QDY6/0o+RP9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0o+RP9KPkT/Sj5E' +
      '/0A2Ov9ANjr/QDY6/0s/RP9LP0T/Sz9E/0s/RP9LP0T/Sz9E/zQqLv9LP0T/QDY6/0A2Ov8pGRv/XTMaKRkb/0A2Ov9ANjr/' +
      'Sj5E/zAmKf9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0A2Ov9ANjr/QDY6/0A2Ov9ANjr/QDY6/0s/RP9LP0T/Sz9E/0s/RP9LP0T/' +
      'NCou/0s/RP9LP0T/QDY6/ykZG/9eMxopGRv/QDY6/0A2Ov8wJin/Sj5E/0o+RP9KPkT/Sj5E/0o+RP9ANjr/QDY6/ykZG/8p' +
      'GRv/KRkb/ykZG/9ANjr/Sz9E/0s/RP9LP0T/Sz9E/0s/RP80Ki7/Sz9E/0s/RP9ANjr/KRkb/18zDCkZG/9ANjr/Sj5E/zAm' +
      'Kf9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0A2Ov9ANjr/KRkb/19BDCkZG/9ANjr/QDY6/0s/RP9LP0T/Sz9E/0s/RP80Ki7/Sz9E' +
      '/0s/RP9ANjr/KRkb/2AzDCkZG/9ANjr/Sj5E/zAmKf9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0A2Ov8pGRv/FAYM/2BBDBMHDP8p' +
      'GRv/QDY6/0s/RP9LP0T/Sz9E/0s/RP80Ki7/Sz9E/0s/RP9ANjr/KRkb/2EzDCkZG/9ANjr/Sj5E/zAmKf9KPkT/Sj5E/0o+' +
      'RP9KPkT/Sj5E/0A2Ov8pGRv/FgcN/2FBDBYID/8pGRv/QDY6/0s/RP9LP0T/Sz9E/0s/RP80Ki7/Sz9E/0s/RP9ANjr/KRkb' +
      '/2IzDCkZG/9ANjr/Sj5E/zAmKf9KPkT/Sj5E/0o+RP9KPkT/QDY6/0A2Ov8pGRv/FAYM/2JBDBMGDf8pGRv/QDY6/0A2Ov9L' +
      'P0T/Sz9E/0s/RP80Ki7/Sz9E/0s/RP9ANjr/KRkb/2MzDCkZG/9ANjr/Sj5E/zAmKf9KPkT/Sj5E/0o+RP9KPkT/QDY6/0A2' +
      'Ov8pGRv/GgkR/2NBDBsIEv8pGRv/QDY6/0A2Ov9LP0T/Sz9E/0s/RP9LP0T/NCou/0s/RP9LP0T/KRkb/2QzCykZG/9ANjr/' +
      'Sj5E/zAmKf9KPkT/Sj5E/0o+RP9KPkT/QDY6/0A2Ov8pGRv/ZEILKRkb/0A2Ov9ANjr/Sz9E/0s/RP9LP0T/Sz9E/zQqLv9L' +
      'P0T/Sz9E/ykZG/9lMwspGRv/QDY6/0o+RP8wJin/Sj5E/0o+RP9KPkT/Sj5E/0A2Ov9ANjr/KRkb/2VCCykZG/9ANjr/QDY6' +
      '/0s/RP9LP0T/Sz9E/0s/RP80Ki7/Sz9E/0s/RP8pGRv/ZjIMKRkb/0A2Ov9ANjr/Sj5E/zAmKf9KPkT/Sj5E/0o+RP9KPkT/' +
      'QDY6/0A2Ov8pGRv/ZkIMKRkb/0A2Ov9ANjr/Sz9E/0s/RP9LP0T/Sz9E/zQqLv9LP0T/Sz9E/0A2Ov8pGRv/ZzIMKRkb/0A2' +
      'Ov80Ki7/NCou/zQqLv9KPkT/Sj5E/0o+RP9KPkT/QDY6/0A2Ov8pGRv/Z0IMKRkb/0A2Ov9ANjr/QDY6/0s/RP9LP0T/Sz9E' +
      '/zQqLv80Ki7/NCou/0A2Ov8pGRv/aDIMKRkb/0A2Ov9ANjr/Sj5E/0o+RP9KPkT/Sj5E/0o+RP9KPkT/QDY6/ykZG/8TBQz/' +
      'aEIMFAYM/ykZG/9ANjr/QDY6/0s/RP9LP0T/Sz9E/0s/RP9LP0T/Sz9E/0A2Ov8pGRv/aTIMDwIC/xoOD/8NCAn/EQkL/9nV' +
      '2f/HwcP/IBoc/yokKP8vKSn/JR0g/xECBP8fDQ//aUMLEgIE/yYgI/8nIiP/KCIk/yQdIP/Lxcf/rair/xUNDv8VCw3/GAwP' +
      '/w0BAv9qMQ0aBAT/MCot/zgxNf8yKy//OTI2/xQMD/8OCAn/Jh8i/yolKP8kHSD/IRod/xcCA/8VCQr/akINFAcM/xQCA/8j' +
      'HB//JR8i/yYfIf8ZERT/EQgK/ysiJ/8zLDD/OzI3/zAqLf82LjP/GwUF/2swDhYDBf8qIyb/Rz9E/9/b3P/h3uD/UktO/y8p' +
      'Lf8lHSH/KiQo/yskJ/8VCQz/CQID/xYCBP8fDw//a0IOFgcO/xMCA/8JAgP/KR4g/yYfIf8lHiD/Miwu/zYvMv9cVVn/3trb' +
      '/9fR0/9FPkH/KyMl/xQEBf9sMA4WAQP/Jx8h/y8qLP83LzL/Ny8y/y4pK/8xKy3/JRwe/ygeIP8LAgP/Myou/0pDSP8NAgT/' +
      'JxMV/2xCDhYHDv8TAgP/TUVM/y4mK/8NAwX/KyIj/yYcH/8vKSz/Ny8y/zQsLv81LjD/LCYo/ygdH/8UAwT/bTAOFAME/y4p' +
      'LP81MDP/Uk5S/01FSf9LRUj/SUNH/0xHTP9GQUb/QT1B/yITFv8vIyb/EAID/yESEv9tQg4XCA7/GAID/zEkJv8SCw3/Rj9D' +
      '/0hCRf9HQET/R0FG/0pESP9LREj/TkdL/zMtMP8pJCb/EwID/24wDhcCA/8XBgj/FAQG/xAEBP8SBAb/EQQF/xIGBv8TBgf/' +
      'EwYH/wkCA/8QAQP/EgED/xkCA/8fDxH/bkMNGAIC/w8BAv8RAAL/FAYI/xIFBv8SBQb/EAQF/w8DBf8QBQf/DgIF/xYGCP8N' +
      'AgL/FQME/28xDBoCA/8VAgP/EQID/xEBAv8TAQL/FAID/xIBAv8UAgP/FwID/w8CA/8cChD/GQoO/29DDBcID/8aCw7/FgIE' +
      '/xcDBP8UAgP/EwAC/xQCA/8TAQL/EgEC/xIBAv8UAQP/FQME/w==' },
    CF: { name: "完成者", pixels:
      'FTsLFwYY/xkHFv8XBhX/FwcV/xgHFf8YBxb/GAcV/xcHFf8XBxT/FgcU/xkHFv8WOBAXCBT/GQgW/xcHFP9kMGz/jUWY/4xH' +
      'lf+MR5b/iEaR/4hFkf+JQ5L/iEST/4lEk/+LRJT/jkaZ/woBCv8TBRL/FzUUHwse/x4JHv8cChr/UCVT/1oqW/9cLF3/gkSM' +
      '/4lFlP+KR5P/jEiV/4pHlP+JRpP/iEWR/4lDkv+JRJL/ikOT/4lDk/8SBg//FQgU/xYFEv8YNRQeCx3/FQUS/xQFE/+IRJL/' +
      'ikWU/4lFk/+LRZX/ikWU/4pFk/+LSJX/ikeU/4xHlf+GQo7/h0OP/4dDkP+FQI7/iUKS/4U/j/+HP4//GAkW/xhLBCIPHf8a' +
      'DBf/Hw4b/xgHFP8ZMh4XBhL/FwcU/xsIF/98P4P/h0OS/4lCk/+IRZL/iUWS/4tFlf+LRZX/ikWV/41Gl/+OR5b/Tx5V/1Mg' +
      'Wv9XJF7/VSJc/1AfWP9TH1z/UB5Z/4U/jf+HQpH/hD6N/xoHFf8ZBhX/ikWU/4pFlf+KRZT/bDRy/xUEE/8aMSAcCRj/iUGT' +
      '/4hCkv+LR5X/jEaV/4pElP+HRJH/iUST/4pFlP+KRZT/iUST/4xGl/9XJF//ViNf/4VCj/+KRZX/iUOT/4hDkv+KQpX/VR9e' +
      '/1UfX/9XImD/iEKS/4dBkf+JQpP/ikKU/4lHlP+IRZL/ikaV/4tFlf+LSpj/GgcY/xsvIxwJGv8TCBT/jUeY/4tFlf+JRpL/' +
      'iUWT/4lGk/+KRJT/ikWV/4pElP+LRZX/ViBf/1ciXf9MH1P/iUSV/4tFl/+KRZT/ikST/4tDlP+LQ5T/iEGR/45Bl/9VIV7/' +
      'VSFe/1AeWf+JQpP/bjN4/4hDkv+JRpT/iUaU/4tFlf+KRZT/jEOX/31Dgf8ZBxj/HC8kGwgZ/xoJF/+JRpL/iUST/4pElP+J' +
      'RZP/iESS/4pElP+LRZX/iUST/1smZP+PR5r/iUOT/4pClP+IRJL/ikWU/4pGlP+JRZL/ikSU/4lCkv+LQ5T/i0OV/1MgWv9W' +
      'Il//WSNj/1UiXf9sMXr/h0OS/4hEkv+KRpT/ikaU/4pGk/+JQ5L/iEOQ/xwIGf8VBhT/HS4lGgkZ/3tAhP+FQZH/ikWU/4lE' +
      'k/+JQ5P/iEOS/4lFk/+JQ5P/jESW/1EhWv+BP43/iUOU/4pDlP+KRJT/iUOT/4pFk/9SI1z/UyNc/1IiW/9RIlv/VCNe/1Uj' +
      'W/+KQZT/ViJg/1UgXv9SH1r/VCJe/08hWf9TJF7/i0eX/4pGlP+JRpT/h0SS/4tElf8NAAr/HAcY/x4uJjIXM/+DQY7/jEaX' +
      '/75wxP/Ac8T/i0SV/4pElP+JQ5P/iUST/1QgXf+PSZr/ikOT/4lDkf+IQ5L/i0SV/4xFl/9eJ2b/Zixu/2csb/9lK2z/ZStt' +
      '/10mZP9VHVv/jUSZ/4lDlv9VIFz/VyJe/4pDk/+HRZD/eD6D/2Isb/+LRZX/iESS/4lFk/+JRJP/ikST/4tMkf8gDB3/Hy0o' +
      'Igwe/41Hlf+JRZD/jkeX/8aByv/Hesv/hkOQ/4tEk/+JRJL/Zi9w/1siY/+JRZP/iUOS/4hEkf+IRZL/jEaW/3k6hf9pL3L/' +
      'iUSU/4hDkf+LRJP/ikST/4dDkP+IQpL/jkeX/4U/kf+HQZP/jkaY/4pElP+KRJT/iUWT/3E2ev9oL3T/iEKT/4hDkv+MRZX/' +
      'ikST/4tGlf+IQY//FgYT/yAsKRUFEv+DQY7/j0mX/5FQmf/Ge8v/xn7L/4pClP+IQpL/iEGR/4hDkf+JQpL/iUKT/4hDkv+J' +
      'RJP/iUOT/4pElP93O4D/UCJY/4tFlf+IQ5H/iUWU/4pDkv+IQpL/iUKS/4pClP9RIFj/iEKS/4tDlP+KQ5T/iUOT/4lEk/+L' +
      'RZb/i0aU/41Jm/9WIl//iUKT/9CH1P+7dr//iUKQ/49EmP8cCBj/ISwqEAAN/4pGlf/Edsn/xXvK/8Z/y//Ddsj/eDeB/4dA' +
      'jv+JQZD/iEOS/4dDkf+JQpP/iUOT/4pEk/+KRJT/URxY/1EdWP+HQ5D/iUKS/4hEkf+HRZL/h0OR/4lCkv+LRZT/Th5V/1Yi' +
      'Xf+JRZP/iUOT/4hFkf+HRJH/h0WR/4lFk/+LRZb/jEeW/4pEk/9UIlv/0IfV/8d6y//Kfc//jkWX/45Gl/8VBhP/IisrFwYV' +
      '/4lElf+LRZX/ikWT/4tEk//HgMz/Zytw/5ROmf/Fe8n/gTyL/4dEkf+JQ5P/ikOT/4hDkv+KRJT/ViNe/4VCjP+GP4//iEKR' +
      '/4dDkP+GQo//hkKQ/4ZEkP+HQ5H/UiBa/1QgXP9RIVj/iUaS/4ZCkP+IQ5L/iESS/4dEkv+KRJT/jkiY/45Ilv/Jfc7/gT2H' +
      '/1YmX//HgMr/yIDM/8h/zP+NRZX/Hgcb/yMrLCEJH/+LRZX/iEWS/4pDk/+KRJT/i0WV/2Iqa//FfMn/xnnJ/4RBjf+HQ5D/' +
      'iESR/4lDkv+KQ5L/h0KR/1ciYP/Tidb/y4HP/4hEk/+IQpH/iEKR/4dBkv+JQpP/iEOS/1IgWf9VIVv/VSJb/4ZEkf+HQpH/' +
      'iUOT/4hDkv+KRJP/iUST/41Flv+MRpT/yHrM/8l7zf9kK2z/ajBw/82Izv+MRZT/ikWU/4Q/jP8PBg7/JCotFQcU/4dEkv+H' +
      'RJH/iEOS/4pGlP+LRZX/TCBV/8V7yv/Hfsr/xn7K/8Z6yf/Ifcz/x3rL/8h+zP+LQpP/Th5X/4dEkP/Qh9P/x3nK/4dCkf+J' +
      'RJP/iEOS/4lDlP+HQJD/UiBZ/0seUv94OoX/WiVi/4pElP9dJmT/Rx5M/4ZDkf+KRJT/ikSU/8h7y//Hecz/yH7K/8d+y//I' +
      'gcz/hEKK/1kmYP+KRJP/ikOT/4xFlf8cCBn/JSotHggb/4hFkv+IRJP/ikST/4VBj/9UG1z/jUWW/8V8yf/HfMr/yIDL/8h8' +
      'yv/IgMv/yX7M/8h+y/+APoj/Ux9b/8J4x//Ge8n/x37L/8V3yf/Gfcr/h0GS/4hCkf+JQpL/VCJb/1AfV/93N4L/fDqI/0cc' +
      'TP9GHUz/QxtI/08gVP+IRJP/ikOV/8l6zP/IgMv/x37K/8d9yv/Fdsj/fT6F/1IiWP+JRJP/i0aV/4lFk/8bBxj/JiotGAcW' +
      '/4hFkv+JRJT/jEaW/1wlZv+DP4z/ikKR/4xFlf+MRZX/jkaX/8uAzv/Hesr/x4DK/4hBkP9RHVn/Uh9a/8aAyv/Ge8n/xXrJ' +
      '/8Z9yf/GfMn/ikOV/4hDkv+IQpH/USBY/3k+g/9tMHz/PRZB/0gbS/9hLWv/aS91/0gcTf9CFkj/hkGQ/4xElv/Adsb/xXjJ' +
      '/4g+jv+NRJf/iUOV/4hElP9fJWX/jEWW/4hDkv8UBhH/JygxHQgb/w8BDv+BP43/iUeV/4pFlP9TIVv/jEiX/4lDkv+JQpH/' +
      'iUST/4tFlf+JRJT/0YnT/82Ezf/Ifcr/gD+J/1AfVv9WIV7/wnXI/8V4yf/KhM3/x3zK/8Z7yv+GQZD/jEOW/08iV/9OIlX/' +
      'HAoa/xwKGv8cChr/WCBe/2Qtbv9nLm//VyZa/0YcS/+HQZP/iUST/793xf/Ifcv/iEKR/4dBkf+IQ5P/i0WW/2Mpav+HRZD/' +
      'iEOS/4M/jf8fCRz/IAsg/ygoMSEJH/8UAhH/iEWT/4lFlP+LSJb/UB9W/4dCkf+IRJH/ikWT/4lEk/+HRJL/iESS/4pElP+H' +
      'QpH/h0GQ/4tClP9SIFj/TCBS/8uCzv/Ffsr/iEKR/8V4yf/Igcr/iEKS/4dBkf9XI17//My0//zMtP/7zLT//My0/xwKGv8c' +
      'Chr/HAoa/xwKGv9KHU7/hECO/4VCj/+GRJH/iUST/4lDk/+KRJT/ikSU/4pFlf+JQ5T/VSFc/4ZDj/+KRpX/GQcX/yQOI/8p' +
      'JzMZBxf/NRc4/4lElP+HQ5H/iESS/1kjYP+JRJT/h0WR/4dEkf+IRJH/ikWT/4dDkf+HRJH/iEOS/4hEk/+NRZr/VCFa/1Af' +
      'Vv9TI1z/sWq4/7Nsuf+IQ5L/ikSU/4hFkv+JRZT/i0WW/xwKGv/8y7T//Myz//zLs//8y7P/+8u0//zMtP/8zLT/HAoa/xwK' +
      'Gv+FQZD/h0OS/4hFkv+IRpT/iEOS/4pFk/+KQ5T/h0SQ/4dFkv+FQ47/WCFf/1QhXP91O4L/IAcf/xEFD/8qJTUYBxX/GAcV' +
      '/4tGl/+HQZH/hkGR/4hDkv+GQZD/TB1S/4lEk/+IRZP/h0SR/4dEkf+HQ5H/hkOQ/4hEkv+IRJL/iUST/4dCkv9NH1L/HAoa' +
      '/1wpY/+GQ5H/iEKS/4lEk/+JRJP/ikWU/4dEkf+DQY3/HAoa//vLtP/8zLT//My0//zMtP/7zLX//My0//vLtP/8y7T/HAoa' +
      '/1EdVv+HQpD/iESS/4lEk/+KRpX/f0CM/3k4g/+KRJT/iEOS/4hEk/+KRJT/Sx5T/2oudP8eBx7/GggY/yslOBIHEf+EQJL/' +
      'gz+O/4RCj/+IQZL/hD+P/1QgW/+IRZL/hkOQ/4hEkf+JRJP/h0SS/4ZDkP+HQ5H/h0WR/4dFkP+HQ5D/dDmA/xwKGv8cChr/' +
      'UCRW/4lFlP+IRZL/iESR/4hFkv+JRZL/i0aU/0sdUP8cChr/+8uz//zMtP/8zLT/+8y0//zMtP/7zLT/+8y0//zMtf8cChr/' +
      'RxpM/4lFlP+KRJT/h0SR/4pGlP92OYL/UiBY/4lEk/+JQpP/h0OR/4ZEkP+JRJP/QxlI/yEJH/8YBxX/EQQP/xkGFP8YBxb/' +
      'LCY3GwcY/xYGE/8SBRD/QBtE/1IgWP+FQpD/iEWS/4dFkv+HQ5H/iESR/4hEkv+HQ5H/h0GQ/4hDkf+HRJL/jkiZ/xwKGv8c' +
      'Chr/HAoa/1cnWv+LRpX/iESS/4hFkv+IRJH/iEWS/4tGlf8cChr//My0//zLs//7zLT/+8uz//vMtP/8zbX//My0//zMtP/8' +
      'zLT/HAoa/xwKGv+JRZH/iEOS/4hCkf+JRJT/ezuH/0wdUv9+Qon/h0OR/4hCkf+HRJH/i0SW/4lElP+LRpb/iUWU/4tHlv8w' +
      'ETX/FAUR/y0oNCAIHf9bLGL/ikKV/4hDkv+IRJD/iUWT/4dEkf+IRZL/jEWV/1QiXf+JQ5H/iEKS/4pEk/8cChr/HAoa//zL' +
      's/8cChr/HAoa/04gVv+KRZP/iESR/4lEk/+JRpP/jEeU/xwKGv/7y7P/+suy//zMs//7zLT//Muz//vLtP/8zLT//My0//vM' +
      's//7zLT/HAoa/xwKGv+HQpH/iEOS/4hCkf+JRZT/TR1T/0kcTf9HHUz/hkKR/4dEkv+HQpD/ikSU/4lCkv+NSJf/Hwka/xcF' +
      'F/8uJzMQBRD/MxQ0/4xEl/+GQo7/h0SR/4hFkv+HRZH/iUWS/4lEk/+MR5f/Th9X/4pFk/+IQpH/HAoa/xwKGv/8y7P//Myz' +
      '//vLtP8cChr/HAoa/4hCkP+KQ5P/iUOT/4hEkv+LSJT/HAoa//vMs//8zLP/+8y1//vLs//7y7T//My0//zMtP/8y7T/+8u0' +
      '//zLtP/7ybP/HAoa/xwKGv+HQpH/h0KQ/45Hmf9KHU7/ZS1z/28yfv9BG0b/SBxP/0UaSf9GHE3/GAcW/xUHE/8vJjIgDB3/' +
      'iUaT/4FAjP+HQ5H/h0SR/4dEkf+HRJH/iUOT/4lEk/9mL3H/HAoa/xwKGv8cChr/HAoa/xwKGv/7y7P/+8uz//zLtP/8zLX/' +
      '+8y0/xwKGv8cChr/HAoa/4dBj/+IRZL/ikeT/xwKGv/7zLT/+8y0//zNtf/8zLX//My0//vMs//8zLT/+8yz//zMs//7zLT/' +
      '/My0//vMtf8cChr/HAoa/4hCkv+JRJH/TR9S/2gud/9sL3v/YS1v/0cbS/9GHEr/EwYS/zAiNxgIFv8aCBf/FgcT/w8EDf9N' +
      'JFL/ikaU/4dDkf+GQ5D/iUSU/4hFkv+KRJT/iUOU/41Hlv9ZImL/RBRN/4dEkv+HQpH/WChh/yoQMv+ncJv/tIKn/7R+of+4' +
      'gp//qHKQ/35Oa/9RIFj/h0OR/xwKGv+HQpH/ikaT/xwKGv/7y7P/+8u0//zMtP/8zbT//My0/7KBo/+teaD/r3mh/6x5oP+v' +
      'faD/rneY/3E6dv9mLmv/hkGP/4dBkf+GQZD/kEmd/0geTf9pLnX/ikOX/4NAj/+JRJf/Hwoc/zAVMP8xIjgaBxf/YDFm/2M1' +
      'af9oO3D/h0GQ/4ZCkP+GQpD/i0OW/4RAjv+HQ5H/i0SV/4pFlP9IHE//YCdq/4ZEkP+EQo//ajNz/z0ZQ//8zbX/+8y0/86X' +
      'pv+gWpn/ejqG/3IyfP9+PYj/SBlL/4NCi/8cChr/h0OQ/4xGlP8cChr//Myz//zMtP/8zLT//c20/3U6gP9zN4H/eDWJ/3U9' +
      'h//Diab//My0//zNtv/7zLT/UyRW/4ZAj/+FQY7/h0KR/4RBjv9JHVH/ZC1u/4dBkv+GQZL/hkOS/4tFmf8gCCD/Hgkc/zIi' +
      'PBgHFf9sNnP/iESR/4ZCj/+HQpL/iEGR/4VAj/+FQZH/TB1S/0gcT/9JHU//UyFZ/4VBj/+FQo//h0OR/4lFlP9oLm//SCBP' +
      '//zNtf/7y7P//My0//vMtP/8zbT//My0//vLtP9wMnv/UB9V/xwKGv+IRJD/hkKO/xwKGv/8zLT/+8u0/2syb/9nL3T//Mu0' +
      '//zMtf/8zLX//My0//vMtP/9zbb//M21//zNtf9RJVH/jkGU/xwKGv+GQ5H/h0OR/41Hmv9TH1v/hkGS/4dAk/+HQZL/ikWV' +
      '/2o4cf92QX//EwYR/xsHGf8SBRH/GQgW/zMjOxQGEv+OS5n/j0qY/5FLmv+IQpD/UR1b/1kiZf9fJG3/QxtK/1YmW/+IQ5L/' +
      'hkCQ/4RBjv+IQ5L/HAoa/xIHE/8QCA//Hgkb/xEFEf8YCBb/EQUR/xYGFf8bBxn/EwYS//rMs/9KHU3/HAoa/xwKGv+GQpD/' +
      'HAoa//zLs//8zLT/+8uz//zMtP/8zLX/GQcW/xUGEv8TBhL/EwcS/xoHGP8TBBL/Gwgb/w0GDf/7zLX/HAoa/4ZAkP+IQ5H/' +
      'iEOT/4tEl/9FHEr/eTyF/4lElP+IQ5P/ikSU/4xGl/8/HEH/RR9F/xgGFP8aBxj/NCQ5IQkd/xcHFf8VBhL/IAkc/1ciY/9T' +
      'IV3/XSZq/10pZv+GQZH/ikOV/4pClf+FQ4//h0OT/5ZQpv8aBxf/GAYV/xYFEv8YBhb/GgcX/xgIFv8XBhT/HQcZ/xEFDv8s' +
      'HST/GAYc//zMs/8cChr/HAoa/45Hl/8cChr//My0//3Ntf8YDxL/IBcc/xcFE/8aBhX/GQcW/xcHFf8YBhX/GAYV/xcGFP8Z' +
      'CBb/GgYX/xwKGv+HQpH/ikSS/4xDlv+HQpL/fEKI/0wZUP+GQ5H/gj6L/4tDlf+LRJb/i0OX/49Imf8YBxX/NSc1FQYT/1gk' +
      'Y/9nLXL/fjuJ/4I9jf+BP4z/SR1Q/x8IHP+NRJj/iUSU/49Jn/8eChz/Hwgb/8rEyf/17Oz/HQka/xkIFv8VBhP/7ezt/6Ke' +
      'oP8cCRn/DAQO//vLs//7y7L/HAoa/xwKGv8cChr/HAoa//3NtP8aBxX/GQcU/+no6f/n5ef/GQcW/xsJF/8fDx3/9u/s/yMQ' +
      'Iv8kDiH/Gwca/xwKGv+FQI//kUmb/xwKGv+CPo3/hj+R/4hBlP9NHVT/QhpG/0AXQ/8TBRD/GwgX/xkHFf82JzMdCBn/gkCV' +
      '/4A9jv97Ooj/QhhG/zATL/8ZBxX/FgYT/xwKGv8cChr/jEia//zLtf8eCxn/zcvQ//n1+v8XBhT/GggW/x8JGv/3+Pj/qaWm' +
      '/xoJFf/8zLT/+8y1//zLs//8zLT/HAoa/xwKGv8cChr//M21//zNtf8XBhP/8/Pz//Ly8v8aCBf/GwgX/x8OG//6+fj/IA4c' +
      '//vLtf8dACj/HAoa/4M+jf91O4D/HAoa/xoHF/8+Ez3/QRdD/3U3h/95OYr/FwQY/xYDE/83JjUYBxX/hUGS/4M/kP96O4r/' +
      'czKE/0weVP8ZCBb//My2//vJsv/fpJD/HAoa/4hGl/9+U2X/+8y0//3y6///////IQse/x0JGf8aCBj/GwkZ/x0KGf8dCxn/' +
      '/My1//zLtP/9zbT//M22//zMtf/8zbX/HAoa/xwKGv/7zbT/Igkd/xgHFf8dChv/GwkZ/x8KG/8sEyr////9//vMtv/7zLX/' +
      'Jwgu/4U/jv+HQZD/TyBS/xwKGv9mTkj/FQUT/08gW/98PI7/ezqL/348jv8oDSv/FwcU/zgmNRcIFf+CP43/gkCO/4U/lP9H' +
      'HU3/UCBa//zLs//8y7X/wXFk/8ByZf+9b2P/gz+N/0EXQv/8y7T//fLo//38/f9EJEb/FQQQ/xwJGf8ZBxb/HQoa/x0IGf/8' +
      'zbX//M21//vMtP/8zLT//M22//vMtf/9zLb//My0//zMtP8UCA//GQgW/xcIFf8eChv/OR85/0sqSf///f3/+821//zOt/83' +
      'Fzz/hUGR/4tHlP8cChr/HAoa//rJsf8dBxn/VSJi/04dW/97Oov/hT+X/1EsWf8cChj/OSY1GggW/4NBjf9UIlz/PxlE/xcI' +
      'FP9KHVT//My1//vLtf/cl4T/0YZz/75tYP+IQ5P/QBdC//zLs//8y7X/+/n4/04nU/9FIkf/RSNG/0QjRf9EIkT/OBg8//zM' +
      'tP/8y7T//M21//vNtf/8zLX/+821//vMtP/8y7T//Mu0/0ckSf9DI0X/QyFF/0AgQf9BH0L/RyJK//37+v//zrj/QhxI/1wo' +
      'YP98Poj/HAoa/xwKGv/9zbb/+8u0/xUIDf9aJGX/Igsf/0seUf+AQI//USpW/xwJGf86Jy9OH1n/GAUZ/xkEFf8UBw3/FgcU' +
      '//zMtf/8yrP//Mix/9aKdP/Tj3v/hUGP/4Q/j/9CHEf/+8u0//vMtP/9/Pv/OhU5/0YjR/9GI0f/QR9D//vLtP/8zLT//My0' +
      '//vNtf/8zLT/+8y0//vMtP/7zLT//My0//zMs/9AGUH/RiJG/0AfQv9GIkf//f/9//38+//9zrb//My1/0QfSf8cChr/HAoa' +
      '/xwKGv/8yK///Muz//rJsv8bCBf/EQYP/zpXAxsHGf9dKWn/Hwgf/zsnAyQPIf8hCCD/DQEN/zsrKhUIDf/3yrL/+8uz//vL' +
      's//0vKT/6a6a/7xqX//8yrL//My0//zMtf/8zLX/+8u0//zLs//8zLT/+8y0//vMtP/7zLT//My1//vMtP/7y7P/+8y0//zL' +
      'tP/8zLX//My0//vMtP/8zLT/+8y1//3Ntf/8zLX//My0//zMtP/8zbX//M21//zNtv/8zrf/vW9j/+usmP/xuqT/+8my//zM' +
      'tP/2w6r/GQcX/ztXAhYFFP9DHEX/PCgCFwYV/xMEEv88KyoaCxL/EQcL//nLs//7y7T/+8y2//zIsf/2xKv/FQgM//nNtv/7' +
      'zLb//ain//2io//9pKP//KWk//zMtP/7zLX/+8yz//vLs//7zLT/+8y0//zMtP/7zLP//My1//zMtP/8zLX//c21//zNtP/7' +
      'zLT//My0//2lpf/8mp7//aah//2nqP//1sD/FwkQ//fBp//7zbj/+8u0//rKsv/5y7X/IAcS/xQHDP88VwIZBxb/GQcY/z0s' +
      'KBAECv8dCBr/GQcW/xwHF/8YCBP/Iggc/xQGDP/508D/+8qx//2np//9qKX//Zuc//2jof/7zLP//My0//zLtP/7zLP//Myz' +
      '//zMtP/7y7P/+8yz//vLs//8zLX/+8yz//zMtP/8zLX//M20//vMtP//oqL//Z2f//2kof/9mZn//9rH/xUIDv/yz77/+cWr' +
      '/xsIFv8OBgv/GgcX/xQGEv8+LScWBhX/aTB7/2gtfP9qL3v/Zyt4/08gXP8AAAD//Mu2//zMtv/8y7P/+8y1//zMtP/8zLT/' +
      '/My0//vMs//7zLT/+8y0//vLtP+3aWD/t2lg/7dpYP/9zbX//My0//zMtP/8zbb//M21//zNtf/9zbb//Mu2//3Nt//8zbf/' +
      'GgoZ/yIKHv9LIFz/czeE/3s6jP9kLXP/KQ4v/xwJGf8/LCgSBRD/OxZA/4NBlv9vNIL/aS58/0UfT/95Oov/XSdv/x4JGv/7' +
      '0bv/+8uz//zMtv/7zLT//c20//zMtP/8zbX/+8y0//zNtf/7y7P/+8y0//vMtP/8zLT/+8y0//zMtP/8zLT//My1//vLs//8' +
      'zLX//M22//vLs/9LOTn/EAUP/ykMJ/9bImv/bTJ8/1kmY/95OYr/dTmH/1IlX/8jCyL/QCksGQgX/xkHFv8fCR3/cjyB/3s6' +
      'jP98PI7/dzmJ/3Qzh/9JIVD/dzmK/1UgYf9WI2b/KAsm/xMFD/8iCh3/+8u0//zNtP/8zbX//M22//zNtf/8zbb//My1//zM' +
      'tf/8zbT/+8y0//zLtP/8zLX//M21//zMtf/8y7T//M64//vLs/8gCBv/Hwkb/xsFFf9XJGf/WSFn/3k4jP9DHUT/fTyO/3s6' +
      'jf95OIf/Rx5L/xQCE/9BKi4VBxT/bjt4/309jf9+Po7/fDuM/10qZf9eKmz/JxAo/x0JGv+OZWP/VCJh/1IiYf9SImD/Hwka' +
      '/xYIE/8UBxL//Mu0//zJsf/8zbX/+8yz//zNt//7y7T/+sq0//vMtf/7y7P//M64//zKsf/7zLT/+864/xYHE/8XBxT/ViVl' +
      '/1MhXv9WI2L/WyZo/3Y4iP94OYv/IQoe/4A+kf98PIr/ejuL/3s7jP9uOHj/DwIN/xkHF/8gCh3/QiotGgcX/2Mybv95P4L/' +
      'h0WV/3U7gf9GGkz/FgYU/yELHv94PIr/ejmO/wsAC/+DaGL/g2hk/1AfXf9SH2D/UR9e/xwKGv8cChr/JBMS/8BwZf+8aWD/' +
      'vm1i/71uZP+9bWL/wXRp/xwKGv8cChr/HAoa/1AgXf9QIF3/VB9h/1IgYP9PIVz/YSly/3Q1hv93OYr/eTuN/xQFEf8cBxj/' +
      'USda/4A+j/95OYj/dDKD/2U1cP8mDyb/QyslHAka/xkHFv8YBxX/GAcX/xUFE/8TBhL/dTmI/3g6i/93OYn/PRU+/1AgXf9Q' +
      'IF3/UCBd/1AgXf9QIF3/UCBd/xwKGv8nFRf/u21h/71uZP+6bGH/vG5j/75uYv+9cWX/HAoa/1AgXf9QIF3/UCBd/7SQif9Q' +
      'IF3/UCBd/1IeXv90Nof/NhM5/3o6i/+APJD/GQcW/0NRBSMMIP8aCBj/FQYS/xYGFP8aBxj/RDAgIQoc/3Y6if94Oor/eTqL' +
      '/xsHGf9QIF3/UCBd/1AgXf9QIF3/OBg5/zgYOf84GDn/OBg5/zgYOf/Pi3f/zoh0/9CJdf/Sjnr/OBg5/zgYOf84GDn/OBg5' +
      '/zgYOf9QIF3/UCBd/1AgXf9QIF3/dzmI/x4JHv95OYn/eTiK/x0IGf9FLiMYBxb/HgYe/3c6h/91OIj/dDmI/yAKHv8UBhP/' +
      'bDN7/1AgXf8AAAD/HAoa/zgYOf/ewOD/27ve/97A4P84GDn/6auS/+uvmP/qsJn/r11V/zgYOf/ewOD/27ve/97A4P84GDn/' +
      'HAoa/1AgXf9QIF3/eD2I/xgNGP8ZBxj/MRM2/3Q0hP91NoT/HAkc/0YvBBYFFf8lDCb/JQsq/xkJGv9GNBgcChr/HAoa/xwK' +
      'Gv8cChr/OBg5/zgYOf/bu97/27ve/97A4P84GDn//M23//vMtf/7zLb/+s22/zgYOf/ewOD/79b1/9u73v84GDn/OBg5/1Ag' +
      'Xf9QIF3/HAoa/xwKGv9GTQQRBA//IAog/yUNJv8ZCBf/RzUXAAAA/zgYOf84GDn/27ve/zgYOf/ewOD/3b3f/97A4P84GDn/' +
      'OBg5//bPu//2yLP/OBg5/zgYOf/ewOD/3L/e/97A4P84GDn/27ve/zgYOf84GDn/AAAA/xwKGv9INBkAAAD/OBg5/9u73v/b' +
      'u97/27ve/1MrXv/ewOD/3sHg/92+4P84GDn/OBg5/2taYv8iDyH/OBg5/zgYOf/cvt//3sLg/97A4P84GDn/27ve/9u73v/b' +
      'u97/OBg5/xwKGv8cChr/STQYOBg5/9u73v/bu97/3sDf/9y/3v9HJE//3sDh/9/D4f8sCzX/SCVN/+jM6v8TCxT/6Mzs/+TJ' +
      '6P88Hz//4MXi/9/A4f9MJVP/OBg5/93C4P/PudD/27ve/9u73v84GDn/SjMaOBg5/zgYOf/Zu9z/27ve/96/3//eweH/Uipa' +
      '/+DE4f83ET7/aT5t/29Jef+piq//ZDlp/4JViv9RKVf/Xjhq/0EiR//hxuX/RR9J/+DE4P/dv9//2bja/9u73v/Zu9z/OBg5' +
      '/zgYOf9LMxo4GDn/27ve/9m73P/Zu9z/27ve/97A4P/fxOH/SCNN/9m73P/cvN//38Li/2M7cP/ewOD/3L3e/9u+3v/cvt//' +
      '3sXk/0gjTf/hxuf/3sDh/9u73f/dwt//2bvc/9m73P/bu97/OBg5/0wyHDgYOf84GDn/27ve/9m73P/Zu9z/zq/S/+rP7f/f' +
      'v+D/38Ph/96/4P/ev+D/3b/f/2o/d//gw+L/6M3n/97B4P/ewOD/3b7f/9/B4//cvuD/0LTU/59+pP/bvt7/2bvc/9m73P/b' +
      'u97/OBg5/zgYOf9NMR44GDn/OBg5/9u73v/bu97/2bvc/97B4P/Ttdn/8dXx/97A4P/ewOD/3cDg/97A4P/eweD/aT91/+TJ' +
      '5f9BHkT/3b3f/92/3//eweD/3sHh/97C4v+zlbn/rIyx/92/3//cwN//2bvc/9u73v/bu97/OBg5/zgYOf9OMB8bDRH/OBg5' +
      '/9u73v/bu97/27ve/9u73v/ewOH/y67Q/8Wmyf/cv9//3cHf/97A4P/dwN//3sDg/21Def/cvd7/27zd/9/C4f/ewOD/38Dg' +
      '/9/C4v/cv+D/mHic/7OXuf/dvd//3b/f/9u73v/bu97/27ve/9u73v84GDn/TzAgOBg5/9m73P/Zu9z/27ve/9u73v/Zu9z/' +
      '2bvc/9m73P9hN2T/2bvc/93A3//ev+D/3sDg/97B4P93S4P/38Ph/9y+3v/dwN//3sHg/9/B4P/eweD/3L/f/y4NM//bvd7/' +
      '2bvc/9m73P/Zu9z/27ve/9u73v/Zu9z/2bvc/zgYOf9QLyI4GDn/OBg5/9m73P+WcJ7/lnCe/9m73P/eweH/3sDg/9m73P9L' +
      'Jk3/1rra/93B3//ev+D/3cDg/97A3/9uRHz/4cHi/z4WQP/dv+D/3r/g/97B4P/ewOD/3MDe/y0IMP/Hps3/2bvc/9/E4v/b' +
      'vd7/2bvc/5Zwnv+WcJ7/2bvc/zgYOf84GDn/US4kHAoT/wwECP84GDn/2bvc/9u73v/bu97/3cLh/4tjm/+CWY//poSx/0gl' +
      'S//Yutv/3L/e/92/3//dwN//3sHh/2pAd//jyuP/QR5C/92/4P/dv9//3sHg/97B4P/bv93/LAwu/512pv/cvd//3sHg/9/C' +
      '4f/ev9//27ze//LV8//Zu9z/OBg5/wsDB/8TBAz/Ui0mEgUN/xAGC/8HAgX/OBg5/9u73v84GDn/3b/e/93A4P/cv93/2Lna' +
      '/97D4v84GDn/0a/V/92/3v/Zu9z/3cDf/97B4f9wRX3/27ve/9y/3v/dvt//3sHg/97C4P/Zu9z/3MDf/ycNKf/au93/3sDg' +
      '/92+3/+3m7r/GQEW/xQGEv84GDn/EAUO/zgYOf8UBQz/DgUI/x4NFf9TLSYcCRH/FxAQ//zLs//7zLP/OBg5/2RWbv84GDn/' +
      'OBg5/9y+3//ew9//zKvT/zAVLv/WuNr/3cDf/92/3v/dwOD/3sDf/3VKg//cu93/3cDf/9693v/fweD/3sDf/97C4f/cwN7/' +
      'Jwwk/+TK5P/jxuT/FAcN/zIhHv84GDn/OBg5//zMtP84GDn//Mu1//vKtP8VDw7/EgYK/1QtJhYHDv/8zLP//My2//3Mtf/7' +
      'zLT//Mu0//vLtP84GDn/OBg5/zgYOf84GDn/6Mvs/9y+3v/ewN//3sDg/9/A4P/ev+D/dkqG/+LG4v9HIkn/4MXi/96/3//d' +
      'wOD/3sHg/92/4P+Icor/CAAE/zgYOf84GDn/OBg5/zgYOf/8yrP/+8u0//vMtP/8zbX/GgUX/xcFEv8ZBw//VSwoFwcN/xYI' +
      'Dv/8y7T/+8u0//zNtf/6y7L//M22//vNuP/7y7X/DgYJ/xMGDP8aCBb/7tnx/97C4P/dv+D/3b/f/9/C4f/gwuL/dEmD/+HD' +
      '4f9BHUX/3sHg/9y/3//cwN7/3sDg/97C4P+VfpX/FgcU/xcIFf8WBw7/Jh4b//rMtv/8zbb//M21//zNtf/7zLX//Mu0//vM' +
      'tf8XBw7/AAAA/1YrKSYZLP8WBg3/EwgO//vKsv/8zbX//Myz//zMtf/7zrj/+863//zMtP8PBQn/FAcN/ykgM/8pIDP/KSAz' +
      '/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/yYSIP8lHRr//Mu0' +
      '//vQuv/7z7j//M22//vMtP/8zLb/+8u1/xIFC/8YCA//VykrJhks/yYZLP9RMF7/EgUL/xkJEf/8zbX/+8u0//zLs//7ybH/' +
      'wXRp//7Yw//7x63/FQkO/xkJD/8pIDP/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/' +
      'V1CE/1dQhP9XUIT/V1CE/ykgM/8UBg3/JR4b//vJsf/8zbj/wnpu//zLtP/8zLT/+8u0//rKtP8bBxH/EwYM/1gpKiYZLP9R' +
      'MF7/UTBe/1EwXv8aChL/98u1//vMtf/8y7P//Mu0//vMuP+7aFz/Y1NN/ykgM/8pIDP/KSAz/1dQhP9XUIT/V1CE/1dQhP9X' +
      'UIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP8pIDP/KSAz/ykgM/9gTkb/vm5h//zLtP/7' +
      'y7P/+8u0//zLtP/10cD/EQYL/1koKyYZLP8mGSz/UTBe/1EwXv9RMF7/EwUM/xcLD//31MP//Myz//3Ntv/7yLH/+smz/xsH' +
      'EP8pIDP/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQ' +
      'hP9XUIT/V1CE/1dQhP8pIDP/GwkR//zMt//8yrL//M22//rJsv/008L/DAcH/xwKEf9aKComGSz/UTBe/1EwXv9RMF7/UTBe' +
      '/1EwXv8SBgv/EAIJ//fSwP/2yrX/9867/+67o/8VBw3/KSAz/1dQhP9lXpj/ZV6Y/2VemP9lXpj/ZV6Y/2VemP9lXpj/V1CE' +
      '/1dQhP9XUIT/V1CE/2hglf9oYJX/aGCV/2hglf9oYJX/aGCV/2VemP9XUIT/KSAz/xoJEP/3zbb/99C+//bLtv/3zbr/IgoT' +
      '/xAECv9bKCkmGSz/UTBe/5pqp/+aaqf/mmqn/1EwXv8mGSz/GwgR/xIFC/8VBw3/FQcN/xQGDf8TBgz/KSAz/1dQhP9lXpj/' +
      'ZV6Y/2VemP9lXpj/ZV6Y/2VemP9lXpj/V1CE/1dQhP9XUIT/V1CE/2hglf9oYJX/aGCV/2hglf9oYJX/ZV6Y/2VemP9XUIT/' +
      'KSAz/xUHDv8UBw3/FgcN/xQFDP8UBw3/GwgQ/1woByYZLP9RMF7/UTBe/1EwXv9RMF7/UTBe/yYZLP9cMBsmGSz/UTBe/1Ew' +
      'Xv9RMF7/gVCS/ykgM/9XUIT/RDtr/2VemP9lXpj/ZV6Y/2VemP9lXpj/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/aGCV/2hg' +
      'lf9oYJX/aGCV/2hglf9EO2v/V1CE/ykgM/9cTAEpIDP/XSgHJhks/1EwXv+RY57/kWOe/5Fjnv9RMF7/Jhks/10wHCYZLP9R' +
      'MF7/UTBe/1EwXv8pIDP/KSAz/1dQhP9EO2v/ZV6Y/2VemP9lXpj/ZV6Y/2VemP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9o' +
      'YJX/aGCV/2hglf9oYJX/aGCV/0Q7a/9XUIT/KSAz/ykgM/9eKAcmGSz/UTBe/1EwXv9RMF7/UTBe/1EwXv8mGSz/XjEbJhks' +
      '/1EwXv9RMF7/KSAz/ykgM/9XUIT/RDtr/3pyqv9lXpj/ZV6Y/2VemP9XUIT/V1CE/ykgM/8pIDP/KSAz/ykgM/9XUIT/V1CE' +
      '/2hglf9oYJX/aGCV/2hglf9EO2v/V1CE/ykgM/8pIDP/XykFJhks/1EwXv9RMF7/UTBe/yYZLP9fMg0mGSz/Jhks/ykgM/8p' +
      'IDP/V1CE/0Q7a/96cqr/ZV6Y/2VemP9lXpj/V1CE/1dQhP8pIDP/X0ELKSAz/1dQhP9XUIT/aGCV/2hglf9oYJX/enKq/0Q7' +
      'a/9XUIT/KSAz/ykgM/9gKQUmGSz/UTBe/4BQj/9RMF7/Jhks/2AzDCkgM/8pIDP/V1CE/1dQhP9EO2v/ZV6Y/2VemP9lXpj/' +
      'ZV6Y/1dQhP9XUIT/KSAz/2BBDBMHDP8pIDP/V1CE/2hglf9oYJX/aGCV/3pyqv9EO2v/V1CE/1dQhP8pIDP/KSAz/2EpBSYZ' +
      'LP9RMF7/gFCP/1EwXv8mGSz/YTMMKSAz/1dQhP9XUIT/V1CE/0Q7a/9lXpj/ZV6Y/2VemP9XUIT/V1CE/ykgM/8WBw3/YUEM' +
      'FggP/ykgM/9XUIT/V1CE/2hglf9oYJX/aGCV/0Q7a/9XUIT/V1CE/1dQhP8pIDP/YikFJhks/1EwXv+AUI//UTBe/yYZLP9i' +
      'MwwpIDP/V1CE/1dQhP9lXpj/RDtr/2VemP9lXpj/ZV6Y/1dQhP9XUIT/KSAz/xQGDP9iQQwTBg3/KSAz/1dQhP9XUIT/aGCV' +
      '/2hglf9oYJX/RDtr/2VemP9XUIT/V1CE/ykgM/9jKQUmGSz/UTBe/4BQj/9RMF7/Jhks/2MzDCkgM/9XUIT/ZV6Y/2VemP9E' +
      'O2v/ZV6Y/2VemP9lXpj/V1CE/1dQhP8pIDP/GgkR/2NBDBsIEv8pIDP/V1CE/1dQhP9oYJX/aGCV/2hglf9EO2v/ZV6Y/2hg' +
      'lf9XUIT/KSAz/2QpBSYZLP9RMF7/gFCP/1EwXv8mGSz/ZDMLKSAz/1dQhP9lXpj/ZV6Y/0Q7a/9lXpj/ZV6Y/2VemP9XUIT/' +
      'V1CE/ykgM/9kQgspIDP/V1CE/1dQhP9oYJX/aGCV/2hglf9EO2v/ZV6Y/2hglf9XUIT/KSAz/2UpBSYZLP9RMF7/gFCP/1Ew' +
      'Xv8mGSz/ZTMLKSAz/1dQhP9lXpj/ZV6Y/0Q7a/9lXpj/ZV6Y/2VemP9XUIT/V1CE/ykgM/9lQgspIDP/V1CE/1dQhP9XUIT/' +
      'aGCV/2hglf9EO2v/ZV6Y/2hglf9XUIT/KSAz/2YpBSYZLP9RMF7/gFCP/1EwXv8mGSz/ZjMLKSAz/1dQhP9lXpj/ZV6Y/2Ve' +
      'mP9lXpj/ZV6Y/2VemP9XUIT/V1CE/ykgM/9mQgspIDP/V1CE/1dQhP9XUIT/aGCV/2hglf9oYJX/aGCV/2hglf9XUIT/KSAz' +
      '/2cpBSYZLP9RMF7/gFCP/1EwXv8mGSz/ZzMLKSAz/1dQhP9EO2T/RDtk/0Q7ZP9lXpj/ZV6Y/2VemP9XUIT/V1CE/ykgM/9n' +
      'QgspIDP/V1CE/1dQhP9XUIT/aGCV/2VemP9EO2T/RDtk/0Q7ZP9XUIT/KSAz/2gpBSYZLP9RMF7/gFCP/1EwXv8mGSz/aDML' +
      'KSAz/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/KSAz/yMZLv9oQgspIDP/KSAz/1dQhP9XUIT/V1CE/1dQhP9X' +
      'UIT/V1CE/1dQhP9XUIT/KSAz/2kpBSYZLP9RMF7/gFCP/1EwXv8mGSz/aTIMIxku/ykgM/9XUIT/V1CE/1dQhP9XUIT/V1CE' +
      '/1dQhP9XUIT/V1CE/ykgM/8jGS7/aUIMIxku/ykgM/9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/ykgM/8jGS7/' +
      'aikFJhks/1EwXv+AUI//UTBe/yYZLP9qMQ0jGS7/YkZp/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykg' +
      'M/8jGS7/akINIxku/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/9iRmn/Ixku/2spBSYZLP9RMF7/' +
      'gFCP/1EwXv8mGSz/azAOIxku/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/STRQ/0k0UP8zJj7/MyY+/yMZLv9r' +
      'Qg4jGS7/MyY+/zMmPv9JNFD/STRQ/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/Ixku/2wpBSYZLP9RMF7/gFCP' +
      '/1EwXv8mGSz/bDAOIxku/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv9JNFD/STRQ/yMZLv9sQg4j' +
      'GS7/STRQ/0k0UP8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/Ixku/20pBSYZLP9RMF7/gFCP/1Ew' +
      'Xv8mGSz/bTAOIxku/3BVd/9wVXf/cFV3/3BVd/9wVXf/cFV3/3BVd/9wVXf/STRQ/0k0UP9JNFD/STRQ/yMZLv9tQg4jGS7/' +
      'STRQ/0k0UP9JNFD/STRQ/3BVd/9wVXf/cFV3/3BVd/9wVXf/cFV3/3BVd/9wVXf/Ixku/24pBSYZLP9RMF7/UTBe/1EwXv8m' +
      'GSz/bjAOIxku/0k0UP9JNFD/STRQ/0k0UP9JNFD/STRQ/0k0UP9JNFD/STRQ/0k0UP9JNFD/Ixku/yMZLv9uQg4jGS7/Ixku' +
      '/0k0UP9JNFD/STRQ/0k0UP9JNFD/STRQ/0k0UP9JNFD/STRQ/0k0UP9JNFD/Ixku/28oByYZLP8mGSz/oXKt/6Fyrf+hcq3/' +
      'UTBe/yYZLP9vMQwjGS7/Ixku/yMZLv8jGS7/Ixku/yMZLv8jGS7/Ixku/yMZLv8jGS7/Ixku/yMZLv9vQwwjGS7/Ixku/yMZ' +
      'Lv8jGS7/Ixku/yMZLv8jGS7/Ixku/yMZLv8jGS7/Ixku/yMZLv9wKQZRMF7/UTBe/1EwXv9RMF7/UTBe/yYZLP9xKQYmGSz/' +
      'Jhks/yYZLP8mGSz/Jhks/yYZLP8=' },
    PL: { name: "創新者", pixels:
      'CF8DKCQb/ygkG/8oJBv/CV4FKCQb///tnf/wxGX/tYE2/ygkG/8KXQcoJBv/8MRl///tnf/wxGX/8MRl/7WBNv8oJBv/C10H' +
      'KCQb//DEZf/wxGX/8MRl//DEZf+1gTb/KCQb/wxTESgkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8o' +
      'JBv/tYE2//DEZf/wxGX/tYE2/7WBNv8oJBv/DVATKCQb/ygkG/8oJBv/eJpd/3iaXf94ml3/eJpd/0VoPf9FaD3/RWg9/0Vo' +
      'Pf9FaD3/RWg9/ygkG/8oJBv/tYE2/7WBNv+1gTb/KCQb/w5MGCgkG/94ml3/eJpd/3iaXf94ml3/eJpd/3iaXf94ml3/eJpd' +
      '/0VoPf9FaD3/eJpd/3iaXf94ml3/eJpd/6rAeP94ml3/eJpd/3iaXf8oJBv/KCQb/ygkG/8oJBv/KCQb/w9KHCgkG/94ml3/' +
      'eJpd/3iaXf94ml3/eJpd/3iaXf94ml3/eJpd/0VoPf9FaD3/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/' +
      'qsB4/05wP/94ml3/eJpd/3iaXf94ml3/KCQb/ygkG/8QSR4oJBv/eJpd/3iaXf94ml3/eJpd/3iaXf94ml3/eJpd/3iaXf9F' +
      'aD3/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP9OcD//qsB4/6rAeP94ml3/eJpd/3iaXf94' +
      'ml3/eJpd/ygkG/8RRyIoJBv/eJpd/3iaXf94ml3/8+XH/3iaXf94ml3/eJpd/3iaXf94ml3/RWg9/6rAeP+qwHj/qsB4/6rA' +
      'eP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/TnA//6rAeP+qwHj/qsB4/6rAeP9NcD3/lK1p/3iaXf94ml3/eJpd/ygk' +
      'G/8oJBv/EkYkKCQb/3iaXf/z5cf/eJpd/3iaXf/z5cf/eJpd/3iaXf/z5cf/eJpd/0VoPf+qwHj/qsB4/6rAeP+qwHj/qsB4' +
      '/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/05wP/+qwHj/qsB4/6rAeP+qwHj/qsB4/01wPf+UrWn/lK1p/5Staf94ml3/eJpd' +
      '/3iaXf8oJBv/E0UmKCQb/3iaXf94ml3/8+XH//Plx/94ml3/8+XH/3iaXf/z5cf/8+XH/0VoPf+qwHj/qsB4/6rAeP+qwHj/' +
      'qsB4//Plx/+qwHj/qsB4/6rAeP+qwHj/qsB4/05wP/+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/TXA9/5Staf+UrWn/' +
      'lK1p/5Staf94ml3/eJpd/ygkG/8URCgoJBv/eJpd/3iaXf94ml3/eJpd//Plx//z5cf/8+XH//Plx//z5cf/RWg9/6rAeP+q' +
      'wHj/qsB4//Plx/+qwHj/qsB4//Plx/+qwHj/qsB4//Plx/+qwHj/qsB4/05wP/+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+q' +
      'wHj/TXA9/5Staf+UrWn/lK1p/5Staf+UrWn/eJpd/3iaXf8oJBv/FUMqKCQb/3iaXf94ml3/eJpd/3iaXf94ml3/eJpd/3ia' +
      'Xf/z5cf/eJpd/0VoPf+qwHj/qsB4/6rAeP+qwHj/8+XH//Plx/+qwHj/8+XH/6rAeP/z5cf/8+XH/6rAeP9OcD//qsB4/6rA' +
      'eP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/TXA9/5Staf+UrWn/lK1p/5Staf+UrWn/eJpd/3iaXf8oJBv/FkMrKCQb' +
      '/3iaXf94ml3/eJpd/3iaXf94ml3/eJpd/3iaXf/z5cf/eJpd/0VoPf+qwHj/qsB4/6rAeP+qwHj/qsB4//Plx//z5cf/8+XH' +
      '//Plx//z5cf/qsB4/6rAeP9OcD//qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/TXA9/5Staf+UrWn/lK1p' +
      '/5Staf+UrWn/lK1p/3iaXf94ml3/KCQb/xdCLSgkG//wxGX/8+XH//Plx//z5cf/8+XH/3iaXf94ml3/eJpd//Plx/9FaD3/' +
      'qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP/z5cf/qsB4/6rAeP+qwHj/TnA//6rAeP+qwHj/qsB4/6rAeP+qwHj/' +
      'qsB4//Plx/+qwHj/qsB4/6rAeP9NcD3/lK1p/5Staf+UrWn/lK1p/5Staf+UrWn/lK1p/3iaXf94ml3/KCQb/xhCLfDEZf/w' +
      'xGX/KCQb//Plx//z5cf/5M+e//Plx//z5cf/8+XH/3iaXf9FaD3/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP/z' +
      '5cf/qsB4/6rAeP+qwHj/TnA//6rAeP+qwHj/qsB4//Plx/+qwHj/qsB4//Plx/+qwHj/qsB4//Plx/9NcD3/lK1p/5Staf+U' +
      'rWn/lK1p/5Staf+UrWn/lK1p/5Staf94ml3/KCQb/xlCLigkG/8oJBv/KCQb/0NdNv9DXTb/Q102/+TPnv/kz57/8+XH//Pl' +
      'x/94ml3/eJpd//Plx//z5cf/8+XH//Plx/94ml3/eJpd/6rAeP/z5cf/qsB4/6rAeP9OcD//qsB4/6rAeP+qwHj/qsB4//Pl' +
      'x//z5cf/qsB4//Plx/+qwHj/8+XH//Plx/+qwHj/TXA9/5Staf+UrWn/lK1p/5Staf+UrWn/lK1p/5Staf94ml3/eJpd/ygk' +
      'G/8aOzUXHxX/Fx8V/xcfFf8XHxX/Fx8V/xcfFf8XHxX/Fx8V/xcfFf8XHxX/i5Zr/0NdNv9DXTb/Q102/0NdNv/z5cf/8+XH' +
      '//DEZf/z5cf/8+XH//Plx//z5cf/8+XH//Plx//z5cf/8+XH//Plx/+qwHj/qsB4/05wP/+qwHj/qsB4/6rAeP+qwHj/qsB4' +
      '//Plx//z5cf/8+XH//Plx//z5cf/qsB4/6rAeP9NcD3/lK1p/5Staf+UrWn/lK1p/5Staf+UrWn/lK1p/5Staf94ml3/KCQb' +
      '/xs5OBcfFf8XHxX/Q1wv/0VhMP9CWy7/Fx8V/xcfFf8XHxX/Fx8V/z1WK/8/WSv/RWMx/xcfFf8XHxX/i5Zr/4uWa/9DXTb/' +
      'Q102//DEZf/wxGX/KCQb/0NdNv9DXTb/Q102/0NdNv9DXTb/3sqa//Plx//z5cf/8+XH/05wP/+qwHj/qsB4/6rAeP+qwHj/' +
      'qsB4/6rAeP+qwHj/qsB4//Plx/+qwHj/qsB4/6rAeP+qwHj/TXA9/5Staf+UrWn/lK1p/5Staf+UrWn/lK1p/5Staf+UrWn/' +
      'eJpd/3iaXf8oJBv/HDc6Fx8V/xcfFf9CWyz/Vnc8/1V1PP9VdTv/WHk8/0tpMv9NbDb/SWsz/0tsNf9DYjD/RWQw/1FyOf9Q' +
      'cDf/THA2/xcfFf8XHxX/i5Zr/0NdNv9DXTb/KCQb/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/ypIMf/eypr/3sqa//Plx//z' +
      '5cf/eJpd/3iaXf/z5cf/eJpd/6rAeP+qwHj/qsB4/6rAeP/z5cf/qsB4/6rAeP+qwHj/qsB4/01wPf+UrWn/lK1p/5Staf+U' +
      'rWn/lK1p//Plx/+UrWn/lK1p/5Staf94ml3/KCQb/x01PRcfFf8XHxX/XIND/1p8P/9Xdz7/OFMp/yM4G/8lOx3/KkMh/1Nw' +
      'OP9QbjX/SGcz/0toNP9QcTn/UHE4/yU8Hv8kOx3/JkEf/1NzPf9Tdzv/Fx8V/xcfFf9DXTb/Q102/0NdNv9DXTb/Q102/0Nd' +
      'Nv9DXTb/Kkgx/0NdNv9DXTb/Q102//Plx//wxGX/8+XH//Plx//z5cf/8+XH//Plx//z5cf/8+XH/6rAeP/z5cf/qsB4/6rA' +
      'eP+qwHj/qsB4/01wPf+UrWn/lK1p//Plx/+UrWn/lK1p//Plx/+UrWn/lK1p//Plx/94ml3/eJpd/ygkG/8eND4XHxX/Fx8V' +
      '/1N0Of9XeDz/VXU9/yc/H/9HZjH/Y4VE/2SGQ/8XLRL/Gy8V/0trNP9GYzP/R2Qz/yU+Hf8jOBv/W3w//2OJRP9ih0X/KD4g' +
      '/1t6P/9Qcjr/Fx8V/xcfFf9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv8qSDH/Q102/0NdNv9DXTb/8MRl//DEZf8oJBv/Q102' +
      '/0NdNv9DXTb/Q102//Plx//z5cf/8+XH/6rAeP+qwHj/qsB4/6rAeP+qwHj/TXA9/5Staf+UrWn/8+XH//Plx/+UrWn/8+XH' +
      '/5Staf/z5cf/8+XH/5Staf94ml3/KCQb/x8wQigkG/8oJBv/KCQb/ygkG/8oJBv/Vnc7/1l5P/8nQR//YII//2SGRP9kh0X/' +
      'aI1H/2aIRf9lh0X/ZIlE/199Qv8ySib/KkMh/2GCQv9igkL/YoRC/2OHQ/9jhkb/ZopF/2KHRP8qQx3/WXw//xcfFf8XHxX/' +
      'Fx8V/0NdNv9DXTb/Q102/ypIMf9DXTb/Q102/0NdNv9DXTb/Q102/ygkG/9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv8qSDH/' +
      '3sqa//Plx//z5cf/qsB4/6rAeP+qwHj/TXA9/5Staf+UrWn/lK1p//Plx//z5cf/8+XH//Plx//z5cf/lK1p/5Staf94ml3/' +
      'KCQb/yAwQygkG//wxGX/8MRl//DEZf8oJBv/WHg//y1FIv9kh0X/ZIZE/2KDQ/9nikT/UG43/1J0Nv9PbzX/Smkz/16CQf8p' +
      'Qh//LUQi/1V1Of9OcDX/UnQ3/09vNv9be0D/ZIdF/2WKRP9kiEX/Lkgj/1t8Qf9ZfD//Fx8V/xcfFf9DXTb/Q102/ypIMf9D' +
      'XTb/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv8qSDH/Q102/97Kmv/z5cf/8+XH/6rAeP+q' +
      'wHj/TXA9/5Staf+UrWn/lK1p/5Staf+UrWn/8+XH/5Staf+UrWn/lK1p/5Staf94ml3/eJpd/ygkG/8hLUYoJBv/8MRl/ygk' +
      'G/+4hzb/8MRl//DEZf/wxGX/uIc2/ygkG//wxGX/KCQb/2OFQ/9ojkb/TGk0/2OFQ/9hhEL/Y4VD/zFPJv8sSB//LEYh/1d3' +
      'PP8jOhr/ZIZI/2aKRv9liEf/T3E3/1FxNv9liUX/ZIhE/2SJRf8nPRz/Vnc9/xcfFf8XHxX/i5Zr/ypIMf9DXTb/Q102/0Nd' +
      'Nv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Kkgx/0NdNv/eypr/8+XH//Plx/+qwHj/qsB4/01w' +
      'Pf+UrWn/lK1p/5Staf+UrWn/lK1p//Plx/+UrWn/lK1p/5Staf+UrWn/lK1p/3iaXf8oJBv/Ii1G8MRl//DEZf+4hzb/uIc2' +
      '//DEZf/wxGX/8MRl/7iHNv/wxGX/8MRl/ygkG/9Tczj/ZYhD/2OHRP9ihEL/Y4ZD/2OERP9lh0T/YYNC/zFMIv9EYS//ZIdG' +
      '/2aIRv9lh0b/Z4xG/2WIRv9ojUb/YoVF/2eJR/9giEH/w+CO/yc/HP9aez//Fx8V/xcfFf8qSDH/i5Zr/4uWa/9DXTb/Q102' +
      '/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/ypIMf9DXTb/Q102/97Kmv/z5cf/8+XH//DEZf/z5cf/8+XH' +
      '//Plx//z5cf/8+XH/5Staf/z5cf/lK1p/5Staf+UrWn/lK1p/5Staf94ml3/KCQb/yMtRigkG/+4hzb///Ck///wpP/wxGX/' +
      '8MRl//DEZf/wxGX/8MRl/7iHNv8oJBv/ZYhE/2KFQ/9kiET/YoVC/1+CQf8aMBT/FycR/2iMRv9jhkX/ZIVF/0VkNf8XJxH/' +
      'HjIW/2KERf9mikX/ZIdF/2OIRf9fg0L/v9yG/8LfjP+10oD/HjUZ/1+BQf8XHxX/Fx8V/4uWa/+Llmv/i5Zr/4uWa/9DXTb/' +
      'Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv8qSDH/Q102/0NdNv9DXTb/8+XH//DEZf/wxGX/KCQb//Plx//z5cf/' +
      '8+XH//Plx//z5cf/lK1p/5Staf+UrWn/lK1p/5Staf+UrWn/eJpd/ygkG/8kK0goJBv/KCQb/7iHNv//8KT/8MRl//DEZf9H' +
      'ZzT/XHxA/yA1GP/wxGX/8MRl/7iHNv+4hzb/KCQb/ygkG/9ihUX/Y4lD/xoxFf8gNRj/HzQY/xoxFP9fhET/X4FC/x80F/8f' +
      'Nhj/HzEW/22PSf9mh0b/V3s9/7/diP/E4ZD/XoRA/7/ehP/D3o7/HzYZ/09wOP8XHxX/Fx8V/4uWa/+Llmv/i5Zr/4uWa/+L' +
      'lmv/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv8qSDH/Q102/0NdNv9DXTb/Q102/0NdNv8oJBv/Q102/0NdNv9D' +
      'XTb/Q102/ypIMf/z5cf/8+XH//Plx/+UrWn/lK1p/5Staf+UrWn/eJpd/ygkG/8lK0goJBv/8MRl//DEZf/wxGX/8MRl/2SG' +
      'RP9khkT/Fx8V/yA1GP9kh0T/8MRl//DEZf/wxGX/8MRl/ygkG//A3Ir/FisV//zMtP/8zLT/+8uz//zMtP9eekL/HS8V//vM' +
      'tP/8zLX//M20/xkoEf/B3of/sMp8/8Hdif/C4I3/utiC/2OHQv9liUT/Fx8V/x00F/9Obzb/Fx8V/4uWa/+Llmv/i5Zr/4uW' +
      'a/+Llmv/i5Zr/4uWa/+Llmv/i5Zr/4uWa/9DXTb/Q102/0NdNv8qSDH/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0Nd' +
      'Nv9DXTb/Q102/ypIMf9DXTb/8+XH//Plx//z5cf/8+XH//Plx/+UrWn/eJpd/ygkG/8mK0goJBv/8MRl//DEZf/wxGX/8MRl' +
      '/2SGRP9khkT/Fx8V/2SGRP9hgkP/8MRl//DEZf/wxGX/8MRl/ygkG//C3Y3/HS8W//vLs//8zLT//My0//zMtP/8zLT/+821' +
      '//vMtP/7zLT//c21/yA1GP/D3JD/vNmF/2yNSP9ni0b/ZolH/yA1GP9ihUL/Fx8V/2iJQ/9Udz3/Fx8V/xcfFf8oJBv/KCQb' +
      '/ygkG/8oJBv/KCQb/ygkG/+Llmv/i5Zr/4uWa/+Llmv/Q102/0NdNv8qSDH/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102' +
      '/0NdNv9DXTb/Q102/ypIMf9DXTb/Q102/0NdNv94ml3/8+XH//Plx//z5cf/eJpd/ygkG/8nKygoJBv/8MRl//DEZf/wxGX/' +
      '8MRl/1h4Pf8gNRj/IDUY/2SGRP9XcT//8MRl//DEZf/wxGX/8MRl/ygkG/9ihUX/+82z//vMs//8zLP//cyz//vMtP/8zbX/' +
      '+8yz//zLtP/8zLT//My0//vMtf9HYTX/ZopE/1J0OP9nh0X/Z4pG/yA1GP9ni0X/ZIhD/2WJRf8fNBb/SWkz/xcfFf8XHxX/' +
      'J1ccKCQb/ygkG/8oJBv/i5Zr/4uWa/+Llmv/i5Zr/ypIMf9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv9D' +
      'XTb/Q102/ypIMf9DXTb/Q102/0NdNv9DXTb/8+XH//Plx//wxGX/KCQb/ygrKSgkG/8oJBv/uIc2/7iHNv/wxGX/8MRl/yA1' +
      'GP9khkT/ZIZE//DEZf/wxGX/uIc2/7iHNv8oJBv/KCQb/x44Gf/7zLT//My0//vLs//9zLT/+8u0//vLs//8zLT//My0//zM' +
      'tP/7zLT//My0/yA1GP9niUf/bJFJ/2SEQ/9kiEX/IDUY/yA1GP9liET/ZIZE/x0yFv9KajP/FwgN/xcfFf8XHxX/KFccMyQZ' +
      '/7iEYP8oJBv/i5Zr/4uWa/+Llmv/i5Zr/ypIMf9DXTb/Q102/0NdNv+Llmv/i5Zr/4uWa/+Llmv/i5Zr/4uWa/9DXTb/Q102' +
      '/ypIMf9DXTb/Q102/0NdNv9DXTb/Q102//DEZf/wxGX/KCQb/yksKBcfFf8oJBv/8MRl//DEZf/wxGX/8MRl//DEZf/wxGX/' +
      '8MRl//DEZf/wxGX/KCQb/2qMSf9oi0j/HTga//3Ntf/8zLP//My0//vLs//7zLT/+8yz//zMtP/8y7T//Myz//zLs//8y7P/' +
      'IDUY/2SJRP9miEX/NE0m/2WHRP9jhkX/IDUY/2iLRv8XHxX/bI5L/0ljMf9khkT/Fx8V/xcfFf8pVhwzJBn/MyQZ/7iEYP9/' +
      'UTf/KCQb/4uWa/+Llmv/i5Zr/ypIMf+Llmv/i5Zr/4uWa/+Llmv/i5Zr/4uWa/+Llmv/i5Zr/4uWa/+Llmv/i5Zr/ypIMf9D' +
      'XTb/Q102/0NdNv9DXTb/Q102/0NdNv8oJBv/KiwoFx8V//DEZf/wxGX/uIc2/7iHNv/wxGX/8MRl//DEZf+4hzb/8MRl//DE' +
      'Zf8oJBv/aYxI/yA1GP/7y7P/+8uz//zMs//8zLT//My0//zMtP/8zLb//My0//vLtP/8zLT//My0//zMtP8gNRj/JTUa/2aL' +
      'Rv8pPx7/ZopF/2aKRf8gNRj/IDUY/2aJRv9Rcjj/JTwb/2SGRP8sPSD/Fx8V/ypWHDMkGf+4hGD/f1E3/zMkGf8oJBv/i5Zr' +
      '/4uWa//wxGX/Kkgx/4uWa/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/4uWa/+Llmv/i5Zr/ypIMf+Llmv/i5Zr' +
      '/4uWa/+Llmv/i5Zr/ygkG/8rKyoXHxX/Fx8V/ygkG/8oJBv/KCQb/7iHNv/wxGX/8MRl//DEZf+4hzb/KCQb/ygkG/8oJBv/' +
      'Z4tI/yA1GP/8zLX//My0//vMtP/8y7T/+8uz//zMtP/8zLT/+8uz//vLs//8zLT//My0//vMtP/8zLT/IDUY/2WIRv8mPB7/' +
      'a49K/2aKRv9kh0b/IDUY/2eHRv9HZjT/HjIX/0dmNP8sPSD/Fx8V/xcfFf8rVgQzJBn/uIRg/39RN/8zJBn/K1sFKCQb//DE' +
      'Zf/wxGX/KCQb/ygkG/8raAkoJBv/i5Zr/4uWa/8qSDH/8MRl/4uWa/+Llmv/i5Zr/0NdNv8sKyoXHxX/Fx8V/ygkG//z5cf/' +
      '8+XH/ygkG//wxGX/8MRl//DEZf8oJBv/ZYhE/1l6Pv9cd0H/IDUY/yA1GP/8zLT//M20//zLs//8zLP/+8uz//zLtP/8zLT/' +
      '/My0//zLs//7zLT/+8uz//vMtP/8zbX//My0/y5GIv9ig0f/Ijoa/2WJRP9liEX/IDUY/xcfFf9HZjT/IDQY/0dmNP8sPSD/' +
      'Fx8V/xcfFf8sVgQzJBn/uIRg/39RN/8zJBn/LF0CKCQb/ygkG/8saQgoJBv/KCQb//DEZf/wxGX/KCQb/ygkG/8oJBv/KCQb' +
      '/y0rLxcfFf8oJBv/8+XH//Plx//z5cf/KCQb/ygkG/8oJBv/KCQb/ygkG/9niUb/Iz4c/yA1GP8gNRj/+8y1//vMtP/8zLT/' +
      '/My1//zMtf/7zLP/+8uz//vMs//7y7P/+suy//zMs//7zLT//Muz//vLtP/8zLT/ITAX/2iJSP8rRCH/aY1J/2WKRP9kikb/' +
      'Fx8V/0dmNP8fMhj/R2Y0/yw9IP8XHxX/Fx8V/zMkGf/wxGX/8MRl/39RN/8zJBn/LWwBKCQb/y4rLygkG//z5cf/8+XH//Pl' +
      'x//z5cf/uaWA//Plx/8oJBv/aIxG/2iMSf8eNBr/IDUY/yA1GP8pOxv//My1//zMtP/8zLX//My1//zLtP/7y7P//My0//vL' +
      's//7zLP//Myz//vMtf/7y7P/+8u0//zMtP/8zLT//Mu0/y9BIP9hg0X/HDAX/2qNSf9nikb/GywT/0dmNP8hNRj/R2Y0/yw9' +
      'IP8XHxX/Fx8V/zMkGf+4hGD/f1E3//DEZf/wxGX/LyovKCQb//Plx//z5cf/8+XH/ygkG/+5pYD/8+XH//Plx/8oJBv/Z4tJ' +
      '/yA9Gf8gNRj/IDUY//zLtP9TdD3/UHE7/1R5Pv9Tcz3/UnE+//zMtP/7y7P/+8uy//zMtP/7zLT/+8y0//zNtf+nrYb/UnE9' +
      '/1Z5P/9XfED/UXE///zMs/8gNRj/IDUY/yA1GP9mikf/aY9H/xkrEv8gMxj/R2Y0/xctEv8XHxX/Fx8V/zMkGf+4hGD/f1E3' +
      '/zMkGf8wKy4oJBv/8+XH/ygkG//z5cf/uaWA//Plx//z5cf/KCQb/zhUJv8gNRj/IDUY//zMtP/7y7P/+8u0//zMtf/8zLX/' +
      '/Mu0//vMtP/7yrL//Muy//vLs//7y7P/+8uz//vLtP/8zLT//M20//zMtP/8zLT//My1//zMtP/7y7T//M21//zNtf8gNRj/' +
      'IDUY/2WGSP9ghET/Gy4V/yw9IP8XLRL/Fx8V/xcfFf8zJBn/uIRg/39RN/8zJBn/MSstKCQb/ygkG/8oJBv/8+XH//Plx//z' +
      '5cf/KCQb/xwyFP9efUH/IDUY//vMtP8wQiP/+8u0//vMtP/7zLT//My0//vMs//7y7P/+8u0//zLs//8zLT//Muz//zMs//8' +
      'zLT//My0//3NtP/8zbX//My1//vMtP/7y7T//My0//zMtP/8zbb/JD8c/2eNSP8bLRX/ZYdF/0VkMP8XLRL/Fy0S/xcfFf8z' +
      'JBn/MyQZ/7iEYP8zJBn/MiwsFx8V/yw9IP/z5cf/8+XH//Plx/8oJBv/Jz8e/2mJSv9Qajf/HhcR/xkOC/8cEAv/GxAL/x8S' +
      'Df8SDAj///bj//vLtP/8y7P/+8yz//zMs//7y7P//My0//vLtP/8zLT/+8y0//zLtP8YDQz/FgwJ/xwSDP8bEQz/GxAN/xcO' +
      'C/9pikD/ZopH/yxFI/8fNRf/LD0g/xctEv8sPSD/Fx8V/zMkGf+4hGD/f1E3/zMkGf8zLCwXHxX/Fx8V/ygkG/8oJBv/KCQb' +
      '/ygkG/8gNRj/IDUY/xkPDP8eEA7/HhYR/xQnD/8ZLRb/2+Hc/zVQN/8cEg7/YEo7//vLtP/8y7T/+8y0//zMs//8y7P//My0' +
      '//vLs//8zLT/FQ0J/yEuFv/Z3dn/wMbB/xIkEP8xMSX/HxIO/xsPC/8eEw//IDUY/0dmNP8fORn/GSoU/xcfFf8XHxX/MyQZ' +
      '/7iEYP9/UTf/MyQZ/zQsLBcfFf8XHxX/Fx8V/0dmNP8gNRj/IDUY/yA1GP/8zbX/HB8R/77Btv+3uK//GjMW/yI6Hv/8+/3/' +
      'OU43/x01G/8cEg3//Myz//zLs//7y7T/+8yz//zMtP/8zLT//c21/yYVDv8SIA7/GDEX//z9/P/Z3dn/FzIW/x8yG/+vr6X/' +
      'HBEM//zNtv/7y7X/+8y1/0dmNP8XHxX/Fx8V/xcfFf8zJBn/uIRg/39RN/8zJBn/NSwrGgkR/xcfFf8XHxX/LD0g/2SGRP/8' +
      'zLX//My1//zMtf8fJBX///////j39/8bNBj/GTMX/xEfDv8bNBj/HTca//vLs//7y7P/+8uy//zMs//8y7P/+8y0//zMtP/9' +
      'zbT//c21/xEmD/8ZNRf/EB4O/xMqEP8XMxf/GSkZ//////8fEw7/+8y2//vLtf/8zbb/88Ww/xcfFf8XHxX/IREW/39RN/+4' +
      'hGD/MyQZ/zYrLAwDB/8bCBL/Nysm/xcfFf8sPSD/ZIZE//vMtf/8y7X//M22/yY2Hv//////9PTz/zVjKv9DjTb/EyUQ/0mR' +
      'Pf9BhDf//My0//vMtf/8y7P//My0//3MtP/8zbX//My0//zNtf/8zbX/JEEf/z97M/8VJRD/Jkkc/0OJOP8mOyP/+fj7/21M' +
      'OP/7y7X//M23/6mCdP8yIR//Fx8V/zcpJP8ZCBD/GwsS/39RN/8zJBn/NyssDwUK/21WS//8zLb/+8my/9+kkP/Acmb/+8qz' +
      '//vKs//7zLT/KDof//zMtf//////VqRA/1CuPP82mTL/Uro//02tPf/8zLX//Mu0//3NtP/8zbb//My1//zNtf/7zLT/+820' +
      '//vNtP8zVyr/U7VA/zOJLf9Qqjj/U7dA/+Dr3///////+8y2//vMtf/7zLf/vnBl/9aTgf/8yrH//M64/2ZOSP8NBQj/f1E3' +
      '/zMkGf84Ki0VBg3/FQgN//zLs//8y7X/wXFk/8ByZf+9b2P/+8qx//zNtv/8y7T//My1//zMtf//////HUUW/8b7hP/B+Xr/' +
      'v/mA/zR1LP/8zbX//M21//vMtP/8zLT//M22//vMtf/9zLb//My0//zMtP+dnnb/cc9U/7/3df+/93r/JFAi//z8+//8zbb/' +
      '+821//zOt//8zbX/vm5j/75zaP/Acmn//Mqz//rJsf8eCBL/FQYN/zMkGf85KiwWBw3/DAYH//zMtf/7y7X/3JeE/9GGc/++' +
      'bWD/vGtg//vMtf/8y7P//Mu1//zMtf/7y7P/+8y0/zZkKv82Wyb/OWEr//zNtP/8zLT//Mu0//zNtf/7zbX//My1//vNtf/7' +
      'zLT//Mu0//zLtP/7zLT//M20/zxnLP82Xyn//My1//zNtf/9zrX//864//vPuf+9b2T/vGtf/82Ccf/foY3//c22//vLtP8V' +
      'CA3/FAYN/zoqLBQHDf8SCAr//My1//zKs//8yLH/1op0/9OPe/+9bmH//M63//vKsf/7y7T/+8y0//vLtP/8zLT//M21//zN' +
      'tf/8zbX/+8u0//zMtP/8zLT/+821//zMtP/7zLT/+8y0//vMtP/8zLT//Myz//zMtf/8zbT/+8y0//zMtP/8zLT//M22//3O' +
      'tv/8zLX//M64/7xuYv/UkXz/2I56//zIr//8y7P/+smy/xYIDf8WBw7/OysrFQgN//fKsv/7y7P/+8uz//S8pP/prpr/vGpf' +
      '//zKsv/8zLT//My1//zMtf/6pqr//a2w//2usf/7zLT/+8y0//vMtP/8zLX/+8y0//vLs//7zLT//Mu0//zMtf/8zLT/+8y0' +
      '//zMtP/7zLX//c21//zMtf/9r7L//ayv//2qsf/8zbX//M22//zOt/+9b2P/66yY//G6pP/7ybL//My0//bDqv8ZCA//MyQZ' +
      '/zwrKxoLEv8RBwv/+cuz//vLtP/7zLb//Mix//bEq/8VCAz/+c22//vMtv/8zLT//Kyv//ytsf/9rLD//My0//vMtf/7zLP/' +
      '+8uz//vMtP/7zLT//My0//vMs//8zLX//My0//zMtf/9zbX//M20//vMtP/8zLT//aqu//2rsP/8rrD/+sy1///WwP8XCRD/' +
      '98Gn//vNuP/7y7T/+sqy//nLtf8gBxL/FAcM/zMkGf89KyoXHxX/Fx8V/x4KFP/5zLb/+cy2//rGrv/0yrj/FAYM//nTwP/7' +
      'yrH//Muz//vLtf/7zLT//M2z//vMs//8zLT//Mu0//vMs//8zLP//My0//vLs//7zLP/+8uz//zMtf/7zLP//My0//zMtf/8' +
      'zbT/+8y0//3Ntv/8zbX//My0//vLsv//2sf/FQgO//LPvv/5xav/+cu1//rHsP8aCBH/Fx8V/xcfFf8+KyoXHxX/Fx8V/xoI' +
      'Ef8VBw3/FQYN/xgIDv8VBw3/FwcO/wAAAP/8y7b//My2//zLs//7zLX//My0//zMtP/8zLT/+8yz//vMtP/7zLT/+8u0/8qQ' +
      'dv/KkHb/yI10//3Ntf/8zLT//My0//zNtv/8zbX//M21//3Ntv/8y7b//c23//zNt/8AAAD/FQYN/2uPSP8UBwz/FQgN/0ds' +
      'Nf8bCA//Fx8V/xcfFf8/KyoXHxX/Fx8V/1JyOf8AAAD/AAAA/wAAAP9JaTT/EgYL/xQHDf8XBwn/+9G7//vLs//8zLb/+8y0' +
      '//3NtP/8zLT//M21//vMtP/8zbX/+8uz//vMtP/7zLT//My0//vMtP/8zLT//My0//zMtf/7y7P//My1//zNtv/7y7P/+9C8' +
      '/wAAAP8VBw7/Lkoj/0lpNP8cLhb/Lkki/0NhMP8mOx7/Fx8V/xcfFf9AKyoXHxX/Fx8V/1NzOv9JaTT/PVst/yI7HP9ri0j/' +
      'aYxI/ydDIf8cLRP/CwUG/xsLDv/8zLX/+8u0//zNtP/8zbX//M22//zNtf/8zbb//My1//zMtf/8zbT/+8y0//zLtP/8zLX/' +
      '/M21//zMtf/8y7T//M64//vLs//6zbb/GxIS/w4CBv8+XCn/aYpG/2mLS/8bLxT/K0Ui/0lpNP9MbTb/Fx8V/xcfFf9BKiwX' +
      'HxX/Fx8V/1N0OP9Xej3/Lkcl/zxVLf8iORv/bZBL/2iMSP8nPh7/Gi4U/ylAH/8oRyD/Izob/yZBHv8NBgf/EAcI//zJsf/8' +
      'zbX/+8yz//zNt//7y7T/+sq0//vMtf/7y7P//M64//zKsf/7zLT/+864/xIICf8kPRv/Iz0b/yc/Hv8bMRf/Plgt/2uNSv9p' +
      'jEn/GisU/ylDIv9MbTb/TG02/2eKRv8XHxX/Fx8V/0IqLBcfFf8XHxX/UXI3/2yNSv9JaTT/SWk0/0lpNP9tkEz/SWk0/yQ8' +
      'HP8eNBj/Jz4e/0xtNv8lPR3/J0Ed/xQKCv8KBQX/FwoK/yQTEv/AcGX/vGlg/75tYv+9bmT/vW1i/8F0af8SCAz/Vzw2/xUJ' +
      'Cv8MBgb/LEch/yY9Hf9MbTb/Jz4e/xovF/9DXS//SWk0/2mMSf9JaTT/SWk0/0lpNP9MbTb/Z4pG/xcfFf8XHxX/QyosFx8V' +
      '/xcfFf9ObDn/Z4tH/0lpNP9KazX/Izsc/0lpNP9JaTT/ITUX/x81F/8mPR7/TG02/yc+H/8mOx7/Jjse/yY7Hv8UBQz/JxUX' +
      '/7ttYf+9bmT/umxh/7xuY/++bmL/vXFl/xAEC/8WBw7/Jjse/yY7Hv8mOx7/Jjse/0xtNv8nPx7/GzAX/1t8QP9JaTT/SWk0' +
      '/xotE/9nikb/SWk0/0xtNv9nikb/Fx8V/xcfFf9EKiwXHxX/Fx8V/1FyOv9qkEj/SWk0/0loM/8YKRH/aY1I/2aKRv8wSyL/' +
      'Gy4V/0xtNv9MbTb/Jjse/yY7Hv8mOx7/Jjse/xIFC/8zLRb/zYRw/8+Ld//OiHT/0Il1/9KOev/OhnL/GgoR/zMtFv8mOx7/' +
      'Jjse/yY7Hv8mOx7/TG02/0xtNv8cMBf/YIRC/2uMSv9qjUn/GSwT/2eKRv9nikb/TG02/2eKRv8XHxX/Fx8V/0UqLBcfFf9m' +
      'iUX/Jjoc/0lpNP8xSCP/RGAx/xorEv9qjEr/W3pB/1l6Pf8dMhf/TG02/yY7Hv8mOx7/My0W/zMtFv/87tH//fHW//3x1v8z' +
      'LRb/My0W/zMtFv81MBj/My0W/zMtFv8zLRb//fHW//3x1v/98db/NTAY/zMtFv8mOx7/TG02/yY7Hv9jiEX/R2Mw/2KBRv8L' +
      'BgX/Z4pG/2eKRv9JaTT/TG02/0xtNv8XHxX/RikuFx8V/xcfFf9nikb/Jjoc/0lpNP9MbTb/SWgz/xUlDv9qjkf/K0Yd/1yA' +
      'P/9MbTb/TG02/yY7Hv8zLRb//fHW//3x1v/cxJ3//fHW//3x1v/98db//fHW//3x1v/cxJ3//fHW//3x1v/98db//fHW//3x' +
      '1v/cxJ3//fHW//3x1v8zLRb/TG02/0xtNv9fgEL/Ijcb/xMKC/9nikb/TG02/2eKRv8fNxj/TG02/2eKRv8XHxX/Fx8V/0co' +
      'MBcfFf8XHxX/Fx8V/2aJRv8mOhz/SWk0/0dmNP8fNxj/Nkwl/2+UTP8VJxL/U3I8/0xtNv8AAAD/AAAA/zMtFv/98db//fHW' +
      '//3x1v/cxJ3//fHW//3x1v/98db//fHW/zMtFv/98db//fHW//3x1v/98db/3MSd//zu0f/98db//fHW/zMtFv8mOx7/TG02' +
      '/yY7Hv8kOh7/EQMB/2eKRv9MbTb/Z4pG/x83GP9LZzX/Z4pG/xcfFf8XHxX/Fx8V/0goMBcfFf8XHxX/ZIRE/2aIRv8mOhz/' +
      'SWk0/0ppNf8aKBP/bI1I/22OTf8aLBT/TG02/wAAAP8zLRb/ydGh/8nRof81MBj/My0W//3x1v/98db//fHW/zMtFv8zLRb/' +
      '/fHW//3x1v/98db/My0W/zMtFv/98db//fHW//3x1v8zLRb/My0W/8bPnv/Gz57/My0W/0xtNv8mOx7/TG02/0xtNv8aKBP/' +
      'TG02/x83GP9LZzX/TG02/2eKRv8XHxX/Fx8V/0koMBcfFf8XHxX/Z41G/yY6HP9JaTT/S2c1/0xtNv8aKBP/cJNL/1l3QP8r' +
      'Qx//Fw8N/wAAAP81MBj/ydGh/8nRof/J0aH/kqBs/zUwGP8zLRb/My0W//3x1v/cxJ3//fHW/+GvH//98db/3MSd//zu0f8z' +
      'LRb/NTAY/zUwGP+Uom3/yNCf/8nRof/J0aH/NTAY/yY7Hv8mOx7/TG02/0xtNv8aKBP/TG02/x83GP9LZzX/TG02/2eKRv8X' +
      'HxX/Fx8V/0ooMBcfFf8XHxX/aZFI/yY6HP9JaTT/SWk0/0pqNv8aKBP/bJBI/xUpE/8mOhz/Pz8u/zMtFv/J0aH/yNCf/8nR' +
      'of/J0aH/lKJt/8jQn//Gz57/UWY4//3x1v/cxJ3//O7R/+GvH//98db/3MSd//zu0f9RZjj/yNCf/8jQn/+XpHL/yNCf/8nR' +
      'of/J0aH/ydGh/zUwGP8mOx7/Jjse/0xtNv8aKBP/Z4pG/2eKRv8fNxj/TG02/0xtNv8XHxX/Fx8V/0soMBcfFf8XHxX/Jjoc' +
      '/yY6HP9TcjX/TWw0/0lpNP8aKBP/ZohF/x8zGf8zLRb/My0W/8nRof/I0J//yNCf/8nRof/J0aH/kqBs/8nRof/J0aH/ydGh' +
      '/1FmOP/cxJ3//fHW//zu0f/98db/3MSd/1FmOP/I0J//ydGh/8nRof+Uom3/ydGh/8jQn//J0aH/yNCf/8jQn/8zLRb/My0W' +
      '/yY7Hv8aKBP/Z4pG/0tnNf8fNxj/S2c1/0xtNv8XHxX/Fx8V/0wnMhcfFf8XHxX/Kj0Z/yY6HP9JaTT/LEYi/0poMv9JaTT/' +
      'GigT/2mNRv8iNxn/My0W/zMtFv/I0J//yNCf/8nRof/J0aH/My0W/zMtFv/J0aH/ydGh/1FmOP/87tH/3MSd//3x1v/hrx//' +
      '/fHW/9zEnf/98db/UWY4/8jQn//I0J//My0W/zUwGP/I0J//yNCf/8jQn//I0J//My0W/zMtFv9MbTb/GigT/0lpNP8fNxj/' +
      'S2c1/x83GP9JaTT/TG02/xcfFf8XHxX/TScyFx8V/2aIRv9ifEn/Jjoc/2WJRf8kOhz/R2Uz/0lpNP8aLBP/Y4lG/zMtFv8z' +
      'LRb/ydGh/8jQn//J0aH/yNCf/8nRof81MBj/My0W/8nRof/J0aH/ydGh/1FmOP/cxJ3//O7R//3x1v/87tH/3MSd/1FmOP/J' +
      '0aH/yNCf/8nRof8zLRb/My0W/8bPnv/I0J//yNCf/8jQn//J0aH/NTAY/zUwGP9MbTb/SWk0/x83GP9LZzX/HzcY/x83GP9M' +
      'bTb/Z4pG/xcfFf9OJTYXHxX/Fx8V/xcfFf9miEb/Jjoc/2aKRP8zUCf/SWk0/0lnNP8bMRX/My0W/8bPnv/J0aH/ydGh/8nR' +
      'of/I0J//ydGh/8jQn/+Uom3/r7mH/zMtFv8zLRb/ydGh/1FmOP/98db/3MSd//3x1v/hrx///fHW/9zEnf/98db/UWY4/8jQ' +
      'n/81MBj/My0W/6+5h/+SoGz/ydGh/8nRof/I0J//yNCf/8bPnv/I0J//xs+e/zMtFv8fNxj/S2c1/0tnNf8fNxj/HzcY/2eK' +
      'Rv8XHxX/Fx8V/xcfFf9PJjQXHxX/ZohG/xcfFf8mOhz/ZYlG/xkrE/9JaTT/Pjkh/zMtFv/J0aH/ydGh/8nRof/J0aH/yNCf' +
      '/8jQn//I0J//lKJt/5Sibf8zLRb/NTAY/zUwGP8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb' +
      '/zUwGP8zLRb/NTAY/5Sibf/J0aH/ydGh/8nRof/Gz57/xs+e/8jQn//J0aH/ydGh/zUwGP9JaTT/TG02/0xtNv8fNxj/Fx8V' +
      '/2eKRv8XHxX/UCY0Fx8V/2aIRv8mOhz/Jjoc/0lpNP9JaTT/My0W/zUwGP/I0J//yNCf/8jQn//J0aH/yNCf/8nRof/I0J//' +
      'ydGh/5Sibf8zLRb/NTAY/ygkG/92Sjb/dko2/3ZKNv92Sjb/dko2//DEZf/wxGX/8MRl/3ZKNv92Sjb/dko2/3ZKNv8zLRb/' +
      'My0W/zUwGP8zLRb/lKJt/8jQn//I0J//yNCf/8bPnv/I0J//ydGh/8nRof/Gz57/NTAY/zMtFv9JaTT/HzcY/0lpNP9nikb/' +
      'Fx8V/1EmNBcfFf9miEb/Jjoc/2GFRP8zSyj/GigT/zUwGP8zLRb/ydGh/8nRof/J0aH/ydGh/8bPnv/I0J//ydGh/5KgbP+U' +
      'om3/My0W/zUwGP8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/3ZKNv8oJBv/KCQb/8jQn/81' +
      'MBj/My0W/5Sibf+Uom3/yNCf/8jQn//I0J//yNCf/8nRof/J0aH/ydGh/zMtFv8zLRb/TG02/x83GP9JaTT/Z4pG/xcfFf9S' +
      'JTYXHxX/ZohG/2aIRv8mOhz/ZIdE/zNLKf8zLRb/yNCf/8nRof/J0aH/ydGh/8nRof+SoGz/yNCf/8nRof/J0aH/lKJt/zUw' +
      'GP8zLRb/yNCf/8nRof/J0aH/lKJt/5Sibf/Gz57/ydGh/8nRof/I0J//ydGh/8nRof/J0aH/KCQb/5Sibf/I0J//yNCf/8jQ' +
      'n/8zLRb/NTAY/5Sibf/I0J//xs+e/8nRof+Uom3/ydGh/8nRof/I0J//ydGh/8nRof8zLRb/TG02/yAzGv9nikb/TG02/xcf' +
      'Ff9TJTYXHxX/Fx8V/xcfFf9khUP/ZYlF/1t9Qv8zLRb/ydGh/8nRof/J0aH/ydGh/5KgbP/J0aH/ydGh/8nRof/J0aH/lKJt' +
      '/zUwGP/I0J//yNCf/8jQn//J0aH/lKJt/8jQn//J0aH/ydGh/8jQn//I0J//ydGh/8nRof/hrx//4a8f/+GvH//Gz57/yNCf' +
      '/8nRof/J0aH/My0W/5Sibf/I0J//yNCf/8jQn//J0aH/kqBs/8nRof/J0aH/ydGh/8nRof8zLRb/TG02/yAzGv8XHxX/Fx8V' +
      '/xcfFf9UJTYXHxX/Fx8V/xcfFf9ghET/KDsh/2iNSP8gMxr/NTAY/1FmOP9RZjj/UWY4/8bPnv/I0J//ydGh/8nRof/J0aH/' +
      'My0W/8nRof/I0J//yNCf/8nRof/J0aH/lKJt/8nRof/J0aH/ydGh/8jQn//J0aH/yNCf/8nRof/hrx//KCQb/+GvH//I0J//' +
      'yNCf/8nRof/I0J//ydGh/zMtFv/Gz57/ydGh/8nRof/J0aH/ydGh/1FmOP9RZjj/UWY4/zMtFv9MbTb/IDMa/0xtNv8XHxX/' +
      'Fx8V/xcfFf9VJTYXHxX/Fx8V/xcfFf9liUX/KD0g/2OHRv8oPh//SWk0/yU8HP/8y7T/UWY4/1FmOP9RZjj/yNCf/8jQn/8z' +
      'LRb/lKJt/8nRof/I0J//ydGh/8bPnv+XpHL/ydGh/8nRof/J0aH/lKJt/8jQn//I0J//yNCf/5KgbP/hrx//4a8f/+GvH/+S' +
      'oGz/ydGh/8nRof/J0aH/ydGh/5KgbP8zLRb/xs+e/8nRof9RZjj/UWY4/1FmOP8XBw7/SWk0/yAzGv9MbTb/IDMa/0xtNv8X' +
      'HxX/Fx8V/xcfFf9WJjQXHxX/Fx8V/1t9QP9skk3/ZIdG/yY+HP9JaTT/EwgO//vKsv/8zbX//Myz//zMtf81MBj/NTAY/8jQ' +
      'n/+Uom3/ydGh/8nRof/I0J//xs+e/5Sibf/J0aH/ydGh/8jQn/+Uom3/xs+e/8nRof/I0J//kqBs/8bPnv/I0J//ydGh/5Kg' +
      'bP/Gz57/ydGh/8nRof/J0aH/kqBs/8jQn/81MBj/My0W/wsGBv/8zLb/+8u1/xIFC/9JaTT/a49N/w4HB/8gMxr/TG02/xcf' +
      'Ff8XHxX/VyY0Fx8V/xcfFf8gKhb/ZYtJ/2eMR/8iNxv/Fx8V/xkJEf/8zbX/+8u0//zLs/8zLRb/yNCf/8jQn/+SoGz/yNCf' +
      '/8jQn//J0aH/lKJt/8nRof/I0J//ydGh/8nRof+Uom3/yNCf/8jQn//J0aH/yNCf/8nRof+Uom3/ydGh/8jQn//I0J//xs+e' +
      '/5Sibf/J0aH/ydGh/8nRof+Uom3/yNCf/8jQn/8zLRb/+8u0//rKtP8bBxH/Fx8V/2OGSf8QBwn/IDMa/0xtNv8XHxX/Fx8V' +
      '/1goMBcfFf8XHxX/YYRE/ydAH/8XHxX/GgoS//fLtf/7zLX//Muz/zMtFv/I0J//xs+e/5KgbP/J0aH/ydGh/8jQn/+Uom3/' +
      'ydGh/8nRof/J0aH/ydGh/5Sibf/J0aH/ydGh/8nRof/J0aH/ydGh/5Sibf/I0J//ydGh/8nRof/I0J//lKJt/8nRof/J0aH/' +
      'ydGh/5Sibf/Gz57/ydGh/zMtFv8hIRj/9dHA/xEGC/8XHxX/Z4xN/xEHCP8XHxX/Fx8V/1koLxcKDf8XHxX/Fx8V/xcfFf8f' +
      'Nxj/EwUM/xcLD//31MP/My0W/8nRof/J0aH/lKJt/8jQn//J0aH/ydGh/5KgbP/J0aH/ydGh/8nRof/J0aH/yNCf/5Sibf/I' +
      '0J//yNCf/8nRof/J0aH/ydGh/5Sibf/I0J//ydGh/8nRof/J0aH/ydGh/5KgbP/J0aH/ydGh/8nRof+Uom3/ydGh/8nRof8z' +
      'LRb/DwYI/x83GP8fNxj/Fx8V/xcfFf8XHxX/WigvFx8V/xcfFf8XHxX/Fx8V/x83GP8fNxj/EgYL/zMtFv/I0J//yNCf/8nR' +
      'of+Uom3/ydGh/8nRof/I0J//lKJt/8jQn//J0aH/ydGh/8nRof/I0J//lKJt/8jQn//I0J//ydGh/8nRof/J0aH/lKJt/8nR' +
      'of/Gz57/ydGh/8jQn//J0aH/kqBs/8jQn//J0aH/ydGh/5Sibf/J0aH/xs+e/8bPnv8zLRb/HzcY/xQLC/8XHxX/Fx8V/xcf' +
      'Ff9bKiwXHxX/Fx8V/xcfFf8fNxj/HzcY/zMtFv/I0J//yNCf/5Sibf/Gz57/yNCf/8nRof/J0aH/lKJt/8jQn//J0aH/ydGh' +
      '/8jQn/+Uom3/ydGh/8bPnv/J0aH/ydGh/8jQn//I0J//ydGh/5Sibf/I0J//ydGh/8jQn//I0J//lKJt/8nRof/I0J//ydGh' +
      '/8bPnv+Uom3/yNCf/8jQn/8zLRb/EAkK/xcfFf8XHxX/Fx8V/1wrKhcfFf8XHxX/Fx8V/x83GP8XHxX/Fx8V/w8IBP8/TC7/' +
      '2s6v//flyP9ATjH/++rM//Xlz//13b//yNCf/8jQn//I0J//yNCf/8jQn//I0J//yNCf/8jQn//I0J//yNCf/8jQn//I0J//' +
      'yNCf/8jQn//i4ab/dJZV/2yKUf/038H/9eXP//Xixv9JVTn/Rlc2/zZFKv+7sYD/GhcN/xcfFf8XHxX/Fx8V/10sKBcfFf8X' +
      'HxX/Fx8V/xcfFf8MBQf/1MCW/9K/lv+Fgl7/i4tk/0BQMf/86Mb//OnK//zpy/9silH/UWs7/2yKUf9Razv/yNCf/8jQn//I' +
      '0J//yNCf/8jQn//I0J//bIpR/1FrO/9silH/UWs7/2+QVv/66Mf//ObG//3qzf/96cv//erL/4aGZ//ZyKb/pJFq/9DCk/8R' +
      'CAn/Fx8V/xcfFf9eLCgXHxX/Fx8V/xcfFf8VCQz/9+3T//rjwv+ul2//3cmj/9vGoP9JSDT/R1g2/z1KMP8xPij//+3M//zo' +
      'y//86cv//OfJ/1FrO/9silH/bIpR/1FrO/9silH/UWs7//Xixf/24cf/+urR//vpyv/96c3//ObF//Pl1P+Iimf/NEQq/z5R' +
      'M/83RDH/1b+V/97IpP/66cz/9ebO/xAHCf8XHxX/Xy4lFx8V/xMHCf8UDQ//++7U/861jP/858r//+vH/6OOaf/037//0bqT' +
      '/5mHYf9XZEX/OkUt//rq0f/74r//1LuY//3pyv/96s3/6dGu//zoyv/86cv//OrN//3rzv/96sz/z7eQ//nmy/82Qiz/Q1Q1' +
      '/4NzT//Ns4r/9uDB/8aykf/Wv5v//ObG/9K8lP8UCgr/HhMT/2AwIR4UFP8vJB//DgsL//Tkzf/h0bT//+7L//zmyP/76Mr/' +
      'ybSM//zkwv/PvZz/X10//1BcQf9IVzn/9+7U//Xw1P/97tT//OfI//zr0P/79eD/+/Xe//r65f9fZEb/V1tC/9XAnP/74b7/' +
      'xbKO//voy//748P/++fK/xgKDP8cDA//IhUU/2EzGxAHCv8UCQv/EwgK/wEAAP8DAAD/inlm//zpzP/858n/xa+L//vnyf/8' +
      '6s7/jHhW/9XAoP84Qy3/RFM2/ztHL//PupT/qZZ1/9e/l//86s7/++bF/+7bvf/958f/+uXH/wMAAf8EAAH/CgQH/2IzGhcI' +
      'Df8ZDQ7/+8y0//vLtP8XCg//Tzot/y8cFv8qFxD/38+8//rozv/65MT/EAYF//vmxv/55MT/wamH//vlw//86Mr/gnFl/0Y0' +
      'Kv/758r/+unS/y4bF/80IBr/MR0X/w8GCP8WBw7/YzMaFAYM/x4SEv/7ybH/+8ux/xYJDP/SuJT/2buZ/9vBpP8mEgX/Hw4J' +
      '/zYiGf8VCAv/28iu/9vLtf8RBwn/BwIC/866pf8RCgv/JBYR/z0mGP85IRb/2sGd/9W4kv/QtI3/GgoM/xUGDf9kMwsVBw3/' +
      'Gg4P//vLs//8zLP/+8y0//vLs//8zbX//M23//vNtf+3k4b/FQYN/2RCCxUGDf+4m4z//Mu0//zKs//8y7P//My0//vMtP/7' +
      'zLb//My1/xsJEP8VBw3/ZTMLFAYM/xkODv/8zLT/+sq0//vMtf/7zLT/+820//zNtv/7zbX/t5GD/xUGDf9lQgsVBw3/waSW' +
      '//vKsv/7y7T//My1//zMtP/8zLT//My1//vMtP8bCxH/FQcO/2YzCxUHDf8bDhD/+8qz//rLs//7zbX//M22//vNtf/7zbX/' +
      '/My2/7aRhP8UBg3/ZkILFgYN/8Kklf/8y7P/+8u0//zLtP/8zLX/+8y1//vMs//7y7X/HQwT/xUHDv9nMwsVBw3/KCQb/ygk' +
      'G/8oJBv/KCQb/ygkG/8oJBv//M22//vLtP+5lIb/FQYN/2dCCxYHDv/Eppf/+8u0//zMtf8oJBv/KCQb/ygkG/8oJBv/KCQb' +
      '/ygkG/8VBw3/aDIM/9uA///bgP8+KiL/Pioi/z4qIv8+KiL/WDYo/1g2KP8oJBv/+c+4/4dlWP8TBQz/aEIMFAYM/29PQP/8' +
      '073/KCQb/1g2KP9YNij/Pioi/z4qIv8+KiL/Pioi///bgP//24D/aTIL/9uA/1ZAJv//24D//trF//vMt//7y7X/Pioi/z4q' +
      'Iv9YNij/KCQb/ygkG/9pQwsoJBv/KCQb/1g2KP8+KiL/Pioi//zNtv/8zrj//9vH///bgP9WQCb//9uA/2oxDSgkG///24D/' +
      '/9uA//vJsv/8zLT//Mu1//vLtf/8zLf/+8y2//vLtf9YNij/KCQb/xUIDv9qQg0UBwz/KCQb/1g2KP/8y7T/+8uz//zLtP/7' +
      'y7X//cy1//zLtP/8y7P//9uA///bgP8oJBv/azAOFwcO/ygkG/+CUTz/glE8/4JRPP/8zLT/+su0//zMtf/7zLX/+8y1/4JR' +
      'PP+CUTz/KCQb/ygkG/9rQg4oJBv/KCQb/4JRPP+CUTz//Muz//vLtP/7y7T//My1//vMtf+CUTz/glE8/4JRPP8oJBv/FQcO' +
      '/2wwDigkG/9YNij/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/rHNY/4JRPP+CUTz/glE8/1g2KP8oJBv/bEIOKCQb/1g2KP+C' +
      'UTz/glE8/4JRPP+sc1j/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/WDYo/ygkG/9tMA4oJBv/WDYo/4JRPP+CUTz/rHNY/6xz' +
      'WP+sc1j/rHNY/4JRPP+CUTz/glE8/4JRPP9YNij/KCQb/21CDigkG/9YNij/glE8/4JRPP+CUTz/glE8/6xzWP+sc1j/rHNY' +
      '/6xzWP+CUTz/glE8/1g2KP8oJBv/bjAOKCQb/1g2KP9YNij/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/1g2KP9YNij/' +
      'WDYo/ygkG/9uQg4oJBv/WDYo/1g2KP9YNij/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/1g2KP9YNij/KCQb/28wDigk' +
      'G/8tIh3/LSId/y0iHf8tIh3/LSId/y0iHf8tIh3/LSId/y0iHf8tIh3/LSId/y0iHf8oJBv/b0IOKCQb/y0iHf8tIh3/LSId' +
      '/y0iHf8tIh3/LSId/y0iHf8tIh3/LSId/y0iHf8tIh3/LSId/ygkG/9wMA0oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/' +
      'KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/cEMNKCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8o' +
      'JBv/KCQb/w==' },
    ME: { name: "監察者", pixels:
      'CzwJFxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/DDoNFxgn/xcYJ/8XGCf/KS1S/yktUv8pLVL/KS1S/ykt' +
      'Uv8pLVL/KS1S/xcYJ/8XGCf/Fxgn/w04ERcYJ/8XGCf/Fxgn/yktUv9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A' +
      '/0hNgP8pLVL/Fxgn/xcYJ/8XGCf/DjYVFxgn/xcYJ/8XGCf/SE2A/0hNgP9ITYD/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/' +
      'KS1S/yktUv8pLVL/SE2A/0hNgP8pLVL/KS1S/xcYJ/8XGCf/DzQaFxgn/xcYJ/8XGCf/SE2A/0hNgP8pLVL/KS1S/yktUv8p' +
      'LVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/0hNgP9ITYD/SE2A/yktUv8XGCf/Fxgn/xcYJ/8Q' +
      'Mh4XGCf/Fxgn/xcYJ/9ITYD/SE2A/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/ykt' +
      'Uv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv9ITYD/SE2A/yktUv8pLVL/Fxgn/xcYJ/8RMCIXGCf/Fxgn/xcYJ/9ITYD/SE2A' +
      '/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S' +
      '/yktUv8pLVL/KS1S/yktUv8pLVL/SE2A/0hNgP8pLVL/KS1S/xcYJ/8XGCf/Ei8kFxgn/xcYJ/8pLVL/SE2A/yktUv8pLVL/' +
      'KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/' +
      'KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/0hNgP9ITYD/KS1S/yktUv8XGCf/Ey4nFxgn/xcYJ/8pLVL/SE2A/yktUv8p' +
      'LVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/Fxgn/yktUv8pLVL/KS1S/yktUv8p' +
      'LVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/0hNgP9ITYD/KS1S/xcYJ/8XGCf/FC0pFxgn/xcY' +
      'J/8pLVL/SE2A/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/xcYJ/8XGCf/Fxgn/+yv' +
      'Sf8XGCf/Fxgn/xcYJ/8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/0hN' +
      'gP8pLVL/KS1S/xcYJ/8VKywXGCf/Fxgn/xcYJ/9ITYD/SE2A/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S' +
      '/yktUv8pLVL/KS1S/yktUv8XGCf//9R5///mk///1Hn/7K9J/+yvSf8XGCf/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S' +
      '/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/SE2A/0hNgP8pLVL/Fxgn/xYpMBcYJ/8XGCf/Fxgn/0hNgP9ITYD/' +
      'KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/Fxgn///Uef//5pP/' +
      '/9R5/+yvSf/sr0n/Fxgn/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/' +
      'KS1S/yktUv8pLVL/SE2A/yktUv8XGCf/Fxgn/xcoMhcYJ/8XGCf/SE2A/0hNgP8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8p' +
      'LVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/xcYJ///1Hn//9R5///Uef/sr0n/7K9J/xcYJ/8p' +
      'LVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv9I' +
      'TYD/SE2A/yktUv8XGCf/GCczFxgn/0hNgP9ITYD/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/ykt' +
      'Uv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/xcYJ//sr0n//9R5///Uef/sr0n/7K9J/xcYJ/8pLVL/KS1S/ykt' +
      'Uv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/0hN' +
      'gP8XGCf/GSc0Fxgn/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S' +
      '/yktUv8pLVL/ICNE/yAjRP8gI0T/ICNE/yAjRP8XGCf/7K9J///Uef/sr0n/Fxgn/yAjRP8gI0T/ICNE/yAjRP8gI0T/KS1S' +
      '/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/Fxgn' +
      '/xonNBcYJ/8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/xcYJ//sr0n/Fxgn/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/xcYJ/8bJzQX' +
      'GCf/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/Fxgn/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/ICNE/yktUv8XGCf/HCczFxgn/ykt' +
      'Uv8pLVL/ICNE/yktUv8pLVL/KS1S/yktUv8pLVL/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/xcYJ/8XGCf/Fxgn/xcY' +
      'J/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8XGCf/HSczFxgn/yktUv8pLVL/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf///Cg///woP//8KD///Cg///woP//8KD///Cg' +
      '///woP//8KD///Cg///woP//8KD///Cg///woP//8KD///Cg///woP//8KD//89o/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn' +
      '/xcYJ/8XGCf/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8XGCf/HiczFxgn/xcYJ/8pLVL/KS1S/yAjRP8XGCf/' +
      'Fxgn/xcYJ/8gI0T/Fxgn/xcYJ///z2j//89o///woP//8KD//89o///PaP//z2j//89o///PaP//z2j//89o///PaP//z2j/' +
      '/89o///PaP//z2j//89o///PaP//z2j//89o///PaP//z2j//89o///PaP//z2j//89o///PaP//z2j//89o///PaP8XGCf/' +
      'Fxgn/xcYJ/8XGCf/Fxgn/yAjRP8gI0T/ICNE/yAjRP8XGCf/HygxFxgn/yktUv8pLVL/Fxgn/xcYJ///8KL/Fxgn/xcYJ///' +
      'z2j//89o///PaP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83' +
      'PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv//89o///PaP8XGCf/Fxgn///wov8X' +
      'GCf/Fxgn/yAjRP8gI0T/Fxgn/yAoMRcYJ/8XGCf/KS1S/xcYJ//sr0n/7K9J/+yvSf8XGCf/Nz1r/zc9a/83PWv/Nz1r/zc9' +
      'a/83PWv/Nz1r/zc9a/83PWv/RUl3/0VJd/9FSXf/RUl3/0VJd/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9' +
      'a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Fxgn/+yvSf/sr0n/7K9J/xcYJ/8gI0T/ICNE/xcY' +
      'J/8hKS8XGCf/Fxgn/xcYJ/8XGCf/7K9J/xcYJ/8XGCf/Nz1r/zc9a/83PWv/Nz1r/zc9a/9FSXf/RUl3/0VJd/9FSXf/RUl3' +
      '/4WJsf+FibH/RUl3/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r' +
      '/zc9a/83PWv/Nz1r/zc9a/83PWv/Fxgn/xcYJ//sr0n/Fxgn/xcYJ/8gI0T/Fxgn/yIrKxcYJ/8XGCf/Fxgn/xcYJ/83PWv/' +
      'Nz1r/zc9a/83PWv/RUl3/0VJd/9FSXf/RUl3/0VJd/9FSXf/hYmx/0VJd/9FSXf/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/' +
      'Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/xcYJ/8XGCf/' +
      'Fxgn/xcYJ/8jLCkXGCf/Fxgn/xcYJ/83PWv/Nz1r/0VJd/9FSXf/RUl3/0VJd/9FSXf/RUl3/0VJd/+FibH/RUl3/zc9a/83' +
      'PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83' +
      'PWv/Nz1r/zc9a/83PWv/Nz1r/xcYJ/8XGCf/Fxgn/yQsKB0eLP8pLVL/Fxgn/xcYJ/83PWv/Nz1r/zc9a/9FSXf/RUl3/0VJ' +
      'd/9FSXf/hYmx/0VJd/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9' +
      'a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/xcYJ/8XGCf/KS1S/x0eLP8lKyodHiz/HR4s/yktUv9GTHz/Rkx8' +
      '/xcYJ/83PWv/Nz1r/zc9a/83PWv/RUl3/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r' +
      '/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/1BWiv9QVor/UFaK/xcYJ/8XGCf/Fxgn/yktUv8pLVL/HR4s' +
      '/x0eLP8mKyodHiz/KS1S/yktUv9GTHz/Rkx8/0ZMfP8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/1BWiv9QVor/UFaK/1BWiv9QVor/' +
      'UFaK/1BWiv9QVor/UFaK/1BWiv9QVor/UFaK/1BWiv9QVor/UFaK/1BWiv9QVor/UFaK/1BWiv9QVor/UFaK/xcYJ/8XGCf/' +
      'Fxgn/xcYJ/8XGCf/SE6A/yktUv8pLVL/KS1S/x0eLP8nKyodHiz/KS1S/0ZMfP9GTHz/Rkx8/0ZMfP8pLVL/KS1S/yktUv8X' +
      'GCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8X' +
      'GCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/KS1S/0hOgP9IToD/SE6A/yktUv8pLVL/Fxgn/x0eLP8oKyodHiz/KS1S/0ZM' +
      'fP9GTHz/Rkx8/0ZMfP8pLVL/KS1S/yktUv8dHiz/HR4s/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcY' +
      'J/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/x0eLP8pLVL/KS1S/0hOgP9IToD/SE6A/0hO' +
      'gP8pLVL/Fxgn/x0eLP8pKyodHiz/KS1S/0ZMfP9GTHz/Rkx8/0ZMfP8pLVL/KS1S/yktUv8dHiz//My0//zMtP/7zbT//My1' +
      '//zMtP8dHiz/KS1S/yktUv9FS3//KS1S/yktUv8gI0T/KS1S/yktUv8dHiz//Muz//zLs//7y7T//My0//zMtP/7zLT/+8y1' +
      '/x0eLP8dHiz/KS1S/0hOgP9IToD/SE6A/0hOgP8pLVL/KS1S/x0eLP8qKyodHiz/KS1S/0ZMfP9GTHz/Rkx8/yktUv8pLVL/' +
      'HR4s/x0eLP8dHiz//My0//zMtf/7y7T//My1//zMtP8dHiz/KS1S/yktUv9FS3//KS1S/yktUv8gI0T/KS1S/yktUv8dHiz/' +
      '/My0//zMtP/7zLX//My0//vLtP/8y7T//M21//zNtf8dHiz/HR4s/yktUv9IToD/SE6A/0hOgP8pLVL/KS1S/x0eLP8rKyod' +
      'Hiz/KS1S/yktUv9GTHz/Rkx8/yktUv8dHiz/HR4s//zNtf/8zLT/+8y0//zMtP/8y7P//My1//zNtf8dHiz/HR4s/yktUv8p' +
      'LVL/RUt//yAjRP8pLVL/KS1S/x0eLP8dHiz//My0//vMtP/8zLT/+8y0//vMtP/8zLX/+8y0//zMtP/7zbT/HR4s/yktUv9I' +
      'ToD/SE6A/0hOgP8pLVL/KS1S/0ZMfP8sKyodHiz/KS1S/yktUv8pLVL/KS1S/yktUv8dHiz/+8uz/x41h/8eNYf/OFah//zL' +
      's//7y7T/+8y1//zMtP/8zLT/HR4s/yktUv8pLVL/RUt//yAjRP8pLVL/KS1S/x0eLP/7zLT/+8uz//vMtP/8zbX//My0//zM' +
      'tP/8zLT/OFah/x41h/8eNYf//M21/x0eLP8pLVL/KS1S/yktUv8pLVL/KS1S/0ZMfP8tKyodHiz/KS1S/yktUv8pLVL/KS1S' +
      '/yktUv8dHiz//My0//vNtf/7y7T/HjWH/x41h/8eNYf/+8u0//vMtf/7zLT/HR4s/x0eLP8pLVL/KS1S/yktUv8dHiz/HR4s' +
      '/x0eLP/8zLP/+8y0//zLs//7y7T//My0/x41h/8eNYf/HjWH//vLtP/6y7P//Myz/x0eLP8pLVL/KS1S/yktUv8pLVL/KS1S' +
      '/0ZMfP8uKiwdHiz/HR4s/yktUv8pLVL/KS1S/yktUv8pLVL/HR4s//zMtP/8zLT//My0//vMtP/8y7P//Myz/x41h/84VqH/' +
      '/My0//zMtf8dHiz/HR4s/yktUv8pLVL/HR4s/xcYJ//8zLP/+8y1//vLs//7y7T/OFah/x41h//8y7T/+8u0//zLtP/7ybP/' +
      '+8u0//vLtP8dHiz/KS1S/yktUv8pLVL/KS1S/yktUv9GTHz/HR4s/y8pLh0eLP8XGCf/ICNE/0ZMfP8pLVL/KS1S/zc9a/8d' +
      'Hiz/HR4s//zLs//8zLP/+8y0//vLs//7y7P//Mu0//zMtf/7zLT/HjWH/x41h//7zLP/HR4s/x0eLP8dHiz/HR4s//vMtP/7' +
      'zLT//M21/x41h/8eNYf/+8yz//zMtP/7zLP//Myz//vMtP/8zLT/+8y1//3MtP8dHiz/KS1S/yktUv8pLVL/KS1S/0ZMfP83' +
      'PWv/ICNE/x0eLP8wKS4dHiz/Fxgn/yAjRP9GTHz/KS1S/yktUv83PWv/HR4s//zLtP8gITv/ICE7/yAhO/8gITv/ICE7/yAh' +
      'O/8gITv//My1//zMtf/8y7T/+8y0//vKsv8dHiz/HR4s/x0eLP/7y7P/+8u0//zMtP/8zbT//My0//zMtP8gITv/ICE7/yAh' +
      'O/8gITv/ICE7/yAhO/8gITv/HR4s/yktUv8pLVL/KS1S/yktUv9GTHz/Nz1r/yAjRP8dHiz/MSkuHR4s/xcYJ/83PWv/Rkx8' +
      '/yktUv8pLVL/KS1S/x0eLP/8y7P/ICE7/yAhO/8gITv/ICE7/yAhO/8gITv/ICE7/yAhO/8gITv/ICE7//vLs//7y7T//Muz' +
      '//zMtP/8y7P//Myz//zMtP/8zLT/ICE7/yAhO/8gITv/ICE7/yAhO/8gITv/ICE7/yAhO/8gITv/ICE7/x0eLP8pLVL/KS1S' +
      '/yktUv8pLVL/Rkx8/zc9a/8gI0T/HR4s/zIpLh0eLP8XGCf/Nz1r/0ZMfP8pLVL/KS1S/yktUv8dHiz//My1/yAhO/8gITv/' +
      'ICE7/xpCq/8aQqv//Pv///z7//8gITv/ICE7/yAhO//7y7T//Muz//vMs//8zLP/+8uz//zMtP/7y7T//My0/yAhO/8gITv/' +
      'ICE7//z7///8+///GkKr/xpCq/8gITv/ICE7/x0eLP8dHiz/Rkx8/yktUv8pLVL/KS1S/0ZMfP83PWv/Nz1r/x0eLP8zKS4d' +
      'Hiz/ICNE/0ZMfP9GTHz/Rkx8/0ZMfP8pLVL/HR4s//vLtP//9O3///Tt/yAhO/8aQqv/GkKr//z7///8+///GkKr/xpCq/8g' +
      'ITv/ICE7//vLtP/8y7T/+8y0//zMs//8y7P//My0/yAhO/8gITv/GkKr/xpCq//8+////Pv//xpCq/8aQqv/ICE7///07f8d' +
      'Hiz/Nz1r/0ZMfP9GTHz/KS1S/x0eLP9GTHz/Nz1r/zc9a/8dHiz/NCkuHR4s/x0eLP83PWv/Nz1r/0ZMfP9GTHz/Rkx8/x0e' +
      'LP/8y7T///Tt///07f8gITv/GkKr/xpCq/8nmef/GkKr/xpCq/8aQqv///Tt//zMs//8zLP//Muz//vLtP/7zLP//My0//zM' +
      'tP/9zbX///Tt/xpCq/8aQqv/GkKr/yeZ5/8aQqv/GkKr/yAhO///9O3/HR4s/zc9a/9GTHz/Rkx8/zc9a/8dHiz/Nz1r/zc9' +
      'a/8dHiz/HR4s/zUpLh0eLP8dHiz/HR4s/x0eLP9GTHz/Rkx8/0ZMfP8dHiz/HR4s//zMtf//9O3/ICE7/xpCq/8nmef/J5nn' +
      '/yeZ5/8nmef/GkKr//vNtP/7y7P/+8uz//vLsv/8zLP//Muz//vMtP/8zLT//c20//3Ntf8aQqv/J5nn/yeZ5/8nmef/J5nn' +
      '/xpCq/8gITv///Tt/x0eLP83PWv/Rkx8/0ZMfP83PWv/HR4s/x0eLP8dHiz/HR4s/x0eLP82KS4dHiz/HR4s/x0eLP8dHiz/' +
      'Rkx8/zc9a/9GTHz/KS1S/x0eLP/8y7X///Tt///07f8aQqv/acf1/yeZ5/9px/X/J5nn///07f/8zLX//My0//vMtf/8y7P/' +
      '/My0//3MtP/8zbX//My0//zNtf/8zbX///Tt/yeZ5/9px/X/J5nn/2nH9f8aQqv///Tt/x0eLP8dHiz/KS1S/yktUv9GTHz/' +
      'KS1S/x0eLP8dHiz/HR4s/x0eLP8dHiz/NykuHR4s/x0eLP8dHiz/bVZL/0ZMfP8dHiz/Nz1r/zc9a/8dHiz/+8qz//vMtP/7' +
      'zLT///Tt/xpCq/8aQqv/J5nn/xpCq///9O3/+821//zMtf/8y7T//c20//zNtv/8zLX//M21//vMtP/7zbT/+820///07f8a' +
      'Qqv/J5nn/xpCq/8aQqv///Tt//vMtP8dHiz/Nz1r/yktUv8pLVL/Nz1r/x0eLP8dHiz/Zk5I/x0eLP8dHiz/HR4s/zgpLh0e' +
      'LP8dHiz/HR4s//zLs//8y7X/HR4s/x0eLP83PWv/HR4s/yktUv/8y7T//My1//zMtf/8zbb//Mu0//vNtf/8zbX/+820//zM' +
      'tf/8zbX//M21//vMtP/8zLT//M22//vMtf/9zLb//My0//zMtP/8y7P//Mu0//zMtP/8zLT//M21//vMtf/8zbb/HR4s/ykt' +
      'Uv8pLVL/Nz1r/yktUv8dHiz//Mqz//rJsf8dHiz/HR4s/x0eLP85KS4dHiz/HR4s/x0eLP/8zLX/+8u1/9yXhP8dHiz/Nz1r' +
      '/x0eLP/7zLX//6m6//+puv//qbr//6m6//vMtP/7zLX//M21//zMtv/8zbT//My0//zLtP/8zbX/+821//zMtf/7zbX/+8y0' +
      '//zLtP/8y7T/+8y0//zNtP/7zLX//M20//+puv//qbr//6m6/x0eLP8pLVL/KS1S/zc9a/8dHiz/36GN//3Ntv/7y7T/HR4s' +
      '/x0eLP8dHiz/OikuHR4s/x0eLP8dHiz//My1//zKs//8yLH/HR4s/zc9a/8dHiz/HR4s//+puv//qbr//6m6//+puv/8zLT/' +
      '/M21//zNtf/8zbX/+8u0//zMtP/8zLT/+821//zMtP/7zLT/+8y0//vMtP/8zLT//Myz//zMtf/8zbT/+8y0//zMtP//qbr/' +
      '/6m6/x0eLP8dHiz/KS1S/zc9a/8pLVL/HR4s//zIr//8y7P/+smy/x0eLP8dHiz/HR4s/zspLh0eLP9BR3j/HR4s//fKsv/7' +
      'y7P/+8uz/x0eLP83PWv/Nz1r/x0eLP8dHiz//My1//zMtf/7y7T//Muz//zMtP/7zLT/+8y0//vMtP/8zLX/+8y0//vLs//7' +
      'zLT//Mu0//zMtf/8zLT/+8y0//zMtP/7zLX//c21//zMtf/8zLT//My0//zNtf8dHiz/KS1S/yktUv83PWv/HR4s/x0eLP/7' +
      'ybL//My0//bDqv8dHiz/Nz1r/x0eLP88KS4dHiz/QUd4/x0eLP8dHiz/+cuz//vLtP/7zLb/HR4s/x0eLP8pLVL/HR4s/x0e' +
      'LP/8zLT//My0//vMtf/7zLP//My0//vMtf/7zLP/+8uz//vMtP/7zLT//My0//vMs//8zLX//My0//zMtf/9zbX//M20//vM' +
      'tP/8zLT//My0//zNtv8dHiz/HR4s/yktUv8pLVL/HR4s/x0eLP/7y7T/+sqy//nLtf8dHiz/HR4s/zc9a/8dHiz/PSkuHR4s' +
      '/0FHeP83PWv/HR4s/x0eLP/5zLb/+cy2//rGrv8dHiz/HR4s/x0eLP8dHiz/HR4s//vLtf/7zLT//M2z//vMs//8zLT//Mu0' +
      '//vMs//8zLP/mlpT/5paU/+aWlP/+8uz//zMtf/7zLP//My0//zMtf/8zbT/+8y0//3Ntv8dHiz/HR4s/yktUv8dHiz/HR4s' +
      '/x0eLP/5xav/+cu1//rHsP8dHiz/HR4s/zc9a/83PWv/HR4s/z4pLh0eLP9BR3j/Nz1r/yAjRP8dHiz/HR4s/x0eLP8dHiz/' +
      'HR4s/x0eLP8dHiz/HR4s/x0eLP/8y7P/+8y1//zMtP/8zLT//My0//vMs//7zLT/+8y0//vLtP/8zLT/+8y0//vMtf/9zbX/' +
      '/My0//zMtP/8zbb//M21//zNtf/9zbb/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/yAjRP83PWv/' +
      'QUd4/x0eLP8/KS4dHiz/Nz1r/0FHeP8gI0T/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP/70bv/+8uz//zMtv/7' +
      'zLT//c20//zMtP/8zbX/+8y0//zNtf/7y7P/+8y0//vMtP/8zLT/+8y0//zMtP/8zLT//My1//vLs//8zLX//M22//vLs//7' +
      '0Lz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8gI0T/Nz1r/0FHeP8dHiz/QCkuHR4s/zc9a/9BR3j/ICNE/x0e' +
      'LP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8dHiz/HR4s/x0eLP/8zLX/+8u0//zNtP/8zbX//M22//zNtf/8zbb//My1//zM' +
      'tf/8zbT/+8y0//zLtP/8zLX//M21//zMtf/8y7T//M64//vLs/8dHiz/HR4s/x0eLP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP8dHiz/ICNE/0FHeP83PWv/HR4s/0EpLh0eLP83PWv/Nz1r/0FHeP8dHiz/ICNE/yAjRP8gI0T/ICNE/xcYJ/8gI0T/ICNE' +
      '/x0eLP8dHiz/HR4s/x0eLP/7z7n//Mu0//zJsf/8zbX/+8yz//zNt//7y7T/+sq0//vMtf/7y7P//M64//zKsf/7zLT/+864' +
      '/x0eLP8dHiz/HR4s/x0eLP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/HR4s/yAjRP9BR3j/Nz1r/x0eLP9CKS4dHiz/' +
      'ICNE/yAjRP9BR3j/HR4s/yAjRP8gI0T/HR4s/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/x0eLP8dHiz/HR4s/x0eLP8dHiz/' +
      'JBMS/8BwZf+8aWD/vm1i/71uZP+9bWL/wXRp/xIIDP8dHiz/HR4s/x0eLP8dHiz/HR4s/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/x0eLP8gI0T/ICNE/x0eLP83PWv/Nz1r/yAjRP8dHiz/QykPHR4s/x0eLP8gI0T/ICNE/x0eLP8gI0T/ICNE/x0eLP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/xcYJ/8XGCf/QzsKFAUM/ycVF/+7bWH/vW5k/7psYf+8bmP/vm5i/71xZf8QBAv/FgcO/0NI' +
      'DxcYJ/8XGCf/ICNE/yAjRP8gI0T/ICNE/yAjRP8dHiz/ICNE/yAjRP8dHiz/Nz1r/xcYJ/8dHiz/HR4s/0QqDR0eLP8dHiz/' +
      'ICNE/x0eLP8gI0T/ICNE/x0eLP8gI0T/ICNE/yAjRP8gI0T/Fxgn/xcYJ/9EOg1MVH7/TFR+/0xUfv/NhHD/z4t3/86IdP/Q' +
      'iXX/0o56/86Gcv8aChH/TFR+/0xUfv9MVH7/REkNFxgn/xcYJ/8XGCf/ICNE/yAjRP8gI0T/HR4s/yAjRP8gI0T/HR4s/xcY' +
      'J/8dHiz/HR4s/0UrCx0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/RTcSAAAA/w8ECf8dHiz/' +
      'TFR+/8bO8P9MVH7/TFR+/+mrkv/rr5j/6rCZ/+qtk//rtJ//TFR+/0xUfv/GzvD/xs7w/0xUfv8AAAD/RUoLHR4s/x0eLP8d' +
      'Hiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP9GLQQdHiz/HR4s/x0eLP8XGCf/RjYUHR4s/x0eLP8dHiz/TFR+' +
      '/8bO8P/GzvD/xs7w/0xUfv9MVH7/+8y1//vMtv/6zbb/TFR+/0xUfv/GzvD/xs7w/8bO8P9MVH7/TFR+/xcYJ/9GTgQXGCf/' +
      'HR4s/x0eLP8dHiz/RzUWHR4s/x0eLP+ttdv/rbXb/0xUfv/GzvD/xs7w/8bO8P/GzvD/TFR+/0xUfv/2yLP/TFR+/0xUfv/G' +
      'zvD/xs7w/8bO8P/GzvD/xs7w/0xUfv+ttdv/Fxgn/0g0GR0eLP8dHiz/rbXb/6212/+ttdv/TFR+/8bO8P/GzvD/xs7w/8bO' +
      '8P/GzvD/TFR+/0xUfv9MVH7/xs7w/8bO8P/GzvD/xs7w/8bO8P/GzvD/rbXb/6212/+ttdv/Fxgn/xcYJ/9JMhwXGCf/Fxgn' +
      '/x0eLP8dHiz/rbXb/6212/+ttdv/TFR+/8bO8P/GzvD/xs7w/8bO8P9MVH7/TFR+/0xUfv9MVH7/TFR+/8bO8P/GzvD/xs7w' +
      '/8bO8P9MVH7/rbXb/6212/94hbb/rbXb/xcYJ/8XGCf/SjEeFxgn/xcYJ/99ibz/2uD3/6212/+ttdv/rbXb/6212/9MVH7/' +
      'xs7w/8bO8P/GzvD/TFR+/0xUfv9mdab/xtDv/6212/9MVH7/TFR+/8bO8P/GzvD/xs7w/0xUfv+ttdv/rbXb/3iFtv94hbb/' +
      '1t31/xcYJ/8XGCf/SzEeFxgn/6212//a4Pf/fYm8/32JvP+ttdv/rbXb/6212/+ttdv/TFR+/8bO8P9MVH7/rbXb/6212/9m' +
      'dab/xtDv/6212/+ttdv/rbXb/0xUfv/GzvD/TFR+/6212/+ttdv/rbXb/3iFtv94hbb/eIW2/9bd9f8XGCf/TDAgFxgn/621' +
      '2/99ibz/2uD3/32JvP99ibz/rbXb/6212/+ttdv/rbXb/6212/9MVH7/rbXb/6212/+ttdv/ZnWm/8bQ7/8jLEv/rbXb/621' +
      '2/+ttdv/TFR+/6212/+ttdv/rbXb/6212/94hbb/eIW2/3iFtv/W3fX/Fxgn/xcYJ/9NLyIXGCf/rbXb/6212//a4Pf/fYm8' +
      '/32JvP99ibz/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/ZnWm/8bQ7/+ttdv/rbXb/6212/+ttdv/rbXb' +
      '/6212/+ttdv/rbXb/6212/94hbb/eIW2/3iFtv94hbb/1t31/xcYJ/8XGCf/Ti8iFxgn/6212//a4Pf/fYm8/32JvP99ibz/' +
      'fYm8/6212/9YZpD/WGaQ/1hmkP9YZpD/WGaQ/1hmkP+ttdv/rbXb/2Z1pv/G0O//rbXb/6212/+ttdv/WGaQ/1hmkP9YZpD/' +
      'WGaQ/1hmkP9YZpD/eIW2/3iFtv94hbb/eIW2/3iFtv/W3fX/Fxgn/08uJBcYJ/+ttdv/rbXb/32JvP99ibz/fYm8/32JvP99' +
      'ibz/rbXb/1hmkP/Bze//wc3v/8HN7//Bze//WGaQ/6212/+ttdv/ZnWm/8bQ7/+ttdv/rbXb/6212/9YZpD/wc3v/8HN7//B' +
      'ze//wc3v/1hmkP94hbb/eIW2/3iFtv94hbb/eIW2/3iFtv+ttdv/Fxgn/1AtJRcYJ/+ttdv/rbXb/6212/99ibz/fYm8/32J' +
      'vP99ibz/fYm8/6212/9YZpD/wc3v/8HN7//Bze//wc3v/1hmkP+ttdv/rbXb/2Z1pv/G0O//IyxL/6212/+ttdv/WGaQ/8HN' +
      '7//Bze//wc3v/8HN7/9YZpD/eIW2/3iFtv94hbb/eIW2/3iFtv94hbb/eIW2/xcYJ/9RLiUXGCf/fYm8/32JvP99ibz/fYm8' +
      '/xcYJ/99ibz/rbXb/6212/90gav/dIGr/3SBq/90gav/dIGr/3SBq/+ttdv/rbXb/2Z1pv/G0O//rbXb/6212/+ttdv/dIGr' +
      '/3SBq/90gav/dIGr/3SBq/90gav/eIW2/3iFtv8XGCf/eIW2/3iFtv94hbb/eIW2/6212/8XGCf/Ui0mEgUN/xcYJ/8XGCf/' +
      'Fxgn/32JvP99ibz/Fxgn/32JvP+ttdv/rbXb/1hmkP9YZpD/wc3v/8HN7/9YZpD/WGaQ/6212/+ttdv/ZnWm/8bQ7/+ttdv/' +
      'rbXb/6212/9YZpD/WGaQ/8HN7//Bze//WGaQ/1hmkP94hbb/eIW2/xcYJ/99ibz/eIW2/6212/+ttdv/Fxgn/x4NFf9TLSYc' +
      'CRH/FxAQ//zLs//7zLP/Fxgn/x0eLP8XGCf/rbXb/6212/+ttdv/rbXb/6212/9YZpD/WGaQ/6212/+ttdv/rbXb/6212/9m' +
      'dab/xtDv/6212/+ttdv/rbXb/6212/+ttdv/WGaQ/1hmkP+ttdv/eIW2/3iFtv94hbb/Fxgn/32JvP99ibz/fYm8/xcYJ/8d' +
      'Hiz/EgYK/1QtJhYHDv/8zLP//My2//3Mtf/7zLT//Mu0/xcYJ/8XGCf/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/621' +
      '2/+ttdv/rbXb/2Z1pv/G0O//IyxL/6212/+ttdv/rbXb/6212/+ttdv/rbXb/3iFtv94hbb/eIW2/xcYJ/8XGCf/fYm8/32J' +
      'vP8dHiz/HR4s//3LtP8ZBw//VSwoFwcN/xYIDv/8y7T/+8u0//zNtf/6y7L//M22//vNuP8XGCf/rbXb/6212/+ttdv/rbXb' +
      '/6212/+ttdv/rbXb/6212/+ttdv/rbXb/2Z1pv/G0O//rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/3iFtv94hbb/eIW2' +
      '/xcYJ/99ibz/HR4s/x0eLP8dHiz//Mu0//vMtf8XBw7/AAAA/1YsKBYGDf8TCA7/+8qy//zNtf/8zLP//My1//vOuP/7zrf/' +
      'Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn///giv//4Ir//+CK///giv/sr0n/Fxgn/xcYJ/8XGCf/' +
      'Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8dHiz/HR4s/x0eLP/8zbb/+8y0//zMtv/7y7X/EgUL/xgID/9XLCgSBQv/GQkR//zNtf/7' +
      'y7T//Muz//vJsf/BdGn//tjD/xcYJ/8XGCf/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/xcYJ//sr0n/KiY5/yomOf8q' +
      'Jjn/7K9J/xcYJ/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8gI0T/Fxgn//zNuP/Cem7//Mu0//zMtP/7y7T/+sq0/xsHEf8T' +
      'Bgz/WC0mGgoS//fLtf/7zLX//Muz//zLtP/7zLj/u2hc/xcYJ/8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/xcY' +
      'J//sr0n/KiY5/yomOf8qJjn/7K9J/xcYJ/8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/xcYJ//8y7T/+8uz//vL' +
      'tP/8y7T/9dHA/xEGC/9ZLSYTBQz/FwsP//fUw//8zLP//c22//vIsf/6ybP/Fxgn/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/Fxgn/+yvSf/sr0n/7K9J/+yvSf/sr0n/Fxgn/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8XGCf//My3' +
      '//zKsv/8zbb/+smy//TTwv8MBwf/HAoR/1ouJBIGC/8QAgn/99LA//bKtf/3zrv/Fxgn/yktUv8XGCf/Fxgn/xcYJ/8XGCf/' +
      'Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/' +
      'KS1S/xcYJ//30L7/9su2//fNuv8iChP/EAQK/1svIhsIEf8SBQv/FQcN/xUHDf8XGCf/KS1S/zc9a/83PWv/Nz1r/zc9a/8g' +
      'I0T/KS1S/ztAbv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv83PGn/Nzxp/zc8af83PGn/KS1S/yktUv83PWv/Nz1r/zc9a/8p' +
      'LVL/Fxgn/xYHDf8UBQz/FAcN/xsIEP9cMhwXGCf/KS1S/yktUv83PWv/Nz1r/zc9a/83PWv/ICNE/yktUv87QG7/O0Bu/ztA' +
      'bv87QG7/KS1S/yAjRP8pLVL/Nzxp/zc8af83PGn/Nzxp/yAjRP8pLVL/Nz1r/zc9a/83PWv/KS1S/yktUv8XGCf/XTIcFxgn' +
      '/yktUv83PWv/Nz1r/zc9a/83PWv/ICNE/yktUv87QG7/O0Bu/ztAbv87QG7/O0Bu/yktUv8gI0T/KS1S/zc8af83PGn/Nzxp' +
      '/zc8af83PGn/ICNE/yktUv83PWv/Nz1r/zc9a/8pLVL/Fxgn/14xHhcYJ/8pLVL/KS1S/zc9a/83PWv/Nz1r/zc9a/8gI0T/' +
      'KS1S/ztAbv87QG7/O0Bu/ztAbv87QG7/KS1S/yAjRP8pLVL/Nzxp/zc8af83PGn/Nzxp/zc8af8gI0T/KS1S/zc9a/83PWv/' +
      'Nz1r/yktUv8pLVL/Fxgn/18xHhcYJ/8pLVL/Nz1r/zc9a/83PWv/Nz1r/zc9a/8gI0T/KS1S/ztAbv87QG7/O0Bu/ztAbv87' +
      'QG7/KS1S/yAjRP8pLVL/KS1S/zc8af83PGn/Nzxp/zc8af83PGn/ICNE/zc9a/83PWv/Nz1r/zc9a/8pLVL/Fxgn/2AwIBcY' +
      'J/8pLVL/KS1S/zc9a/83PWv/Nz1r/zc9a/8gI0T/KS1S/ztAbv87QG7/O0Bu/ztAbv87QG7/O0Bu/yktUv8gI0T/KS1S/ykt' +
      'Uv83PGn/Nzxp/zc8af83PGn/Nzxp/yAjRP8pLVL/Nz1r/zc9a/83PWv/KS1S/yktUv8XGCf/YS8iFxgn/yktUv8pLVL/Nz1r' +
      '/zc9a/83PWv/Nz1r/zc9a/8gI0T/KS1S/ztAbv87QG7/O0Bu/ztAbv87QG7/O0Bu/yktUv8gI0T/KS1S/yktUv83PGn/Nzxp' +
      '/zc8af83PGn/Nzxp/yAjRP8pLVL/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/Fxgn/2IwICktUv8pLVL/Nz1r/zc9a/83PWv/' +
      'Nz1r/zc9a/8gI0T/KS1S/ztAbv87QG7/O0Bu/ztAbv87QG7/O0Bu/yktUv8gI0T/KS1S/yktUv83PGn/Nzxp/zc8af83PGn/' +
      'Nzxp/zc8af8gI0T/KS1S/yktUv83PWv/KS1S/yktUv8XGCf/YzAgFxgn/xcYJ/8kJ0b/JCdG/yQnRv8kJ0b/JCdG/yQnRv8k' +
      'J0b/JCdG/ztAbv87QG7/O0Bu/ztAbv87QG7/KS1S/yAjRP8pLVL/KS1S/zc8af83PGn/Nzxp/zc8af83PGn/JCdG/yQnRv8k' +
      'J0b/JCdG/yQnRv8XGCf/Fxgn/xcYJ/9kMxoXGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/JCdG/yQnRv8kJ0b/JCdG/yQn' +
      'Rv8kJ0b/JCdG/yQnRv8kJ0b/JCdG/yQnRv8kJ0b/JCdG/yQnRv8XGCf/Fxgn/xcYJ/8XGCf/FQcN/2UzGhQGDP8ZDg7//My0' +
      '//rKtP/7zLX/+8y0//vNtP/8zbb/+821/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn//vLtP/8zLX//My0' +
      '//zMtP/8zLX/+8y0/xsLEf8VBw7/ZjMLFQcN/xsOEP/7yrP/+suz//vNtf/8zbb/+821//vNtf/8zLb/tpGE/xQGDf9mQgsW' +
      'Bg3/wqSV//zLs//7y7T//Mu0//zMtf/7zLX/+8yz//vLtf8dDBP/FQcO/2czCxUHDf8aDQ//+8y1//zNtv/7zbb//M21//zN' +
      'tf/8zbb/+8u0/7mUhv8VBg3/Z0ILFgcO/8Sml//7y7T//My1//zMtP/8zLT//My1//vNt//7zbb/GAoR/xUHDf9oMwsTBgz/' +
      'HQ8S/8Z4av/7ybL//M22//vNtf/7zbb/+8y2/xcYJ/+HZVj/EwUM/2hCCxQGDP9vT0D/Fxgn//vKs//7y7P/+821//zNtv/7' +
      'y7X/wm9g/yAMFP8SBgz/aTILFxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/KS1S/xcYJ/9pQwsXGCf/KS1S' +
      '/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/2oxDRcYJ/8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/' +
      'KS1S/yktUv8pLVL/Fxgn/xcYJ/9qQg0XGCf/Fxgn/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8X' +
      'GCf/azAOFxgn/yktUv8pLVL/d32p/3d9qf93fan/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/xcYJ/9rQg4XGCf/KS1S' +
      '/yktUv8pLVL/KS1S/zc9a/83PWv/Nz1r/3d9qf93fan/d32p/yktUv8pLVL/Fxgn/2wwDhcYJ/8pLVL/Nz1r/1tklf83PWv/' +
      'Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8XGCf/bEIOFxgn/yktUv83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83' +
      'PWv/Nz1r/1tklf83PWv/KS1S/xcYJ/9tMA4XGCf/KS1S/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9' +
      'a/8pLVL/Fxgn/21CDhcYJ/8pLVL/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8XGCf/bjAO' +
      'Fxgn/yktUv83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/xcYJ/9uQg4XGCf/KS1S/zc9a/83' +
      'PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/Fxgn/28wDhcYJ/8jJ0X/IydF/yMnRf8jJ0X/IydF/yMn' +
      'Rf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8XGCf/b0IOFxgn/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF' +
      '/yMnRf8jJ0X/IydF/xcYJ/9wMA0XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/' +
      'cEMNFxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/w==' },
    SP: { name: "專家", pixels:
      'FT4IMCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8WOxAwISH/MCEh/zAhIf8wISH/pXVY/6V1WP+ldVj/pXVY/6V1' +
      'WP+ldVj/pXVY/zAhIf8wISH/MCEh/zAhIf8wISH/FzcWMCEh/zAhIf8wISH/MCEh/zAhIf+ldVj/pXVY/6V1WP+ldVj/pXVY' +
      '/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/MCEh/xg2GTAhIf8wISH/pXVY/6V1WP+ldVj/' +
      'pXVY/6V1WP+ldVj/pXVY/6V1WP+2hGb/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/' +
      'MCEh/zAhIf8ZNBwwISH/MCEh/zAhIf+ldVj/pXVY/6V1WP+ldVj/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2' +
      'hGb/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/GjMfMCEh/zAhIf+ldVj/pXVY/6V1' +
      'WP+ldVj/toRm/7aEZv+2hGb/kGJL/5BiS/+QYkv/kGJL/5BiS/+QYkv/toRm/7aEZv+2hGb/pXVY/6V1WP+ldVj/pXVY/7mH' +
      'af+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/MCEh/xsxIjAhIf8wISH/MCEh/6V1WP+ldVj/pXVY/7aEZv+2hGb/toRm' +
      '/5BiS/+QYkv/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/kGJL/5BiS/+2hGb/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/uYdp' +
      '/6V1WP+ldVj/pXVY/6V1WP+ldVj/MCEh/zAhIf8cMCQwISH/MCEh/6V1WP+ldVj/pXVY/6V1WP+2hGb/toRm/5BiS/+QYkv/' +
      'toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/5BiS/+5h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/' +
      'uYdp/7mHaf+ldVj/pXVY/6V1WP+ldVj/MCEh/zAhIf8dLyUwISH/MCEh/6V1WP+ldVj/pXVY/7aEZv+2hGb/kGJL/5BiS/+2' +
      'hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+QYkv/uYdp/7mHaf+5h2n/uYdp/7mHaf+5' +
      'h2n/uYdp/7mHaf+5h2n/uYdp/6V1WP+ldVj/pXVY/6V1WP8wISH/Hi8mMCEh/6V1WP+ldVj/pXVY/7aEZv+QYkv/kGJL/7aE' +
      'Zv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+QYUn/kGFJ/5BhSf+QYUn/kGJL/7mHaf+5h2n/uYdp/7mH' +
      'af+5h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/pXVY/6V1WP+ldVj/MCEh/zAhIf8fLigwISH/pXVY/6V1WP+ldVj/toRm' +
      '/5BiS/+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/kGFJ/5BhSf+2hGb/toRm/6V1WP+TY0r/kGJL' +
      '/5NjSv+5h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/uYdp/6V1WP+ldVj/pXVY/zAhIf8wISH/IC0p' +
      'MCEh/6V1WP+ldVj/pXVY/7aEZv/Xp4r/16eK/9eniv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/5BhSf+2hGb/' +
      'toRm/6V1WP+ldVj/pXVY/5NjSv+TY0r/kGJL/5NjSv+TY0r/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/' +
      'uYdp/6V1WP+ldVj/pXVY/zAhIf8hLSowISH/pXVY/6V1WP+2hGb/16eK/9eniv/Xp4r/16eK/7aEZv+2hGb/toRm/7aEZv+2' +
      'hGb/toRm/7aEZv+QYUn/toRm/7aEZv+ldVj/pXVY/6V1WP+TY0r/k2NK/5NjSv+TY0r/kGJL/5NjSv+TY0r/k2NK/7mHaf+5' +
      'h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/pXVY/6V1WP+ldVj/MCEh/zAhIf8iLCswISH/pXVY/6V1WP+2hGb/16eK/9en' +
      'iv/Xp4r/16eK/9eniv+2hGb/toRm/9upiv/bqYr/toRm/7aEZv+QYUn/toRm/7aEZv+ldVj/pXVY/6V1WP+ldVj/k2NK/5Nj' +
      'Sv+TY0r/k2NK/5NjSv+QYkv/kGJL/5NjSv+TY0r/k2NK/7mHaf+5h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+ldVj/pXVY/6V1' +
      'WP8wISH/IywrMCEh/6V1WP+ldVj/toRm/9eniv/Xp4r/16eK/9eniv+2hGb/toRm/9upiv/bqYr/26mK/9upiv/bqYr/toRm' +
      '/7aEZv/grpD/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/5NjSv+TY0r/k2NK/5NjSv+QYkv/kGJL/5NjSv+TY0r/uYdp' +
      '/7mHaf/grpD/uYdp/7mHaf+5h2n/pXVY/6V1WP+ldVj/MCEh/yQrLTAhIf+ldVj/pXVY/7aEZv+QYkv/16eK/9eniv/Xp4r/' +
      '16eK/7aEZv+2hGb/26mK/9upiv/bqYr/26mK/9upiv+2hGb/4K6Q/+CukP+ldVj/pXVY/6V1WP+ldVj/pXVY/zAhIf8wISH/' +
      'MCEh/5NjSv+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+FWUL/4K6Q/+CukP/grpD/uYdp/7mHaf+5h2n/pXVY/6V1WP+ldVj/' +
      'MCEh/yUrLTAhIf+ldVj/pXVY/7aEZv+2hGb/toRm/7aEZv+2hGb/jF1F/7aEZv+2hGb/toRm/9upiv/bqYr/toRm/7aEZv+l' +
      'dVj/4K6Q/6V1WP+ldVj/pXVY/6V1WP+ldVj/MCEh//zMtf/8zbT/+8y0/zAhIf+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+F' +
      'WUL/uYdp/+CukP+5h2n/uYdp/7mHaf+5h2n/pXVY/6V1WP+ldVj/MCEh/yYrLTAhIf+ldVj/toRm/7aEZv+2hGb/toRm/7aE' +
      'Zv+MXUX/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/+8y0//vM' +
      'tP/9zbX/+821//vNtP8wISH/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/hVlC/7mHaf+5h2n/uYdp/7mHaf+5h2n/k2NK/6V1' +
      'WP+ldVj/MCEh/ycqLjAhIf+ldVj/pXVY/7aEZv+2hGb/toRm/7aEZv+MXUX/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm' +
      '/7aEZv+LXkf/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/MCEh//zLtP/8zLT//My0//vMtf/7zLX/MCEh/5NjSv+TY0r/k2NK' +
      '/5NjSv+TY0r/k2NK/4VZQv+TY0r/uYdp/7mHaf+5h2n/uYdp/7mHaf+ldVj/pXVY/zAhIf8oKi8wISH/pXVY/6V1WP+2hGb/' +
      'toRm/7aEZv+MXUX/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+LXkf/i15H/6V1WP+ldVj/pXVY/6V1WP+ldVj/' +
      'MCEh//zMtP/8zLT//My0//vMtP/8zLT//My1//3Mtf8wISH/k2NK/5NjSv+TY0r/k2NK/5NjSv+FWUL/k2NK/5NjSv+5h2n/' +
      'uYdp/7mHaf+5h2n/k2NK/6V1WP+ldVj/MCEh/ykqLzAhIf+ldVj/pXVY/7aEZv+2hGb/toRm/4xdRf+2hGb/toRm/7aEZv+2' +
      'hGb/toRm/7aEZv+LXkf/i15H/4teR/+LXkf/i15H/6V1WP+ldVj/pXVY/6V1WP/7zLP//My0//zLtP/8zLP//Muz//zLs//7' +
      'y7T//My0/zAhIf+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+FWUL/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/k2NK/6V1WP8w' +
      'ISH/KiovMCEh/6V1WP+2hGb/toRm/7aEZv+MXUX/toRm/7aEZv+2hGb/toRm/7aEZv+LXkf/i15H/4teR/+LXkf/i15H/6V1' +
      'WP+ldVj/pXVY/6V1WP+ldVj/MCEh//zMtv/8zLT/+8u0//zMtP/8zLT//My0//vMtf/8zLT/MCEh/6V1WP+TY0r/k2NK/5Nj' +
      'Sv+TY0r/k2NK/4VZQv+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/pXVY/zAhIf8rKTAwISH/pXVY/6V1WP+2hGb/toRm' +
      '/7aEZv+MXUX/toRm/7aEZv+2hGb/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/MCEh/6V1WP+ldVj/pXVY/6V1WP+ldVj//My0' +
      '//zMtP/7y7P/+8uz//zMtP/8zLT/+8y0//zMtP/7zLT/+8y0/zAhIf+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+FWUL/k2NK' +
      '/5NjSv+TY0r/k2NK/5NjSv+TY0r/k2NK/zAhIf8sKTAwISH/pXVY/6V1WP+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+LXkf/' +
      'i15H/4teR/+LXkf/i15H/4teR/8wISH//My0/zAhIf+ldVj/pXVY/6V1WP8wISH//Mu0//zMtP/8zLT//Muz//vMtP/7y7P/' +
      '+8y0//zNtf/8zLT//My0/zAhIf+ldVj/k2NK/5NjSv+TY0r/k2NK/5NjSv+FWUL/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/' +
      'k2NK/zAhIf8tKTAwISH/pXVY/6V1WP+2hGb/toRm/7aEZv+2hGb/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/i15H/zAhIf/7' +
      'y7T/+8y1/zAhIf+ldVj/pXVY/6V1WP8wISH/+8uz//vMs//7y7P/+suy//zMs//7zLT//Muz//vLtP/8zLT//My0//vMs/8w' +
      'ISH/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/hVlC/5NjSv+TY0r/k2NK/5NjSv+TY0r/k2NK/zAhIf8uKTAwISH/pXVY/7aE' +
      'Zv+2hGb/toRm/7aEZv+LXkf/i15H/4teR/+LXkf/i15H/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/zAhIf+ldVj/pXVY/zAh' +
      'If/7y7P//My0//vLs//7zLP//Myz//vMtf/7y7P/+8u0/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf+TY0r/k2NK/5Nj' +
      'Sv+TY0r/k2NK/4VZQv+TY0r/k2NK/5NjSv+TY0r/k2NK/zAhIf8vKTAwISH/pXVY/7aEZv+2hGb/i15H/4teR/+LXkf/i15H' +
      '/4teR/+LXkf/i15H/4teR/8wISH/+8uz//zLtP/8zLX/+8y0/3dQPf93UD3/d1A9/zAhIf/7y7P/+8uy//zMtP/7zLT/+8y0' +
      '//zNtf93UD3/d1A9//vMs//8zLT/+8yz//zMs//7zLT/MCEh/5NjSv+TY0r/k2NK/5NjSv+TY0r/k2NK/4VZQv+TY0r/k2NK' +
      '/5NjSv+TY0r/k2NK/zAhIf8wKTAwISH/pXVY/7aEZv+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/zAhIf/9zbX/' +
      '/My0//vLs//7y7T//My1//zMtf+ldVj/MCEh/zAhIf/8y7L/+8uz//vLs//7y7P/+8u0//zMtP/8zbT//My0//zMtP/8zLX/' +
      '/My0//vLtP/8zbX/MCEh/6V1WP+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+FWUL/k2NK/5NjSv+TY0r/k2NK/zAhIf8xKTAw' +
      'ISH/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/MCEh//zNtf/7zLT/+8uz//vLtP/7zLT/NiIj//zMtP8w' +
      'ISH/+8uz//vLtP/8y7P//My0//zLs//8zLP//My0//zMtP/9zbT//M21//zMtf82IiP/+8u0//zMtP/8zLT//M22/zAhIf+T' +
      'Y0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/hVlC/5NjSv+TY0r/MCEh/zAhIf8yKS8wISH/i15H/4teR/+LXkf/i15H/4te' +
      'R/+LXkf/i15H/4teR/8wISH/NiIj/zYiI/82IiP/NiIj/zYiI/82IiP/NiIj/zYiI/82IiP/+8u0//zLs//7zLP//Myz//vL' +
      's//8zLT/+8u0//zMtP/7zLT/NiIj/zYiI/82IiP/NiIj/zYiI/82IiP/NiIj/zYiI/82IiP/k2NK/5NjSv+TY0r/k2NK/5Nj' +
      'Sv+TY0r/k2NK/4VZQv+TY0r/MCEh/zMpLzAhIf+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/zAhIf82IiP/NiIj' +
      '/zYiI/82IiP/NiIj///6+v//+vr/NiIj/zYiI//7y7T/+8u0//zLtP/7zLT//Myz//zLs//8zLT/+8uz//zMtP82IiP/NiIj' +
      '///6+v//+vr/NiIj/zYiI/82IiP/NiIj/zYiI/+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/k2NK/zAhIf8wISH/NCku' +
      'i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/4teR/8wISH//My1/zYiI/82IiP/NiIj/zYiI/82IiP///r6/3lLN/82IiP/' +
      'NiIj/zYiI//8zLP//Muz//vLtP/7zLP//My0//zMtP/9zbX/NiIj/zYiI/82IiP/eUs3///6+v82IiP/NiIj/zYiI/82IiP/' +
      'NiIj/zAhIf+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/MCEh/zUoLzAhIf+LXkf/i15H/4teR/+LXkf/i15H/4teR/+L' +
      'Xkf/i15H/zAhIf/8zLX/onZk/0ErKf9BKyn/QSsp/0ErKf9BKyn/QSsp/0ErKf82IiP///fw//vLs//7y7L//Myz//zLs//7' +
      'zLT//My0//3NtP//9/D/NiIj/0ErKf9BKyn/QSsp/0ErKf9BKyn/QSsp/0ErKf+idmT/MCEh/5NjSv+TY0r/k2NK/5NjSv+T' +
      'Y0r/MCEh/zAhIf8wISH/NiguMCEh/zAhIf+LXkf/MCEh/zAhIf8wISH/i15H/001Mv9NNTL/MCEh/0ErKf//9/D///fw/zYi' +
      'I/95Szf/eUs3/55nSv95Szf/eUs3/0ErKf9BKyn/+8y1//zLs//8zLT//cy0//zNtf/8zLT//M21/0ErKf9BKyn/eUs3/3lL' +
      'N/+eZ0r/eUs3/3lLN/82IiP///fw///38P9BKyn/k2NK/001Mv9NNTL/k2NK/5NjSv8wISH/MCEh/zcqLDAhIf8PBQr/bVZL' +
      '/zAhIf+LXkf/wo9x/4teR/9NNTL/TTUy//vMtP//9/D/NiIj/55nSv+eZ0r/nmdK/55nSv+eZ0r/NiIj//zMtf9BKyn/QSsp' +
      '/0ErKf9BKyn/QSsp//vMtP9BKyn/+820/zYiI/+eZ0r/nmdK/55nSv+eZ0r/nmdK/zYiI///9/D/+8y1/001Mv9NNTL/k2NK' +
      '/7mHa/+TY0r/MCEh/w0FCP8wISH/OCosFQYN/xUIDf/8y7P/MCEh/4teR//Cj3H/i15H/zAhIf9BKyn//Mu0///38P//9/D/' +
      'NiIj/9qwlf/asJX/2rCV/3lLN//8zLX//M21/0ErKf/7zLT//My0//zNtv/7zLX/QSsp/0ErKf/8zLT//Muz/3lLN//asJX/' +
      '2rCV/9qwlf82IiP///fw///38P8wISH/QSsp/5NjSv+TY0r/uYdr/5NjSv8wISH/HggS/xUGDf85KiwWBw3/DAYH//zMtf8w' +
      'ISH/i15H/8KPcf+LXkf/MCEh/0ErKf/8y7P//Mu1///38P//9/D/nmdK/55nSv+eZ0r//My2//zNtP/8zLT/QSsp//zNtf/7' +
      'zbX//My1//vNtf/7zLT/QSsp//zLtP/7zLT//M20/55nSv+eZ0r/nmdK///38P//9/D//864/zAhIf9BKyn/k2NK/7mHa/+T' +
      'Y0r/MCEh//vLtP8VCA3/FAYN/zoqLBQHDf8SCAr//My1/zAhIf+LXkf/wo9x/4teR/8wISH/QSsp//vKsf/7y7T/+8y0//vL' +
      'tP/8zLT//M21//zNtf/8zbX/+8u0//zMtP9BKyn/+821//zMtP/7zLT/+8y0//vMtP9BKyn//Myz//zMtf/8zbT/+8y0//zM' +
      'tP/8zLT//M22//3Otv/8zLX/MCEh/0ErKf+TY0r/uYdr/5NjSv8wISH/+smy/xYIDf8WBw7/OysqFQgN//fKsv8wISH/i15H' +
      '/8KPcf+LXkf/MCEh/0ErKf/8zLT//My1//zMtf/7y7T//Muz//zMtP/7zLT/+8y0//vMtP9BKyn/+8y0//vLs//7zLT//Mu0' +
      '//zMtf/8zLT/+8y0/0ErKf/7zLX//c21//zMtf/8zLT//My0//zNtf/8zbX//M22/zAhIf9BKyn/k2NK/7mHa/+TY0r/MCEh' +
      '//bDqv8ZCA//PCsqGgsS/xEHC/8wISH/i15H/8KPcf+LXkf/MCEh/xUIDP99V0z/+8y2//+puv/8zLT//6m6//vMs///qbr/' +
      '+8y1//vMs/9BKyn/+8y0//vMtP/8zLT/+8yz//zMtf/8zLT//My1/0ErKf/8zbT/+8y0//+puv/8zLT//6m6//zNtf//qbr/' +
      '/9bA/31XTP+ldVj/k2NK/7mHa/8wISH/+cu1/yAHEv8UBwz/PSwoEAQK/zAhIf+LXkf/wo9x/4teR/+LXkf/MCEh//nTwP99' +
      'V0z/fVdM/31XTP99V0z/fVdM/31XTP9BKyn/QSsp//vMs//8zLP//My0//vLs//7zLP/+8uz//zMtf/7zLP//My0/0ErKf9B' +
      'Kyn/fVdM/31XTP99V0z/fVdM/31XTP99V0z/MCEh/6V1WP+5h2v/k2NK/zAhIf8aCBH/IxAX/z4tJzAhIf+LXkf/i15H/8KP' +
      'cf+LXkf/MCEh/wAAAP/8y7b//My2//zLs//7zLX//My0//zMtP/8zLT/+8yz//vMtP/7zLT/+8u0/6RdTf+kXU3/pF1N//3N' +
      'tf/8zLT//My0//zNtv/8zbX//M21//3Ntv/8y7b//c23//zNt/8AAAD/MCEh/5NjSv+5h2v/k2NK/zAhIf8bCA//MCEh/z8u' +
      'JTAhIf+LXkf/wo9x/4teR/8wISH/FAcN/wAAAP/70bv/+8uz//zMtv/7zLT//c20//zMtP/8zbX/+8y0//zNtf/7y7P/+8y0' +
      '//vMtP/8zLT/+8y0//zMtP/8zLT//My1//vLs//8zLX//M22//vLs//70Lz/AAAA/xUHDv+ldVj/k2NK/7mHa/+TY0r/MCEh' +
      '/zAhIf9ALiowISH/i15H/8KPcf+LXkf/MCEh/3dQPf8aCRD/AAAA//vPuP/8zLX/+8u0//zNtP/8zbX//M22//zNtf/8zbb/' +
      '/My1//zMtf/8zbT/+8y0//zLtP/8zLX//M21//zMtf/8y7T//M64//vLs//6zbb/GxIS/xsIEP8wISH/pXVY/5NjSv+TY0r/' +
      'MCEh/3dQPf93UD3/MCEh/zAhIf8wISH/MCEh/zAhIf9BLh0wISH/i15H/4teR/+LXkf/i15H/zAhIf93UD3/FAcN/xwIEf8S' +
      'BQr/xp6N//vPuf/8y7T//Mmx//zNtf/7zLP//M23//vLtP/6yrT/+8y1//vLs//8zrj//Mqx//vMtP/7zrj/OC0p/xIFCv8d' +
      'CBH/EgYL/0FMDTAhIf8wISH/k2NK/5NjSv8wISH/o3JW/6NyVv+jclb/o3JW/6NyVv93UD3/d1A9/zAhIf9CLxowISH/i15H' +
      '/4teR/+LXkf/MCEh/3dQPf8wISH/MCEh/wAAAP8aBw//EAcK/zAhIf8bBxH/JBMS/8BwZf+8aWD/vm1i/71uZP+9bWL/wXRp' +
      '/xIIDP8TBwz/FwYO/zAhIf8TCAz/AAAA/0JNDjAhIf+TY0r/pXVY/zAhIf+jclb/o3JW/7uKaf+7imn/u4pp/7uKaf+jclb/' +
      'o3JW/zAhIf8wISH/QzABMCEh/0M0ATAhIf9DNg8wISH/MCEh/zAhIf8wISH/7unv/xQFDP8nFRf/u21h/71uZP+6bGH/vG5j' +
      '/75uYv+9cWX/EAQL/41qTv9DRgXu6e//MCEh/zAhIf8wISH/MCEh/0NODTAhIf93UD3/o3JW/6NyVv+jclb/u4pp/7uKaf+7' +
      'imn/u4pp/7uKaf+jclb/d1A9/zAhIf9ENRcwISH/7unv/3xwff/u6e//7unv/+7p7/+Nak7/NSEg/82EcP/Pi3f/zoh0/9CJ' +
      'df/Sjnr/zoZy/41qTv/2473/jWpO/+7p7//u6e//7unv/3xwff/u6e//MCEh/0RODjAhIf93UD3/o3JW/6NyVv9jQjL/u4pp' +
      '/7uKaf+7imn/u4pp/7uKaf+7imn/o3JW/zAhIf8wISH/RTMpMCEh/zAhIf/u6e//7unv/3xwff/u6e//7unv/+7p7/8wISH/' +
      'jWpO/+u1n//pq5L/66+Y/+qwmf/qrZP/jWpO//bjvf/2473/MCEh/+7p7//u6e//7unv/3xwff/u6e//7unv/zAhIf8wISH/' +
      'MCEh/3dQPf93UD3/o3JW/6NyVv9jQjL/o3JW/7uKaf+7imn/u4pp/7uKaf+jclb/d1A9/zAhIf9GMiowISH/MCEh/+7p7//u' +
      '6e//fHB9///5+///+fv/7unv/+7p7/8wISH/9uO9/41qTv/8zbf/+8y1//vMtv+Nak7/9uO9//bjvf/2473/MCEh/+7p7//u' +
      '6e////n7///5+/98cH3/7unv/+7p7/8wISH/MCEh/3dQPf93UD3/o3JW/6NyVv9jQjL/o3JW/6NyVv+7imn/u4pp/7uKaf+j' +
      'clb/d1A9/zAhIf9HMikwISH/7unv/9TL1//u6e//fHB9///5+///+fv/7unv/+7p7/8wISH/9uO9//bjvf+Nak7/9s+7/41q' +
      'Tv/2473/9uO9//bjvf/2473/MCEh/+7p7//u6e////n7///5+/98cH3/7unv/9TL1//u6e//MCEh/zAhIf93UD3/d1A9/6Ny' +
      'Vv+jclb/Y0Iy/6NyVv+7imn/o3JW/6NyVv+jclb/MCEh/0gxKjAhIf/u6e//7unv/9TL1//u6e//fHB9///5+///+fv/7unv' +
      '/zAhIf/2473/9uO9//bjvf/2473/jWpO//bjvf/2473/9uO9//bjvf/2473/9uO9/zAhIf/u6e////n7///5+/98cH3/7unv' +
      '/9TL1//u6e//7unv/zAhIf8wISH/d1A9/6NyVv+jclb/o3JW/2NCMv+jclb/o3JW/6NyVv93UD3/MCEh/0kwKzAhIf/79vr/' +
      '7unv/9TL1//Uy9f/1MvX///5+/98cH3/fHB9/+7p7/8wISH/9uO9//bjvf+Nak7/jWpO/41qTv+Nak7/jWpO//bjvf/2473/' +
      '9uO9//bjvf8wISH/7unv/3xwff98cH3///n7/9TL1//Uy9f/1MvX/+7p7//79vr/MCEh/zAhIf8wISH/o3JW/6NyVv9jQjL/' +
      'o3JW/6NyVv+jclb/d1A9/zAhIf9KMCEwISH/+/b6/+7p7//Uy9f/1MvX///5+///+fv/fHB9/+7p7//u6e//MCEh//bjvf+N' +
      'ak7/4sad/41qTv+Nak7/jWpO/+LGnf/ixp3/jWpO//bjvf+Nak7/MCEh/+7p7//u6e//fHB9///5+///+fv/1MvX/9TL1//u' +
      '6e//+/b6/zAhIf9KUwcwISH/d1A9/2NCMv+jclb/d1A9/3dQPf8wISH/Sy8jMCEh//v2+v/u6e//7unv/9TL1//Uy9f///n7' +
      '/3xwff//+fv/7unv/+7p7/8wISH/jWpO/+LGnf/ixp3/jWpO/41qTv+Nak7/4sad/+LGnf/ixp3/jWpO/41qTv8wISH/7unv' +
      '/+7p7///+fv/fHB9///5+//Uy9f/1MvX/+7p7//u6e//+/b6/zAhIf9LUwYwISH/o3JW/6NyVv93UD3/d1A9/zAhIf9MLykw' +
      'ISH/+/b6/+7p7//u6e//1MvX/9TL1///+fv///n7/3xwff/u6e//7unv/+7p7/8wISH/4sad/+LGnf+1lW3/8tmv/+LGnf/i' +
      'xp3/4sad/+LGnf/ixp3/MCEh/+7p7//u6e//7unv/3xwff//+fv///n7/9TL1//Uy9f/7unv/+7p7//79vr/MCEh/zAhIf8w' +
      'ISH/o3JW/6NyVv93UD3/MCEh/00uKjAhIf/79vr/7unv/+7p7//Uy9f/1MvX/9TL1///+fv///n7/3xwff/u6e//7unv/+7p' +
      '7/8wISH/4sad/+LGnf+1lW3/8tmv/4VlSP/ixp3/4sad/+LGnf/ixp3/MCEh/+7p7//u6e//7unv/3xwff//+fv///n7/9TL' +
      '1//Uy9f/1MvX/+7p7//u6e//+/b6/zAhIf93UD3/MCEh/zAhIf8wISH/MCEh/04uJTAhIf/79vr/7unv/+7p7//Uy9f/1MvX' +
      '/9TL1///+fv///n7///5+/98cH3/7unv/+7p7/8wISH/4sad/+LGnf+1lW3/8tmv/+LGnf/ixp3/4sad/+LGnf/ixp3/MCEh' +
      '/+7p7//u6e//fHB9///5+///+fv///n7/9TL1//Uy9f/1MvX/+7p7//u6e//+/b6/zAhIf9PLiUwISH/7unv/+7p7//u6e//' +
      '1MvX/9TL1//u6e//7unv///5+///+fv/fHB9/+7p7//u6e//MCEh/+LGnf/ixp3/tZVt//LZr//ixp3/4sad/+LGnf/ixp3/' +
      '4sad/zAhIf/u6e//7unv/3xwff//+fv///n7/+7p7//u6e//1MvX/9TL1//u6e//7unv/+7p7/8wISH/UC0nMCEh/+7p7//u' +
      '6e//7unv/9TL1//Uy9f/1MvX/+7p7//u6e////n7///5+/98cH3/7unv/+7p7/8wISH/4sad/+LGnf+1lW3/8tmv/+LGnf/i' +
      'xp3/4sad/+LGnf/ixp3/MCEh/+7p7//u6e//fHB9///5+///+fv/7unv/+7p7//Uy9f/1MvX/9TL1//u6e//7unv/+7p7/8w' +
      'ISH/US0nMCEh/8W8y//u6e//7unv/9TL1//Uy9f/1MvX/+7p7//u6e////n7///5+//u6e//fHB9/+7p7/8wISH/4sad/+LG' +
      'nf+1lW3/8tmv/4VlSP/ixp3/4sad/+LGnf/ixp3/MCEh/+7p7/98cH3/7unv///5+///+fv/7unv/+7p7//Uy9f/1MvX/9TL' +
      '1//u6e//7unv/8W8y/8wISH/UiwpMCEh/+7p7//u6e//xbzL/8W8y//FvMv/xbzL/zAhIf/u6e//7unv///5+///+fv///n7' +
      '/3xwff/u6e//MCEh/+LGnf/ixp3/tZVt//LZr//ixp3/4sad/+LGnf/ixp3/4sad/zAhIf/u6e//fHB9///5+///+fv///n7' +
      '/+7p7//u6e//MCEh/8W8y//FvMv/xbzL/8W8y//u6e//7unv/zAhIf9TLScwISH/1MvX/9TL1//Uy9f/1MvX/9TL1/8wISH/' +
      '7unv/9bO2P//+fv///n7///5+//u6e//7unv/zAhIf/ixp3/4sad/7WVbf/y2a//4sad/+LGnf/ixp3/4sad/+LGnf8wISH/' +
      '7unv/+7p7///+fv///n7///5+//Wztj/7unv/zAhIf/Uy9f/1MvX/9TL1//Uy9f/1MvX/zAhIf9ULScwISH/MCEh/zAhIf/U' +
      'y9f/MCEh/zAhIf8wISH/7unv/9bO2P/u6e////n7///5+//u6e//7unv/zAhIf/ixp3/4sad/7WVbf/y2a//4sad/+LGnf/i' +
      'xp3/4sad/+LGnf8wISH/7unv/+7p7///+fv///n7/+7p7//Wztj/7unv/zAhIf8wISH/MCEh/9TL1/8wISH/MCEh/zAhIf9V' +
      'LSYWCA7//Mu0//vLtP8wISH/+suy//zNtv8wISH/7unv/9bO2P/Wztj///n7///5+//u6e//7unv/zAhIf/ixp3/4sad/7WV' +
      'bf/y2a//hWVI/+LGnf/ixp3/4sad/+LGnf8wISH/7unv/+7p7///+fv///n7/9bO2P/Wztj/7unv/zAhIf/8zbX/+8y1/zAh' +
      'If/7zLX/FwcO/1YtJhMIDv/7yrL//M21//zMs//8zLX/+864/zAhIf/u6e//1s7Y/9bO2P//+fv///n7/+7p7//u6e//MCEh' +
      '/+LGnf/ixp3/tZVt//LZr//ixp3/4sad/+LGnf/ixp3/4sad/zAhIf/u6e//7unv///5+///+fv/1s7Y/9bO2P/u6e//MCEh' +
      '//zNtv/7zLT//My2//vLtf8SBQv/Vy0mGQkR//zNtf/7y7T//Muz//vJsf/BdGn/MCEh/52Qnv+dkJ7/nZCe/52Qnv+dkJ7/' +
      '7unv/+7p7/8wISH/4sad/+LGnf+1lW3/8tmv/4VlSP/ixp3/4sad/+LGnf/ixp3/MCEh/+7p7//u6e//nZCe/52Qnv+dkJ7/' +
      'nZCe/52Qnv8wISH//Mu0//zMtP/7y7T/+sq0/xsHEf9YLSYaChL/98u1//vMtf/8y7P//Mu0//vMuP8wISH/+vX4//r1+P/6' +
      '9fj/+vX4/52Qnv/u6e//7unv/zAhIf/ixp3/4sad/7WVbf/y2a//4sad/+LGnf/ixp3/4sad/+LGnf8wISH/7unv/+7p7/+d' +
      'kJ7/+vX4//r1+P/69fj/+vX4/zAhIf/7y7P/+8u0//zLtP/10cD/EQYL/1ktJhMFDP8XCw//99TD//zMs//9zbb/+8ix/zAh' +
      'If/Wztj/1s7Y/+7p7//69fj/nZCe/+7p7//u6e//MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAh' +
      'If/u6e//7unv/52Qnv/69fj/7unv/9bO2P/Wztj/MCEh//zNtv/6ybL/9NPC/wwHB/8cChH/Wi4kEgYL/xACCf/30sD/9sq1' +
      '/zAhIf8wISH/1s7Y/9bO2P//+fv/+vX4/52Qnv/u6e//7unv/zAhIf+8oH3/vKB9/7ygff+tj2v/rY9r/62Pa/+tj2v/vaF8' +
      '/72hfP8wISH/7unv/+7p7/+dkJ7/+vX4///5+//Wztj/1s7Y/zAhIf8wISH/9826/yIKE/8QBAr/Wy8iGwgR/xIFC/8VBw3/' +
      'MCEh/9bO2P/Wztj/1s7Y//r1+P/69fj/nZCe/+7p7//u6e//MCEh/7ygff+8oH3/vKB9/62Pa/+tj2v/rY9r/62Pa/+9oXz/' +
      'vaF8/zAhIf/u6e//7unv/52Qnv/69fj/+vX4/9bO2P/Wztj/1s7Y/zAhIf8UBw3/GwgQ/1wyHTAhIf/Wztj/+vX4//r1+P//' +
      '+fv///n7/52Qnv/u6e//7unv/zAhIf+ObE7/jmxO/45sTv+ObE7/jmxO/45sTv+ObE7/vaF8/72hfP8wISH/7unv/+7p7/+d' +
      'kJ7///n7///5+//69fj/+vX4/9bO2P8wISH/XTEfMCEh/9bO2P+dkJ7/nZCe/52Qnv+dkJ7/nZCe///5+//u6e//7unv/zAh' +
      'If+8oH3/rY9r/62Pa/8wISH/MCEh/62Pa/+tj2v/vaF8/72hfP8wISH/7unv/+7p7///+fv/nZCe/52Qnv+dkJ7/nZCe/52Q' +
      'nv/Wztj/MCEh/14xDzAhIf/Wztj/1s7Y/9bO2P/Wztj///n7///5+///+fv/7unv/+7p7/8wISH/rY9r/62Pa/+tj2v/MCEh' +
      '/15BDzAhIf+tj2v/rY9r/72hfP8wISH/7unv/+7p7///+fv///n7///5+//Wztj/1s7Y/9bO2P/Wztj/MCEh/18xDjAhIf8w' +
      'ISH/1s7Y/9bO2P/Wztj///n7///5+///+fv/7unv/+7p7/8wISH/rY9r/62Pa/+tj2v/X0EPMCEh/62Pa/+tj2v/vaF8/zAh' +
      'If/u6e//7unv///5+///+fv///n7/9bO2P/Wztj/1s7Y/zAhIf8wISH/YDINMCEh/9bO2P/Wztj/1s7Y///5+///+fv///n7' +
      '/+7p7//u6e//MCEh/62Pa/+tj2v/MCEh/2BBDjAhIf+tj2v/rY9r/72hfP8wISH/7unv/+7p7///+fv///n7///5+//Wztj/' +
      '1s7Y/9bO2P8wISH/YTINMCEh/zAhIf8wISH/7unv/+7p7//u6e//7unv/+7p7//u6e//vKB9/62Pa/+tj2v/MCEh/2FBDjAh' +
      'If+tj2v/rY9r/72hfP+9oXz/7unv/+7p7//u6e//7unv/+7p7//u6e//MCEh/zAhIf8wISH/YjMMMCEh/62Pa/8wISH/MCEh' +
      '/zAhIf8wISH/MCEh/zAhIf+tj2v/rY9r/62Pa/8wISH/YkEMEwYN/zAhIf+tj2v/vaF8/72hfP8wISH/MCEh/zAhIf8wISH/' +
      'MCEh/zAhIf8wISH/YzMMMCEh/62Pa/+8oH3/vKB9/4puUf+8oH3/vKB9/7ygff+tj2v/rY9r/62Pa/8wISH/Y0EMGwgS/zAh' +
      'If+tj2v/rY9r/72hfP+9oXz/vaF8/5h4U/+9oXz/vaF8/72hfP8wISH/ZDMMMCEh/62Pa/+8oH3/vKB9/4puUf+8oH3/vKB9' +
      '/7ygff+tj2v/rY9r/62Pa/8wISH/ZEILMCEh/62Pa/+tj2v/vaF8/72hfP+9oXz/mHhT/72hfP+9oXz/vaF8/zAhIf9lMg0w' +
      'ISH/rY9r/62Pa/+8oH3/vKB9/4puUf+8oH3/vKB9/7ygff+tj2v/rY9r/62Pa/8wISH/ZUIMMCEh/62Pa/+tj2v/vaF8/72h' +
      'fP+9oXz/vaF8/5h4U/+9oXz/vaF8/62Pa/8wISH/ZjINMCEh/62Pa/+tj2v/vKB9/7ygff+KblH/vKB9/7ygff+8oH3/rY9r' +
      '/62Pa/+tj2v/MCEh/2ZCDDAhIf+tj2v/rY9r/72hfP+9oXz/vaF8/72hfP+YeFP/vaF8/72hfP+tj2v/MCEh/2cyDTAhIf+t' +
      'j2v/rY9r/7ygff+8oH3/im5R/7ygff+8oH3/vKB9/62Pa/+tj2v/rY9r/zAhIf9nQgwwISH/rY9r/62Pa/+tj2v/vaF8/72h' +
      'fP+9oXz/mHhT/72hfP+9oXz/rY9r/zAhIf9oMgwwISH/rY9r/5R2U/+UdlP/lHZT/5R2U/+UdlP/lHZT/7ygff+tj2v/rY9r' +
      '/zAhIf9oQgwwISH/MCEh/62Pa/+tj2v/rY9r/72hfP+tj2v/mHhT/62Pa/+tj2v/rY9r/zAhIf9pMgwwISH/rY9r/62Pa/+t' +
      'j2v/rY9r/62Pa/+tj2v/rY9r/62Pa/+tj2v/rY9r/zAhIf9pQwswISH/rY9r/62Pa/+tj2v/rY9r/62Pa/+tj2v/rY9r/62P' +
      'a/+tj2v/MCEh/2oxDTAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf9qQg0wISH/' +
      'ZEI1/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/azAOFwcO/zAhIf9kQjX/ZEI1/2RCNf94' +
      'U0b/eFNG/3hTRv94U0b/eFNG/2RCNf9kQjX/ZEI1/zAhIf9rQg4wISH/ZEI1/2RCNf9kQjX/eFNG/3hTRv94U0b/eFNG/3hT' +
      'Rv9kQjX/ZEI1/2RCNf8wISH/FQcO/2wwDjAhIf9kQjX/eFNG/6N4ZP+jeGT/o3hk/6N4ZP94U0b/eFNG/3hTRv94U0b/eFNG' +
      '/2RCNf8wISH/bEIOMCEh/2RCNf94U0b/eFNG/3hTRv94U0b/eFNG/6N4ZP+jeGT/o3hk/6N4ZP94U0b/ZEI1/zAhIf9tMA4w' +
      'ISH/ZEI1/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/2RCNf9kQjX/MCEh/21CDjAhIf9kQjX/ZEI1/3hT' +
      'Rv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/2RCNf8wISH/bjAOMCEh/2RCNf94U0b/eFNG/3hTRv94U0b/eFNG' +
      '/3hTRv94U0b/eFNG/3hTRv9kQjX/ZEI1/zAhIf9uQg4wISH/ZEI1/2RCNf94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/' +
      'eFNG/3hTRv9kQjX/MCEh/28wDjAhIf9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/8w' +
      'ISH/b0IOMCEh/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/zAhIf9wMA0wISH/MCEh' +
      '/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/cEMNMCEh/zAhIf8wISH/MCEh/zAhIf8wISH/' +
      'MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/w==' },
    CO: { name: "協調者", pixels:
      'ETgBOB0i/xE/BDgdIv84HSL/OB0i/zgdIv8SOAM4HSL/9HUg/zgdIv8SQAU4HSL/9HUg//R1IP/0dSD/OB0i/xM4BDgdIv/0' +
      'dSD/9HUg/zgdIv8TQAc4HSL/OB0i//R1IP/0dSD/9HUg/zgdIv84HSL/FDgFOB0i//R1IP/0dSD/OB0i/zgdIv8UQQc4HSL/' +
      '9HUg//R1IP/0dSD/9HUg//R1IP84HSL/FTgROB0i//R1IP/0dSD/9HUg/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i//R1IP+5' +
      'QRz/9HUg//R1IP/0dSD/9HUg/zgdIv8WORH0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP84HSL/9HUg/7lB' +
      'HP/0dSD/9HUg//R1IP/0dSD/OB0i/xc5ETgdIv/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg' +
      '/7lBHP/0dSD/9HUg//R1IP84HSL/GDkSOB0i//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/' +
      'uUEc//R1IP/0dSD/9HUg//R1IP84HSL/GE0BOB0i/xktATgdIv8ZNR44HSL/OB0i/zgdIv84HSL/OB0i//R1IP/0dSD/9HUg' +
      '//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg/7lBHP/0dSD/9HUg//R1IP84HSL/OB0i/zgdIv/0dSD/OB0i' +
      '/zgdIv84HSL/OB0i/zgdIv8aLQM4HSL/OB0i/zgdIv8aMyE4HSL/OB0i/zgdIv/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0' +
      'dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/uUEc//R1IP/0dSD/9HUg//R1IP84HSL/9HUg//R1IP/0' +
      'dSD/9HUg//R1IP/0dSD/OB0i/zgdIv8bLSg4HSL/9HUg/zgdIv84HSL/OB0i/zgdIv84HSL/9HUg//R1IP/0dSD//79k//+/' +
      'ZP/0dSD/9HUg//+SK///kiv//5Ir//+SK/+nOBz/pzgc/6c4HP/0dSD/9HUg//R1IP/0dSD/9HUg/7lBHP/0dSD/9HUg//R1' +
      'IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg/zgdIv84HSL/HC0pOB0i//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg' +
      '//R1IP/0dSD//79k//+/ZP//kiv//5Ir//+SK///kiv/pzgc/6c4HP+nOBz//5Ir//+SK///kiv/pzgc/6c4HP/0dSD/9HUg' +
      '//R1IP+5QRz/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/OB0i/zgdIv8dLSo4HSL/' +
      '9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP//kiv//5Ir//+SK///kiv/pzgc/6c4HP//kiv//5Ir//+SK///kiv/' +
      '/5Ir//R1IP/0dSD/9HUg/6c4HP+nOBz/9HUg//R1IP+5QRz/9HUg//R1IP+5QRz/uUEc/7lBHP/0dSD/9HUg//R1IP/0dSD/' +
      '9HUg//R1IP/0dSD/OB0i/zgdIv8eLik4HSL/9HUg//R1IP/0dSD/9HUg//R1IP//kiv//5Ir//+SK///kiv//5Ir/6c4HP//' +
      'kiv//5Ir//+SK///kiv/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//+NKv//jSr//40q//+NKv+5QRz/uUEc//R1IP/0' +
      'dSD/9HUg/7lBHP+5QRz/uUEc//R1IP/0dSD/9HUg//R1IP/0dSD/OB0i/x8vKTgdIv/0dSD/9HUg//R1IP//kiv//5Ir//+S' +
      'K///kiv//5Ir/6c4HP//kiv//5Ir//+SK//0dSD/9HUg//R1IP/0dSD/9HUg//+NKv//jSr//40q//+NKv//jSr//40q//+N' +
      'Kv//jSr//40q//+NKv//jSr//40q//R1IP/0dSD/9HUg//R1IP+5QRz/9HUg//R1IP/0dSD/9HUg/zgdIv84HSL/IC4qOB0i' +
      '//R1IP/0dSD/9HUg//+SK///kiv//5Ir//+SK/+nOBz/pzgc//+SK///kiv/9HUg//R1IP/0dSD/9HUg//+NKv//jSr//40q' +
      '//+NKv//jSr//40q//+NKv//jSr//40q//+NKv//jSr//40q//+NKv//jSr//40q//+NKv/0dSD/9HUg//R1IP/0dSD/uUEc' +
      '//R1IP/0dSD/9HUg//R1IP84HSL/IS0sOB0i//R1IP/0dSD/9HUg//+SK///kiv//5Ir///Qdf//0HX//5Ir//+SK///kiv/' +
      '9HUg//R1IP/0dSD/9HUg//+NKv//jSr//40q//+NKv//jSr//40q//+NKv//jSr//40q//+NKv//jSr//40q//+NKv//jSr/' +
      '/40q//+NKv//jSr//40q//R1IP/0dSD/9HUg//R1IP+5QRz/9HUg//R1IP/0dSD/OB0i/zgdIv8iLDA4HSL/OB0i//R1IP/0' +
      'dSD//5Ir//+SK///kiv//9B1///Qdf//0HX//5Ir///FaP//xWj/9HUg//R1IP/0dSD//40q//+NKv//jSr//40q//+NKv//' +
      'jSr//40q/9ZKHf/WSh3/1kod/9ZKHf/WSh3/9HUg//R1IP/0dSD/9HUg//+NKv/0dSD//8Fq///Bav/0dSD/9HUg//R1IP/0' +
      'dSD/uUEc//R1IP/0dSD/9HUg/zgdIv84HSL/OB0i/zgdIv8jKzA4HSL/OB0i//R1IP/0dSD//5Ir//+SK///0HX//9B1///Q' +
      'df//0HX//9B1///FaP//xWj//8Vo//R1IP/0dSD/vEMc//+NKv//jSr//71l//+9Zf//vWX//40q///Bav/WSh3/1kod/9ZK' +
      'Hf/WSh3/1kod/9ZKHf/0dSD/9HUg//R1IP/QSx7//8Fq/9BLHv//wWr//8Fq//R1IP/0dSD/9HUg/7lBHP/0dSD/9HUg//R1' +
      'IP/0dSD/9HUg/zgdIv8kJTY4HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/9HUg//R1IP//kiv//5Ir///Qdf//0HX//9B1' +
      '///Qdf//kiv//8Vo///FaP//xWj//8Vo//R1IP+8Qxz//40q//+NKv//jSr//71l//+9Zf//vWX/1kod///Bav/WSh3/1kod' +
      '/9ZKHf84HSL/OB0i//R1IP/0dSD/9HUg//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/9HUg//R1IP+5QRz/9HUg' +
      '//R1IP/0dSD/OB0i/zgdIv8lJjM4HSL/9HUg//R1IP/0dSD//5Ir//+SK///kiv//5Ir//+SK///kiv//9B1///Qdf//0HX/' +
      '/5Ir//+SK///xWj//8Vo///FaP+8Qxz/vEMc//+NKv//jSr//40q//+NKv//jSr/1kod/9ZKHf/WSh3/1kod/9ZKHf/WSh3/' +
      'OB0i//zNtf/8zLX/OB0i//R1IP/0dSD/9HUg//R1IP/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/9HUg/7lBHP/0dSD/' +
      'OB0i/zgdIv8mJjI4HSL/OB0i//R1IP//kiv//5Ir//+SK///kiv//5Ir/6c4HP+nOBz/pzgc//+SK///kiv//5Ir/7lCHP/0' +
      'dSD/vEMc/7xDHP+8Qxz/vEMc/7xDHP//jSr//40q//+NKv/WSh3/1kod/9ZKHf/WSh3/1kod/9ZKHf84HSL/+821//vNtP/8' +
      'zLT/OB0i//R1IP/0dSD/9HUg//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv84HSL/OB0i/ycoMTgd' +
      'Iv/0dSD/9HUg//R1IP+nOBz/pzgc//+SK///kiv//5Ir//+SK///kiv/9HUg/7lCHP+8Qxz/vEMc/7xDHP+8Qxz/vEMc/7xD' +
      'HP//jSr//40q//+NKv/WSh3/1kod/9ZKHf/WSh3/1kod/9ZKHf84HSL/+8y1//vMtf/7zLT//My1/zgdIv/0dSD/9HUg//R1' +
      'IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/OB0i/zgdIv8oKjE4HSL/OB0i//+SK///kiv//5Ir' +
      '//+SK///kiv//5Ir//R1IP+5Qhz/vEMc/7xDHP+8Qxz/vEMc/7xDHP+8Qxz/vEMc//R1IP//jSr/1kod/9ZKHf/WSh3/1kod' +
      '/9ZKHf/WSh3/OB0i//vMtP/8zLT//My1//3Mtf/7zLT/OB0i//R1IP/0dSD/9HUg//R1IP/QSx7/0Ese/9BLHv/QSx7/0Ese' +
      '/9BLHv/QSx7/0Ese/9BLHv/QSx7/9HUg/zgdIv84HSL/KSkzOB0i//+SK///kiv//5Ir//+SK///kiv//5Ir//+SK//0dSD/' +
      'uUIc/7xDHP+8Qxz/vEMc/7xDHP+8Qxz/vEMc/7xDHP84HSL/9HUg/9ZKHf/WSh3/1kod/9ZKHf/WSh3/1kod/9ZKHf84HSL/' +
      '/Muz//zLs//7y7T//My0//zMtP/7zLT/OB0i//R1IP/0dSD/9HUg//R1IP/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/0dSD/' +
      '0Ese/9BLHv/QSx7/9HUg/zgdIv84HSL/Kic2OB0i//R1IP/0dSD/9HUg//R1IP//kiv/9HUg//R1IP/0dSD/9HUg/7lCHP+8' +
      'Qxz/vEMc/7xDHP+8Qxz/vEMc/7xDHP+8Qxz/OB0i/zgdIv/0dSD/1kod/9ZKHf/WSh3/1kod/9ZKHf/WSh3/1kod/zgdIv/8' +
      'zLT//My0//vMtf/8zLT/+8u0//zLtP84HSL/9HUg//R1IP/0dSD/9HUg/9BLHv/QSx7/0Ese/9BLHv84HSL/OB0i//R1IP/0' +
      'dSD/9HUg//R1IP/0dSD/9HUg//R1IP84HSL/KyY2OB0i/zgdIv/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/uUIc/7lC' +
      'HP+8Qxz/vEMc/7xDHP+8Qxz/vEMc/7xDHP+8Qxz/OB0i//zNtf84HSL/OB0i/9ZKHf/WSh3/1kod/9ZKHf/WSh3/1kod/zgd' +
      'Iv/8zLT//My0//vMtP/8zLT/+8y0//vMtP/8zLX/+8y0/zgdIv/0dSD/9HUg//R1IP/QSx7/0Ese/9BLHv/QSx7/0Ese/zgd' +
      'Iv/0dSD/9HUg//R1IP/0dSD/9HUg/zgdIv84HSL/LCY2OB0i//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg/7lCHP+5Qhz/9HUg' +
      '/7xDHP+8Qxz/vEMc/7xDHP+8Qxz/vEMc/7xDHP+8Qxz/OB0i//zMtP/8zLT/OB0i//R1IP/WSh3/1kod/9ZKHf/WSh3/1kod' +
      '/zgdIv/7zLT/+8uz//vMtP/8zbX//My0//zMtP/8zLT/+8y0/zgdIv/0dSD/9HUg//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese' +
      '/zgdIv84HSL/9HUg/zgdIv84HSL/OB0i/zgdIv84HSL/LSU0OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/9HUg//R1IP/0dSD/' +
      '9HUg//R1IP+8Qxz/OB0i/7xDHP+8Qxz/vEMc/7xDHP+8Qxz/OB0i/zgdIv/7zLX/+8y0/zgdIv84HSL/1kod/9ZKHf/WSh3/' +
      '1kod/zgdIv/6y7L//Myz//vMtP/8y7P/+8u0//zMtP/8zLT/+8yz//vMtP/7y7T/OB0i//R1IP/0dSD/9HUg/9BLHv/QSx7/' +
      '0Ese/9BLHv/QSx7/OB0i/zgdIv84HSL/0Ese/y4pMTgdIv84HSL/9HUg//R1IP/0dSD/9HUg/7xDHP84HSL/vEMc/7xDHP+8' +
      'Qxz/tUsg/7VLIP+1SyD/tUsg//vLtP/8zLX//My0//zMtf84HSL/1kod/9ZKHf/WSh3/1kod/zgdIv/8zLP/+8y1//vLs//7' +
      'y7T//My0/7VLIP+1SyD/tUsg/7VLIP/7ybP/OB0i//R1IP/0dSD/9HUg/9BLHv/QSx7/0Ese/zgdIv/QSx7/0Ese/9BLHv/Q' +
      'Sx7/OB0i/zgdIv8vKTI4HSL/9HUg//R1IP/0dSD/9HUg//R1IP84HSL/vEMc/7xDHP+8Qxz/tUsg/7xDHP84HSL/OB0i//zL' +
      'tP+1SyD/tUsg//vMtP/7zLT/OB0i/zgdIv/WSh3/1kod/zgdIv/7zLT/+8y0//zNtf/8zLX/tUsg/7VLIP/8zLT/+8yz//zM' +
      's//7zLT/tUsg//vMtf84HSL/9HUg//R1IP/QSx7/0Ese/9BLHv/QSx7/OB0i/9BLHv/QSx7/0Ese/9BLHv84HSL/OB0i/zAo' +
      'NDgdIv84HSL/9HUg//R1IP/0dSD/vEMc/7xDHP84HSL/vkEb/7xDHP+8Qxz/OB0i/zgdIv84HSL//My0//vLs//7y7T//My1' +
      '//zMtf/8y7T/+8y0/zgdIv/WSh3/1kod/zgdIv/7y7P/+8u0//zMtP/8zbT//My0//zMtP/8zLX//My0//vLtP/8zbX//M21' +
      '//vNtf84HSL/9HUg//R1IP/QSx7/0Ese/9BLHv/QSx7/OB0i/9BLHv/QSx7/0Ese/9BLHv/QSx7/OB0i/zgdIv8xKDQ4HSL/' +
      '9HUg//R1IP+8Qxz/vEMc/7xDHP+8Qxz/OB0i/75BG/+8Qxz/vEMc/zgdIv/8zbX/+8y0//vLs//7y7T/+8y0//vMtP/8zLT/' +
      '+8yz//vLs//7y7T/OB0i/zgdIv84HSL//Myz//zMtP/8zLT//c20//zNtf/8zLX/+8y0//vLtP/8zLT//My0//zNtv/7zLT/' +
      '/M21/zgdIv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv84HSL/OB0i/9BLHv/QSx7/0Ese/9BLHv84HSL/Mic3OB0i/zgdIv/0' +
      'dSD/9HUg/7xDHP+8Qxz/vEMc/7xDHP84HSL/vEMc/75BG/+8Qxz/OB0i//zNtf/7y7P//My0//vMtP/8zbT//My0//vLtP/7' +
      'y7X/+8u0//zLs//7zLP//Myz//vLs//8zLT/+8u0//zMtP/7zLT//Mu0//zMtf/8zLX//My0//vMtP/9zbb//M21//zNtf/8' +
      'zbX/OB0i/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zMnMjgd' +
      'Iv84HSL/OB0i/zgdIv+8Qxz/vEMc/7xDHP84HSL/vEMc/7xDHP++QRv/OB0i//zMtf/8zbX/ViYg/1YmIP9WJiD//My0//zM' +
      'tP/7zLX/+syz//vLtP/7y7T//Mu0//vMtP/8zLP//Muz//zMtP/7y7P//My0//zMtf/7y7T/ViYg/1YmIP9WJiD/ViYg//vM' +
      'tP/8zbX/+8y1/zgdIv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/zgdIv84HSL/M1wCOB0i/zgdIv80Ki44HSL/' +
      'vEMc/7xDHP+8Qxz/OB0i/7xDHP+8Qxz/vkEb/1YmIP9WJiD/ViYg///w2v+mSSn/pkkp/1YmIP9WJiD/ViYg//zMtf/8zLP/' +
      '/Myz//zLs//7y7T/+8yz//zMtP/8zLT//c21//vMtP9WJiD/ViYg/6ZJKf+mSSn/pkkp///w2v9WJiD/ViYg/1YmIP84HSL/' +
      '0Ese/9BLHv/QSx7/0Ese/9BLHv84HSL/OB0i/zgdIv84HSL/NSksOB0i/7xDHP+8Qxz/vEMc/zgdIv84HSL/vEMc/75BG/+8' +
      'Qxz/ViYg/1YmIP+mSSn/pkkp//vLs//8zLP/pkkp/6ZJKf9WJiD/ViYg//vLs//7y7P/+8uy//zMs//8y7P/+8y0//zMtP/9' +
      'zbT/ViYg/1YmIP+mSSn/pkkp//vLtP+mSSn/pkkp/6ZJKf9WJiD/ViYg/zgdIv/QSx7/0Ese/9BLHv/QSx7/0Ese/zgdIv82' +
      'KSw4HSL/vEMc/7xDHP+8Qxz/OB0i/zgdIv+8Qxz/vkEb/1YmIP9WJiD/pkkp//vMtf/7y7T/+8uz//vLtP/8zLT/+8y0/6ZJ' +
      'Kf9WJiD/ViYg//vMtf/8y7P//My0//3MtP/8zbX//My0/1YmIP9WJiD/pkkp//zMtP/8zLT//My1//zLs//8zLT/pkkp/6ZJ' +
      'Kf9WJiD/ViYg/9BLHv84HSL/0Ese/9BLHv/QSx7/OB0i/zcpLDgdIv+8Qxz/vEMc/zgdIv/8zLb/+8my/zgdIv84HSL/OB0i' +
      '//vKs//7zLT/+8y0//zMtf/7zbX//My0//zNtP/8zbX//My1//vNtf/8zLX//Mu0//3NtP/8zbb//My1//zNtf/7zLT/+820' +
      '//vNtP/8zLT/+8y1//zMtP/7zLT//M21//vMtP/7zLT/+8y2//vMtf84HSL/0Ese/zgdIv/QSx7/0Ese/9BLHv84HSL/OCkt' +
      'OB0i/zgdIv84HSL/OB0i//zLtf/BcWT/wHJl/71vY/84HSL//M22//zLtP/8zLX//My1//zNtv/8y7T/+821//zNtf/7zbT/' +
      '/My1//zNtf/8zbX/+8y0//zMtP/8zbb/+8y1//3Mtv/8zLT//My0//zLs//8y7T//My0//zMtP/8zbX/+8y1//zNtv/7zbX/' +
      '/M63//zNtf84HSL/vnNo/zgdIv/QSx7/OB0i/zgdIv8VBg3/OSosFgcN/wwGB//8zLX/+8u1/9yXhP/RhnP/vm1g/7xrYP/7' +
      'zLX//Muz//zLtf/8zLX/+8uz//vMtP/7zLX//M21//zMtv/8zbT//My0//zLtP/8zbX/+821//zMtf/7zbX/+8y0//zLtP/8' +
      'y7T/+8y0//zNtP/7zLX//M20//zMtf/8zbX//c61///OuP/7z7n/vW9k/zgdIv/NgnH/36GN/zgdIv/7y7T/FQgN/xQGDf86' +
      'KiwUBw3/EggK//zMtf/8yrP//Mix/9aKdP/Tj3v/vW5h//zOt//7yrH/8YCH//vMtP/xgIf//My0//GAh//8zbX//M21//vL' +
      'tP9RJi3/USYt/1EmLf9RJi3/USYt/1EmLf9RJi3/USYt//zMs//8zLX//M20//GAh//8zLT/8YCH//zNtv/xgIf//My1//zO' +
      'uP+8bmL/1JF8/9iOev/8yK///Muz//rJsv8WCA3/FgcO/zsrKhUIDf/3yrL/+8uz//vLs//0vKT/6a6a/7xqX//8yrL//My0' +
      '//GAh//8zLX/8YCH//zLs//xgIf/+8y0//vMtP/7zLT/USYt/9dkcv/2ipH/9oqR//aKkf/2ipH/12Ry/1EmLf/8zLT/+8y1' +
      '//3Ntf/xgIf//My0//GAh//8zbX/8YCH//zNtv/8zrf/vW9j/+usmP/xuqT/+8my//zMtP/2w6r/GQgP/zwrKhoLEv8RBwv/' +
      '+cuz//vLtP/7zLb//Mix//bEq/8VCAz/+c22//vMtv/8zLT//My0//vMtf/7zLP//My0//vMtf/7zLP/USYt//aKkf/2ipH/' +
      '9oqR//aKkf/2ipH/9oqR/1EmLf/9zbX//M20//vMtP/8zLT//My0//zNtv/8zbX/+sy1///WwP8XCRD/98Gn//vNuP/7y7T/' +
      '+sqy//nLtf8gBxL/FAcM/z0sKBAECv8eChT/+cy2//nMtv/6xq7/9Mq4/xQGDP/508D/+8qx//zLs//7y7X/+8y0//zNs//7' +
      'zLP//My0//zLtP9RJi3/9oqR//aKkf/2ipH/9oqR//aKkf/2ipH/USYt//zMtP/8zLX//M20//vMtP/9zbb//M21//zMtP/7' +
      'y7L//9rH/xUIDv/yz77/+cWr//nLtf/6x7D/GggR/yMQF/8+LSYaCBH/FQcN/xUGDf8YCA7/FQcN/xcHDv8AAAD//Mu2//zM' +
      'tv/8y7P/+8y1//zMtP/8zLT//My0//vMs/9RJi3/9oqR//aKkf/2ipH/9oqR//aKkf/2ipH/USYt//zMtP/8zbb//M21//zN' +
      'tf/9zbb//Mu2//3Nt//8zbf/AAAA/xUGDf8YCA7/FAcM/zgdIv8VBw3/GwgP/z8uJAAAAP8AAAD/OB0i/zgdIv8SBgv/FAcN' +
      '/wAAAP/70bv/+8uz//zMtv/7zLT//c20//zMtP/8zbX/+8y0/1EmLf/2ipH/9oqR//aKkf/2ipH/USYt//zMtP/8zLT//My1' +
      '//vLs//8zLX//M22//vLs//70Lz/AAAA/xUHDv8RBgv/OB0i/7hHIv84HSL/AAAA/0AuIzgdIv+4RyL/0Ese/9BLHv/QSx7/' +
      '0Ese/xoJEP8AAAD/+8+4//zMtf/7y7T//M20//zNtf/8zbb//M21//zNtv9RJi3/USYt/1EmLf9RJi3//Mu0//zMtf/8zbX/' +
      '/My1//zLtP/8zrj/+8uz//rNtv8bEhL/OB0i/9BLHv84HSL/uEci/7hHIv84HSL/QS4jOB0i/7hHIv+4RyL/uEci/zgdIv84' +
      'HSL/OB0i/zgdIv8cCBH/EgUK/zgdIv/7z7n//Mu0//zJsf/8zbX/+8yz//zNt//7y7T/+sq0//vMtf/7y7P//M64//zKsf/7' +
      'zLT/+864/zgtKf84HSL/HQgR/xIGC/84HSL/0Ese/zgdIv+4RyL/uEci/zgdIv9CLgU4HSL/uEci/7hHIv+4RyL/OB0i/0I0' +
      'HjgdIv84HSL/OB0i/+luL/9rPoD/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i' +
      '/zgdIv84HSL/5Xc2/zgdIv/QSx7/0Ese/zgdIv+4RyL/uEci/7hHIv+4RyL/OB0i/0MtBjgdIv+4RyL/OB0i/zgdIv84HSL/' +
      'OB0i/0M0HzgdIv9rPoD/az6A/+luL//pbi//6W4v/2s+gP9rPoD/az6A/2s+gP/pcDH/6XAx/+lwMf/pcDH/az6A/2s+gP9r' +
      'PoD/az6A/+V3Nv/ldzb/5Xc2/+V3Nv9rPoD/OB0i/zgdIv+4RyL/OB0i/zgdIv84HSL/OB0i/zgdIv9ELAM4HSL/OB0i/zgd' +
      'Iv9EMxw4HSL/az6A//uoUP/7qFD/6W4v/+luL/9rPoD/sISx/7CEsf9rPoD/az6A/+lwMf/pcDH/6XAx/+lwMf9rPoD/sISx' +
      '/7CEsf9rPoD/az6A/+V3Nv/ldzb/+6hQ//uoUP84HSL/OB0i/zgdIv84HSL/RSsDOB0i/zgdIv84HSL/RTMaOB0i/2s+gP84' +
      'K2P/6W4v//uoUP/7qFD/+6hQ//uoUP/7qFD/az6A/2s+gP/pcDH/6XAx/+lwMf/pcDH/az6A/2s+gP9rPoD/az6A//uoUP/7' +
      'qFD/+6hQ/+V3Nv/ldzb/OCtj/zgdIv9GMxo4HSL/az6A/zgrY//pbi//6W4v/+luL/84K2P/az6A/2s+gP/7qFD/+6hQ//uo' +
      'UP/7qFD/+6hQ//uoUP/7qFD/+6hQ//uoUP/7qFD/az6A/2s+gP/ldzb/5Xc2/+V3Nv/ldzb/OB0i/0czGzgdIv84K2P//5pD' +
      '/+luL//pbi//OCtj/zgrY/84K2P/OCtj/zgrY/84K2P/6XAx/+lwMf/pcDH/6XAx/zgrY/84K2P/OCtj/zgrY/+whLH/OCtj' +
      '/+V3Nv/ldzb/5Xc2//+aQ/84K2P/OB0i/0gxHDgdIv84HSL/9O30/zgdIv/pbi///5pD//+aQ/84K2P/OCtj/zgrY/84K2P/' +
      'OCtj/zgrY//pcDH/6XAx/+lwMf/pcDH/OCtj/zgrY/84K2P/OCtj/zgrY/84K2P/5Xc2//+aQ///mkP/5Xc2/zgdIv9JMB44' +
      'HSL/OB0i//Tt9P/07fT/9O30/zgdIv84HSL/6W4v//+aQ///mkP//5pD//+aQ/84K2P/OCtj/+lwMf/pcDH/6XAx/+lwMf84' +
      'K2P/OCtj/zgrY/84K2P//5pD//+aQ///mkP/OB0i/zgdIv84HSL/OB0i/zgdIv9KMB44HSL/9O30/8m9zv/Jvc7/yb3O/zgd' +
      'Iv/saB3/OB0i/zgdIv9rPoD/az6A/2s+gP//mkP//5pD//+aQ///mkP//5pD//+aQ///mkP//5pD//+aQ///mkP/az6A/zgd' +
      'Iv84HSL/OB0i/952R/84HSL/9O30/zgdIv9LLyA4HSL/OB0i///6/v/Jvc7/yb3O/8m9zv84HSL/7Ggd/+xoHf/saB3/OB0i' +
      '/zgdIv84HSL/OB0i/2s+gP9rPoD/6XAx/+lwMf/pcDH/6XAx/zgdIv84HSL/OB0i/zgdIv84HSL/5G41/8KBkP9rQX7/OB0i' +
      '///6/v84HSL/OB0i/0wuIjgdIv84HSL///r+/8m9zv/Jvc7/yb3O/8m9zv84HSL/7Ggd/+xoHf84HSL/7Ggd/+xoHf/saB3/' +
      'OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/2tBfv9rQX7/a0F+/+RuNf/kbjX/5G41/8KBkP9rQX7/OB0i/8K3yP//+v7/' +
      'OB0i/zgdIv9NLiM4HSL/9O30///6/v/Jvc7/yb3O/8m9zv84HSL/7Ggd/+xoHf84HSL/9ejg/zgdIv//iCn/7Ggd/zgdIv84' +
      'HSL/OB0i/zgdIv84HSL/OB0i/zgdIv9rQX7/a0F+/2tBfv9rQX7/5G41/+RuNf/CgZD/a0F+/2tBfv84HSL///r+/8K3yP84' +
      'HSL/OB0i/04tJDgdIv/07fT///r+//Tt9P/Jvc7/yb3O/8m9zv84HSL/7Ggd//+IKf//iCn/w66z//+IKf//iCn/7Ggd/+xo' +
      'Hf/saB3/7Ggd/+xoHf/saB3/7Ggd/zgdIv9rQX7//ZtR/2tBfv9rQX7/5G41//2bUf/9m1H//ZtR/2tBfv84HSL/wrfI///6' +
      '/v/07fT/OB0i/08tJTgdIv/07fT///r+/8m9zv/Jvc7/yb3O/8m9zv84HSL/7Ggd//+IKf//iCn//4gp//+IKf//iCn//4gp' +
      '//+IKf//iCn//4gp//+IKf//iCn//4gp/zgdIv9rQX7/a0F+//2bUf/9m1H//ZtR/+RuNf/kbjX/woGQ/2tBfv84HSL/wrfI' +
      '/8K3yP/Ct8j/9O30/zgdIv9QLCY4HSL/9O30//Tt9P/07fT/yb3O/8m9zv/Jvc7/yb3O/zgdIv/saB3//4gp//+IKf//iCn/' +
      '/4gp//+IKf+vQB7/r0Ae/69AHv+vQB7/r0Ae/69AHv+vQB7/r0Ae/zgdIv9rQX7/a0F+/2tBfv/kbjX/5G41/+RuNf/CgZD/' +
      'a0F+/zgdIv/Ct8j/wrfI/8K3yP/Ct8j/OB0i/1EsJzgdIv/Jvc7/yb3O/8m9zv/Jvc7/yb3O/8m9zv/Jvc7/OB0i/+xoHf//' +
      'iCn//4gp//+IKf//iCn/r0Ae//uBLP/7gSz/+4Es//uBLP/7gSz/+4Es//uBLP/7gSz/OB0i/5xcoP9rQX7/a0F+/2tBfv/k' +
      'bjX/nFyg/5xcoP+cXKD/OB0i/8K3yP/Ct8j/wrfI/8K3yP/Jvc7/OB0i/1ItJjgdIv/Jvc7/yb3O/8m9zv/Jvc7/9O30//Tt' +
      '9P/07fT/OB0i//+IKf//iCn//4gp//+IKf+vQB7/+4Es/8hSJP/IUiT/yFIk/8hSJP/IUiT/yFIk/8hSJP84HSL/a0F+/5xc' +
      'oP+cXKD/nFyg/5xcoP/kbjX/woGQ/2tBfv84HSL/wrfI/8K3yP/Jvc7/yb3O/8m9zv84HSL/Uy0mOB0i/zgdIv84HSL/OB0i' +
      '/zgdIv84HSL/OB0i//Tt9P84HSL//4gp//+IKf//iCn//4gp/69AHv/7gSz/+4Es//uBLP/7gSz/+4Es//uBLP/7gSz/+4Es' +
      '/zgdIv9rQX7/OB0i/2tBfv84HSL/5G41/zgdIv/CgZD/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv9ULSYWBw7/' +
      '/Myz//zMtv/9zLX/+8y0//zLtP84HSL/OB0i/zgdIv//iCn//4gp//+IKf//iCn/r0Ae//uBLP/7gSz/+4Es//uBLP/7gSz/' +
      '+4Es//uBLP/7gSz/OB0i/zgdIv/BfKr/a0F+/8F8qv9rQX7/wXyq/2tBfv/BfKr/OB0i//vLtP/7zLT//M21//vLtP/9y7T/' +
      'GQcP/1UsKBcHDf8WCA7//Mu0//vLtP/8zbX/+suy//zNtv/7zbj/OB0i/+xoHf/saB3/7Ggd//+IKf//iCn/r0Ae/69AHv/7' +
      'gSz/+4Es//uBLP/7gSz/+4Es//uBLP/7gSz/+4Es/zgdIv/BfKr/a0F+/8F8qv9rQX7/wXyq/2tBfv/BfKr//M22//zNtf/8' +
      'zbX/+8y1//zLtP/7zLX/FwcO/wAAAP9WLCgWBg3/EwgO//vKsv/8zbX//Myz//zMtf/7zrj/+863/zgdIv/saB3/OB0i/+xo' +
      'Hf/saB3//4gp//+IKf//iCn/r0Ae/69AHv+vQB7/r0Ae/69AHv+vQB7/r0Ae/69AHv84HSL/wXyq/zgdIv/BfKr/OB0i/8F8' +
      'qv84HSL/wXyq//vQuv/7z7j//M22//vMtP/8zLb/+8u1/xIFC/8YCA//VywoEgUL/xkJEf/8zbX/+8u0//zLs//7ybH/wXRp' +
      '//7Yw/84HSL/OB0i//Xo4P84HSL/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd' +
      '/zgdIv/saB3/OB0i/zgdIv84HSL/OB0i/zgdIv/8zbj/wnpu//zLtP/8zLT/+8u0//rKtP8bBxH/EwYM/1gtJhoKEv/3y7X/' +
      '+8y1//zLs//8y7T/+8y4/zgdIv/saB3/7Ggd/8Ous/+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/' +
      'nTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If/DrrP/7Ggd/+xoHf84HSL//Mu0//vLs//7y7T//Mu0//XRwP8RBgv/' +
      'WS0mEwUM/xcLD//31MP//Myz//3Ntv/7yLH/OB0i/+xoHf/saB3//4Im//+CJv//gib//4Im//+CJv//gib//4Im/+xoHf/s' +
      'aB3/o0Ai/+xoHf/saB3//4Im//+CJv//gib//4Im//+CJv//gib//4Im//+CJv/saB3/7Ggd/zgdIv/8yrL//M22//rJsv/0' +
      '08L/DAcH/xwKEf9aLiQSBgv/EAIJ//fSwP/2yrX/9867/zgdIv/saB3/7Ggd//+CJv//gib//4Im//+CJv//gib//4Im//+C' +
      'Jv//gib/7Ggd/6NAIv/saB3/7Ggd//+CJv//gib//4Im//+CJv//gib//4Im//+CJv//gib/7Ggd/+xoHf84HSL/99C+//bL' +
      'tv/3zbr/IgoT/xAECv9bLyIbCBH/EgUL/xUHDf84HSL/7Ggd/6dCIv+nQiL/p0Ii/6dCIv//gib//4Im//+CJv//gib//4Im' +
      '//+CJv//gib/o0Ai/+xoHf/saB3/7Ggd//+CJv//gib//4Im//+CJv//gib/p0Ii/6dCIv+nQiL/p0Ii/+xoHf84HSL/FAUM' +
      '/xQHDf8bCBD/XDIcOB0i/+xoHf//mkb//5pG//+aRv+nQiL//4Im//+CJv//gib//4Im//+CJv++TiL/7Ggd/6NAIv++TiL/' +
      'vk4i/+xoHf//gib//4Im//+CJv//gib//4Im/6dCIv//mkb//5pG/+xoHf/saB3/OB0i/10yHDgdIv/saB3/7Ggd//+CJv//' +
      'mkb/p0Ii//+CJv//gib//4Im//+CJv//gib/w0Yg/75OIv++TiL/OB0i/+xoHf/saB3//4Im//+CJv//gib//4Im//+CJv+n' +
      'QiL//4Im//+aRv//gib/7Ggd/zgdIv9eMhw4HSL/7Ggd//+CJv//gib//5pG/6dCIv//gib//4Im//+CJv//gib/w0Yg/8NG' +
      'IP/DRiD/OB0i/zgdIv/saB3/w0Yg/+xoHf//gib//4Im//+CJv//gib/p0Ii//+CJv//mkb//4Im/+xoHf84HSL/XzINOB0i' +
      '/+xoHf//gib//4Im//+aRv+nQiL//4Im//+CJv//gib/w0Yg/8NGIP/DRiD/OB0i/19BDTgdIv/DRiD/w0Yg/8NGIP//gib/' +
      '/4Im//+CJv+nQiL//4Im//+aRv//gib/7Ggd/zgdIv9gMg04HSL/p0Ii/6dCIv+nQiL/p0Ii//+CJv//gib//4Im/8NGIP/D' +
      'RiD/w0Yg/8NGIP84HSL/YEENOB0i/8NGIP/DRiD/w0Yg/8NGIP//gib//4Im//+CJv+nQiL/p0Ii/6dCIv+nQiL/OB0i/2Ey' +
      'DTgdIv/saB3//4Im//+CJv//gib//4Im//+CJv/DRiD/w0Yg/8NGIP/DRiD/w0Yg/xYHDf9hQQ04HSL/7Ggd/8NGIP/DRiD/' +
      'w0Yg/+xoHf//gib//4Im//+CJv//gib//4Im/+xoHf84HSL/YjINOB0i/+xoHf//gib//4Im//+CJv//gib/w0Yg/8NGIP/D' +
      'RiD/w0Yg/8NGIP84HSL/FAYM/2JBDRMGDf84HSL/w0Yg/8NGIP/DRiD/w0Yg/+xoHf//gib//4Im//+CJv//gib/7Ggd/zgd' +
      'Iv9jMg04HSL/7Ggd//+CJv//gib//4Im/8NGIP/DRiD/w0Yg/8NGIP/DRiD/w0Yg/zgdIv8aCRH/Y0ENGwgS/zgdIv/DRiD/' +
      'w0Yg/8NGIP/DRiD/w0Yg/+xoHf/saB3/7Ggd//+CJv/saB3/OB0i/2QyDDgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84' +
      'HSL/OB0i/zgdIv/DRiD/OB0i/2RCDDgdIv/DRiD/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/2Uy' +
      'DDgdIv9qRTv/akU7/2pFO/9qRTv/akU7/2pFO/9qRTv/akU7/zgdIv/DRiD/OB0i/2VCDDgdIv/DRiD/OB0i/2pFO/9qRTv/' +
      'akU7/2pFO/9qRTv/akU7/2pFO/9qRTv/OB0i/2YxDTgdIv84HSL/mGlX//nu5//57uf/TzMu/08zLv/57uf/+e7n/2pFO/9q' +
      'RTv/OB0i/zgdIv9mQg04HSL/OB0i/2pFO/9qRTv/+e7n//nu5/9PMy7/TzMu//nu5//57uf/mGlX/zgdIv84HSL/ZzENOB0i' +
      '/zgdIv+YaVf/akU7/08zLv/57uf/+e7n/08zLv9PMy7/akU7/2pFO/84HSL/OB0i/2dCDTgdIv84HSL/akU7/2pFO/9PMy7/' +
      'TzMu//nu5//57uf/TzMu/2pFO/+YaVf/OB0i/zgdIv9oMQ04HSL/OB0i/5hpV//57uf/+e7n/08zLv9PMy7/+e7n//nu5/9q' +
      'RTv/akU7/zgdIv84HSL/aEINOB0i/zgdIv9qRTv/akU7//nu5//57uf/TzMu/08zLv/57uf/+e7n/5hpV/84HSL/OB0i/2ky' +
      'CzgdIv+YaVf/TzMu/08zLv/57uf/+e7n/08zLv9PMy7/TzMu/2pFO/84HSL/aUMLOB0i/2pFO/9PMy7/TzMu/08zLv/57uf/' +
      '+e7n/08zLv9PMy7/mGlX/zgdIv9qMQ0OBQr/mGlX/2pFO//57uf/+e7n/08zLv9PMy7/+e7n//nu5/9PMy7/akU7/zgdIv8V' +
      'CA7/akINFAcM/zgdIv9qRTv/TzMu//nu5//57uf/TzMu/08zLv/57uf/+e7n/2pFO/+YaVf/EQUL/2swDhcHDv84HSL/mGlX' +
      '/2pFO/9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9qRTv/akU7/zgdIv8WBw3/a0IOFgcO/zgdIv9qRTv/akU7/08zLv9PMy7/' +
      'TzMu/08zLv9PMy7/TzMu/2pFO/+YaVf/OB0i/xUHDv9sMA44HSL/akU7/2pFO/9qRTv/9+3x//ft8f/37fH/9+3x//ft8f/3' +
      '7fH/akU7/2pFO/9qRTv/OB0i/2xCDjgdIv9qRTv/akU7/2pFO//37fH/9+3x//ft8f/37fH/9+3x//ft8f9qRTv/akU7/2pF' +
      'O/84HSL/bTAOOB0i/2pFO//37fH/9+3x//ft8f/37fH/9+3x//ft8f/37fH/9+3x//ft8f/37fH/akU7/zgdIv9tQg44HSL/' +
      'akU7//ft8f/37fH/9+3x//ft8f/37fH/9+3x//ft8f/37fH/9+3x//ft8f9qRTv/OB0i/24wDjgdIv9qRTv/9+3x//ft8f/3' +
      '7fH/9+3x//ft8f/37fH/9+3x//ft8f/37fH/9+3x/2pFO/84HSL/bkIOOB0i/2pFO//37fH/9+3x//ft8f/37fH/9+3x//ft' +
      '8f/37fH/9+3x//ft8f/37fH/akU7/zgdIv9vMA44HSL/9+zz//fs8//37PP/9+zz//fs8//37PP/9+zz//fs8//37PP/9+zz' +
      '//fs8//37PP/OB0i/29CDjgdIv/37PP/9+zz//fs8//37PP/9+zz//fs8//37PP/9+zz//fs8//37PP/9+zz//fs8/84HSL/' +
      'cDAOOB0i/2pFO/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/akU7/zgdIv9wQg44HSL/akU7/7qt' +
      'u/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/9qRTv/OB0i/3EwDTgdIv84HSL/OB0i/zgdIv84HSL/OB0i' +
      '/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv9xQw04HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/' +
      'OB0i/zgdIv84HSL/' },
    TW: { name: "團隊工作者", pixels:
      'EjwKRSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/xM6DkUjM/9FIzP/RSMz/+12nf/tdp3/7Xad/+12' +
      'nf/tdp3/7Xad/+12nf/tdp3/RSMz/0UjM/9FIzP/FDgTRSMz/0UjM/9FIzP/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad' +
      '/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/0UjM/9FIzP/RSMz/xU2F0UjM/9FIzP/RSMz/+12nf/tdp3/7Xad/+12nf/tdp3/' +
      '7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/0UjM/9FIzP/FjQaRSMz/0UjM/9F' +
      'IzP/7Xad/+12nf/tdp3/7Xad/+12nf/6j7P/+o+z//qPs//tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/6j7P/7Xad/+12nf/t' +
      'dp3/7Xad/+12nf/tdp3/7Xad/0UjM/8XMx1FIzP/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/+o+z//qPs//6j7P/+o+z//qP' +
      's//6j7P/7Xad/+12nf/tdp3/7Xad//qPs//6j7P/+o+z//qPs//6j7P/+o+z/+12nf/tdp3/7Xad/+12nf9FIzP/RSMz/xgy' +
      'H0UjM//tdp3/7Xad/+12nf/tdp3/+o+z//qPs//6j7P/1FKA/9RSgP/UUoD/1FKA/9RSgP/6j7P/+o+z/+12nf/6j7P/+o+z' +
      '//qPs//UUoD/1FKA/9RSgP/6j7P/+o+z//qPs//6j7P/7Xad/+12nf/tdp3/7Xad/0UjM/8ZMCJFIzP/7Xad/+12nf/tdp3/' +
      '7Xad/+12nf/6j7P/+o+z/9RSgP/UUoD/+o+z//qPs//6j7P/+o+z//qPs//UUoD/+o+z/+12nf/6j7P/1FKA/9RSgP/6j7P/' +
      '+o+z//qPs//UUoD/1FKA/9RSgP/6j7P/+o+z//qPs//tdp3/7Xad/+12nf9FIzP/Gi8kRSMz/+12nf/tdp3/7Xad/+12nf/t' +
      'dp3/+o+z/9RSgP/UUoD/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//UUoD/+o+z/9RSgP/6j7P/+o+z//qPs//6' +
      'j7P/+o+z//qPs//6j7P/+o+z/9RSgP/UUoD/+o+z//qPs//tdp3/7Xad/+12nf9FIzP/Gy4mRSMz/+12nf/tdp3/7Xad/+12' +
      'nf/6j7P/1FKA/9RSgP/6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z/9RSgP/UUoD/+o+z//qP' +
      's//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z/9RSgP/UUoD/+o+z/+12nf/tdp3/7Xad/0UjM/8cLiZFIzP/7Xad' +
      '/+12nf/tdp3/+o+z/9RSgP/6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/1FKA' +
      '//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//UUoD/+o+z/+12nf/tdp3/RSMz' +
      '/x0tKEUjM//tdp3/7Xad/+12nf/6j7P/1FKA//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/zk99/85Pff/OT33/' +
      '7Xad//qPs//6j7P/+o+z//qPs//tdp3/7Xad/9BSf//QUn//7Xad//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/' +
      '1FKA//qPs//tdp3/7Xad/0UjM/8eLClFIzP/7Xad/+12nf/tdp3/+o+z/9RSgP/6j7P//8DT///A0///wNP/+o+z//qPs//6' +
      'j7P/zk99/85Pff/tdp3/7Xad/+12nf/tdp3/+o+z//qPs//6j7P/7Xad/+12nf/tdp3/7Xad/+12nf/QUn//0FJ//9BSf//6' +
      'j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/1FKA/+12nf/tdp3/RSMz/x8sKkUjM//tdp3/7Xad/+12nf/UUoD/+o+z///A' +
      '0///wNP//8DT///A0//6j7P/+o+z/85Pff/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/+o+z/+12nf/tdp3/7Xad/+12' +
      'nf/tdp3/7Xad/+12nf/tdp3/7Xad/9BSf//6j7P/+o+z//qPs//6j7P//7zT//+80//UUoD/+o+z/+12nf/tdp3/RSMz/yAr' +
      'K0UjM//tdp3/7Xad/+12nf/UUoD/+o+z///A0///wNP//8DT///A0///wNP/+o+z/85Pff//t9D/7Xad/+12nf/tdp3/7Xad' +
      '/+12nf9FIzP/RSMz/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/0FJ///+/1f/6j7P/+o+z' +
      '//+80///vNP//7zT/9RSgP/tdp3/7Xad/0UjM/8hKyxFIzP/7Xad/+12nf/UUoD/+o+z///A0///wNP//8DT///A0///wNP/' +
      '+o+z/85Pff//t9D//7fQ//+30P//t9D/7Xad/+12nf9FIzP/+8uy/0UjM//tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/' +
      '7Xad/+12nf/tdp3//7/V//+/1f//v9X//7/V//+/1f//vNP//7zT//+80///vNP/+o+z/+12nf/tdp3/RSMz/yIqLUUjM//t' +
      'dp3/7Xad/+12nf/6j7P/+o+z//qPs///wNP//8DT///A0///wNP/zk99//+30P//t9D//7fQ//+30P//t9D/7Xad/0UjM//7' +
      'y7L//Muz//zLs/9FIzP/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/xkp2//+/1f//v9X//7/V//+/1f/6' +
      'j7P/+o+z//+80///vNP/+o+z/+12nf/tdp3/RSMz/yMqLkUjM//tdp3/7Xad//qPs//6j7P/+o+z//qPs///wNP/+o+z//qP' +
      's//OT33//7fQ//+30P//t9D//7fQ//+30P//t9D/7Xad/0UjM//8y7P//Muz//zMs/9FIzP/7Xad/+12nf/tdp3/7Xad/+12' +
      'nf/tdp3/7Xad/+12nf/tdp3/xkp2//+/1f//v9X//7/V//+/1f//v9X/+o+z//qPs///vNP/+o+z/+12nf/tdp3/7Xad/0Uj' +
      'M/8kKS9FIzP/7Xad/+12nf/tdp3/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z/85Pff//t9D//7fQ//+30P/tdp3/7Xad' +
      '/+12nf/tdp3/RSMz//vLs//8zLP//My0/0UjM//tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/GSnb/xkp2' +
      '/8ZKdv//v9X/0FJ//+12nf/tdp3/7Xad//qPs//6j7P/7Xad/+12nf/tdp3/RSMz/yUpMEUjM//tdp3/7Xad//qPs//6j7P/' +
      '+o+z//qPs//6j7P/+o+z//qPs//OT33/zVB7/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf9FIzP//My0//vLs//8zLT/' +
      'RSMz/+12nf/tdp3/7Xad/+12nf9FIzP/7Xad/+12nf/tdp3/7Xad/+12nf/GSnb/xkp2/8ZKdv/GSnb/0FJ//+12nf/tdp3/' +
      '7Xad//qPs//tdp3/7Xad/+12nf/tdp3/RSMz/yYpMEUjM//tdp3/7Xad//qPs//6j7P/+o+z//qPs//6j7P/+o+z/85Pff/N' +
      'UHv/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf9FIzP//My0//zMtP/8zLT/RSMz/+12nf/tdp3/7Xad/+12nf9F' +
      'IzP/7Xad/+12nf/tdp3/7Xad/+12nf/GSnb/xkp2/8ZKdv/GSnb/0FJ//8ZKdv/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/t' +
      'dp3/RSMz/ycpMEUjM//tdp3/+o+z//qPs//6j7P/+o+z//qPs//6j7P/zk99/81Qe//NUHv/7Xad/+12nf/tdp3/7Xad/+12' +
      'nf/tdp3/7Xad/+12nf9FIzP//Myz//3Ms//7zLT/RSMz/+12nf/tdp3/7Xad/+12nf9FIzP/RSMz/+12nf/tdp3/7Xad/+12' +
      'nf/GSnb/xkp2/8ZKdv/GSnb/xkp2/9BSf//GSnb/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/RSMz/ygoMUUjM//tdp3/7Xad' +
      '//qPs//6j7P/+o+z//qPs//6j7P/zVB7/85Pff/NUHv/7Xad/+12nf/tdp3/7Xad/0UjM/9FIzP/7Xad/+12nf/tdp3/RSMz' +
      '//vLs//9zLT/+8u0/0UjM//tdp3/7Xad/+12nf/tdp3/RSMz/0UjM//tdp3/7Xad/+12nf/tdp3/xkp2/8ZKdv/GSnb/xkp2' +
      '/8ZKdv/GSnb/0FJ//8ZKdv/tdp3/7Xad/+12nf/tdp3/7Xad/0UjM/8pKDFFIzP/7Xad/+12nf/6j7P/+o+z//qPs//6j7P/' +
      'zVB7/85Pff/NUHv/zVB7/+12nf/tdp3/7Xad/+12nf9FIzP/RSMz/+12nf/tdp3/7Xad/0UjM//8zLT/+8uz//vMtP9FIzP/' +
      '7Xad/+12nf/tdp3/7Xad/0UjM//7y7T/RSMz/+12nf/tdp3/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/9BSf//GSnb/' +
      'xkp2/8ZKdv/tdp3/7Xad/+12nf9FIzP/KigxRSMz/+12nf/tdp3/+o+z//qPs//NUHv/zVB7/81Qe//OT33/zVB7/+12nf/t' +
      'dp3/7Xad/+12nf/8zLX/RSMz/+12nf/tdp3/7Xad/0UjM//8zLP//My0//zMtP/8zLT/RSMz/0UjM//tdp3/7Xad/+12nf9F' +
      'IzP/+8y1/0UjM//tdp3/7Xad/+12nf/tdp3/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/0FJ//8ZKdv/GSnb/xkp2/+12nf/t' +
      'dp3/RSMz/ysoMUUjM//tdp3/7Xad//qPs//NUHv/zVB7/81Qe//OT33/zVB7/81Qe//tdp3/7Xad/+12nf9FIzP//My0//zL' +
      's//tdp3/7Xad/+12nf9FIzP/+8y0//zLtP/7y7P//My0//zMtP9FIzP/7Xad/+12nf9FIzP/+8y0//zMtP/7zLT/RSMz/+12' +
      'nf/tdp3/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/QUn//xkp2/8ZKdv/GSnb/7Xad/0UjM/8sKDFFIzP/7Xad' +
      '/+12nf/NUHv/zVB7/81Qe//NUHv/zVB7/81Qe//tdp3/7Xad/+12nf/tdp3//M21//zLs//7y7T/RSMz/0UjM/9FIzP//M20' +
      '//zLs//8zLP/+8uz//zLtP/8zLT/RSMz/0UjM//tdp3/RSMz//vMtP/8zbX//My0/0UjM//tdp3/7Xad/+12nf/GSnb/xkp2' +
      '/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/9BSf//GSnb/xkp2/8ZKdv9FIzP/LSgxRSMz/81Qe//NUHv/zVB7/81Qe//NUHv/' +
      'zVB7/81Qe//NUHv/7Xad/+12nf/tdp3/RSMz//zMtP+8Snb/vEp2/7xKdv+8Snb/vEp2//zMtP/8zLX//My1//vMs//7y7P/' +
      '+8yz//vLs//6y7L/RSMz//vMtP+8Snb/vEp2/7xKdv+8Snb/vEp2/7xKdv/tdp3/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/' +
      'xkp2/8ZKdv/GSnb/0FJ//8ZKdv/GSnb/RSMz/y4oMUUjM//NUHv/zVB7/81Qe//NUHv/zVB7/81Qe//NUHv/7Xad/+12nf/t' +
      'dp3/7Xad/7xKdv+8Snb//Muz//zMs//7y7T//My1//zMtP+8Snb/vEp2//zLtP/7y7P//My0//vLs//7zLP//Myz//vMtf+8' +
      'Snb/+8u0//zMtP/8zLT//Mu0/0UjM//tdp3/vEp2/7xKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/G' +
      'Snb/xkp2/0UjM/8vKDFFIzP/zVB7/81Qe//NUHv/zVB7/81Qe//NUHv/zVB7/+12nf/tdp3/7Xad/0UjM//7zLT/+8uz//vL' +
      's//8y7T//My1//vMtP/7zLT/+8y0//vMs//8zLT/+8uz//vLsv/8zLT/+8y0//vMtP/8zbX//My1//zMtP/7zLP//My0//vM' +
      's//8zLP/RSMz/+12nf/tdp3/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/+12nf9FIzP/MCgwRSMz' +
      '/81Qe//NUHv/zVB7/81Qe//NUHv/zVB7/+12nf/tdp3/7Xad/+12nf9FIzP//My0//3Ntf9JJDr/SSQ6/0kkOv9JJDr/SSQ6' +
      '//zLtP/7zLT/+8qy//zLsv/7y7P/+8uz//vLs//7y7T//My0//zNtP/8zLT/SSQ6/0kkOv9JJDr/SSQ6/0kkOv9FIzP/7Xad' +
      '/+12nf/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv9FIzP/MSgwRSMz/81Qe//NUHv/zVB7/81Qe//NUHv/' +
      'zVB7/+12nf/tdp3/7Xad/0UjM//8zLP/SSQ6/0kkOv9JJDr/SSQ6/50nXv9JJDr/SSQ6/0kkOv/7y7P/+8u0//zLs//8zLT/' +
      '/Muz//zMs//8zLT//My0//3NtP9JJDr/SSQ6/0kkOv+dJ17/SSQ6/0kkOv9JJDr/SSQ6/+12nf/GSnb/xkp2/8ZKdv/GSnb/' +
      'xkp2/8ZKdv/GSnb/xkp2/8ZKdv9FIzP/MigwRSMz/81Qe//NUHv/zVB7/81Qe//NUHv/zVB7/+12nf/tdp3/7Xad/0UjM/9J' +
      'JDr/SSQ6/0kkOv9JJDr/nSde///7+v//+/r/nSde/0kkOv9JJDr//Muz//vMs//8zLP/+8uz//zMtP/7y7T//My0/0kkOv9J' +
      'JDr/nSde///7+v//+/r/nSde/0kkOv9JJDr/SSQ6/0kkOv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv9F' +
      'IzP/MygvRSMz/81Qe//NUHv/zVB7/81Qe//NUHv/zVB7/7RAbv/tdp3/7Xad/0kkOv9JJDr/SSQ6/0kkOv+dJ17/nSde///7' +
      '+v//+/r/nSde/0kkOv9JJDr/+8u0//zLtP/7zLT//Myz//zLs//8zLT/+8uz/0kkOv9JJDr/nSde///7+v//+/r/nSde/50n' +
      'Xv9JJDr/SSQ6/0kkOv9JJDr/xkp2/8ZKdv/GSnb/95q4/8ZKdv/GSnb/xkp2/0UjM/80KS5FIzP/zVB7/81Qe//NUHv/zVB7' +
      '/81Qe/+0QG7/7Xad/+12nf9FIzP/SSQ6///07v9JJDr/nSde/50nXv+dJ17/nSde/50nXv+dJ17/SSQ6/0kkOv/8y7P/+8u0' +
      '//vMs//8zLT//My0/0kkOv9JJDr/nSde/50nXv+dJ17/nSde/50nXv+dJ17/SSQ6///07v9JJDr/7Xad/8ZKdv/GSnb/xkp2' +
      '//eauP/GSnb/xkp2/8ZKdv9FIzP/NSktRSMz/81Qe//4mbf/zVB7/81Qe//NUHv/7Xad/7RAbv/tdp3/RSMz///07v//9O7/' +
      'SSQ6/50nXv//+/r/nSde/50nXv+dJ17/nSde///07v/7y7P/+8uy//zMs//8y7P/+8y0//zMtP/9zbT///Tu/50nXv+dJ17/' +
      'nSde/50nXv//+/r/nSde/0kkOv//9O7///Tu/+12nf/GSnb/xkp2/8ZKdv/3mrj/xkp2/8ZKdv9FIzP/NiktRSMz/81Qe//4' +
      'mbf/zVB7/81Qe//NUHv/7Xad/7RAbv/tdp3/RSMz//zNtv//9O7/SSQ6/50nXv+dJ17/nSde/+FMkf+dJ17/nSde///07v/7' +
      'zLX//Muz//zMtP/9zLT//M21//zMtP/8zbX///Tu/50nXv+dJ17/4UyR/50nXv+dJ17/nSde/0kkOv//9O7/RSMz/+12nf/G' +
      'Snb/xkp2/8ZKdv/3mrj/xkp2/8ZKdv9FIzP/NyktRSMz/81Qe//4mbf/zVB7/81Qe//NUHv/7Xad/7RAbv/tdp3/RSMz//vM' +
      'tP//9O7/SSQ6/50nXv/hTJH/4UyR/+FMkf/hTJH/nSde///07v/8y7T//c20//zNtv/8zLX//M21//vMtP/7zbT///Tu/50n' +
      'Xv/hTJH/4UyR/+FMkf/hTJH/nSde/0kkOv//9O7/RSMz/8ZKdv/GSnb/xkp2/8ZKdv/3mrj/xkp2/8ZKdv9FIzP/OCktRSMz' +
      '/81Qe//NUHv/+Jm3/81Qe//NUHv/7Xad/+12nf+0QG7/7Xad/0UjM///9O7/SSQ6/50nXv/hTJH/4UyR/+FMkf/hTJH/SSQ6' +
      '//zNtf/8zbX/+8y0//zMtP/8zbb/+8y1//3Mtv/8zLT//My0/0kkOv/hTJH/4UyR/+FMkf/hTJH/nSde/0kkOv//9O7/RSMz' +
      '/8ZKdv/GSnb/xkp2/8ZKdv/3mrj/xkp2/8ZKdv9FIzP/OSktRSMz/81Qe//NUHv/+Jm3/81Qe//NUHv/7Xad/+12nf+0QG7/' +
      '7Xad/0UjM//8y7X///Tu/0kkOv//g7T//4O0//+DtP/hTJH///Tu//zMtP/8y7T//M21//vNtf/8zLX/+821//vMtP/8y7T/' +
      '/Mu0///07v/hTJH//4O0//+DtP//g7T/SSQ6///07v9FIzP/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/3mrj/xkp2/8ZKdv9FIzP/' +
      'OiktRSMz/81Qe//NUHv/+Jm3/81Qe//NUHv/zVB7/+12nf/tdp3/tEBu/0UjM//7y7T/+8y0///07v9JJDr/SSQ6/+FMkf9J' +
      'JDr/+8u0//zMtP/8zLT/+821//zMtP/7zLT/+8y0//vMtP/8zLT//Myz//zMtf9JJDr/4UyR/0kkOv9JJDr///Tu//3Otv9F' +
      'IzP/xkp2/8ZKdv/GSnb/xkp2//eauP/GSnb/xkp2/0UjM/9FIzP/OyorRSMz/81Qe//NUHv/+Jm3//iZt//NUHv/7Xad/+12' +
      'nf/tdp3/7Xad/0UjM//8zLX/+8u0//zLs//8zLT/+8y0//vMtP/7zLT//My1//vMtP/7y7P/+8y0//zLtP/8zLX//My0//vM' +
      'tP/8zLT/+8y1//3Ntf/8zLX//My0//zMtP/8zbX/RSMz/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/95q4/8ZKdv/GSnb/RSMz/zwq' +
      'K0UjM/9FIzP/zVB7/81Qe//NUHv/+Jm3/81Qe//tdp3/7Xad/0UjM///qbr//My0//+puv/7zLX//6m6//zMtP/7zLX/+8yz' +
      '//vLs//7zLT/+8y0//zMtP/7zLP//My1//zMtP/8zLX//c21//zNtP/7zLT//6m6//zMtP//qbr//M21//+puv/GSnb/xkp2' +
      '/8ZKdv/GSnb/95q4/8ZKdv/GSnb/RSMz/0UjM/89KylFIzP/RSMz/0UjM//NUHv/zVB7/81Qe//tdp3/7Xad/0UjM///qbr/' +
      '/Muz//+puv/7zLT//6m6//vMs//8zLT//Mu0//vMs//8zLP/zXht//vLs//7zLP/+8uz/814bf/7zLP//My0//zMtf/8zbT/' +
      '/6m6//3Ntv//qbr//My0//+puv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/RSMz/z4tJkUjM/9FIzP/zVB7/81Qe//t' +
      'dp3/7Xad/0UjM//8y7b//My2//zLs//7zLX//My0//zMtP/8zLT/+8yz//vMtP/7zLT/+8u0/6tRSv+rUUr/q1FK//3Ntf/8' +
      'zLT//My0//zNtv/8zbX//M21//3Ntv/8y7b//c23/0UjM//GSnb/xkp2/8ZKdv9FIzP/RSMz/0UjM/9FIzP/Py4hRSMz/0Uj' +
      'M/9FIzP/zVB7/+12nf/tdp3/RSMz//vRu//7y7P//My2//vMtP/9zbT//My0//zNtf/7zLT//M21//vLs//7zLT/+8y0//zM' +
      'tP/7zLT//My0//zMtP/8zLX/+8uz//zMtf/8zbb/+8uz//vQvP9FIzP/RSMz/8ZKdv9FIzP/QDAcRSMz/0UjM//tdp3/7Xad' +
      '/0UjM/9FIzP/RSMz/0UjM//7y7T//M20//zNtf/8zbb//M21//zNtv/8zLX//My1//zNtP/7zLT//Mu0//zMtf/8zbX//My1' +
      '//zLtP/8zrj/+8uz//rNtv9FIzP/RSMz/0BNAUUjM/9BMBtFIzP/RSMz/+12nf/tdp3/RSMz/9xah//cWof/3FqH/0UjM/9F' +
      'IzP//Mu0//zJsf/8zbX/+8yz//zNt//7y7T/+sq0//vMtf/7y7P//M64//zKsf/7zLT/+864/0UjM/9FIzP/RSMz/0UjM/9C' +
      'MBlFIzP/3FqH/0UjM/9FIzP/7Xad/0UjM//cWof/3FqH/9xah//cWof/RSMz/0UjM/8kExL/wHBl/7xpYP++bWL/vW5k/71t' +
      'Yv/BdGn/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/QzAURSMz/9xah//cWof/3FqH/9xah/9FIzP/3FqH/9xah//cWof/3FqH' +
      '/9xah//cWof/RSMz/7ttYf+9bmT/umxh/7xuY/++bmL/vXFl/0UjM/9EMBRFIzP/3FqH/9xah//cWof/3FqH/9xah//cWof/' +
      '3FqH/9xah//cWof/3FqH//CCp//cWof/RSMz/8+Ld//OiHT/0Il1/9KOev/OhnL/RSMz/0UvGkUjM//cWof/3FqH/9xah//c' +
      'Wof/3FqH/9xah//cWof/3FqH/9xah//cWof/8IKn//CCp//wgqf/RSMz/+mrkv/rr5j/6rCZ/+qtk//rtJ//RSMz/0UjM/9F' +
      'IzP/RSMz/0UjM/9FIzP/Ri8bRSMz/9xah//cWof/3FqH/9xah//cWof/3FqH/9xah//cWof/8IKn//CCp//wgqf/8IKn//CC' +
      'p//wgqf/RSMz//vMtf/7zLb/+s22//nNtP9vY2r/RSMz/+mauv+tU37/6Zq6/+mauv9FIzP/RzAbRSMz/9xah//cWof/3FqH' +
      '/9xah//cWof/3FqH//CCp//wgqf/8IKn//CCp//wgqf/8IKn//CCp/9FIzP/9s+7//bIs//208D/ZVVc/0UjM/9FIzP/6Zq6' +
      '/61Tfv/3vdH/973R/+mauv9FIzP/SDAbRSMz/9xah//cWof/3FqH/9xah//wgqf/8IKn//CCp//wgqf/8IKn//CCp//wgqf/' +
      '8IKn/0UjM/9lVV3/a1pi/21cZf9nVmD/8+jp/0UjM//pmrr/6Zq6/61Tfv/3vdH/973R/+mauv9FIzP/STEbRSMz/9xah/+o' +
      'N2T/8IKn//CCp//wgqf/8IKn//CCp//wgqf/8IKn//CCp/+oN2T/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/+mauv+t' +
      'U37/973R//e90f/3vdH/973R/0UjM/9FIzP/SjEbRSMz/9xah//cWof/qDdk/6g3ZP/wgqf/8IKn//CCp//wgqf/qDdk/6g3' +
      'ZP/cWof/RSMz/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv+tU37/973R//e90f/3vdH/973R/+mauv9FIzP/SzEcRSMz' +
      '/9xah//uc53/7nOd/+5znf+oN2T/qDdk/6g3ZP+oN2T/7nOd/+5znf/cWof/RSMz//e90f/3vdH/973R//e90f/3vdH/rVN+' +
      '/61Tfv/3vdH/973R//e90f/3vdH/973R/+mauv9FIzP/RSMz/0wxHEUjM//cWof/7nOd/+5znf/uc53/7nOd/+5znf/uc53/' +
      '7nOd/+5znf/uc53/7nOd/0UjM/+tU37/rVN+/61Tfv+tU37/rVN+//e90f/3vdH/973R//e90f/3vdH/973R/+mauv/pmrr/' +
      'RSMz/0UjM/9NMR1FIzP/3FqH/9xah//uc53/7nOd/+5znf/uc53/7nOd/+5znf/uc53/7nOd/607aP9FIzP/973R//e90f/3' +
      'vdH/973R//e90f/3vdH/973R//e90f/3vdH/973R//e90f/pmrr/6Zq6/0UjM//50cD/RSMz/04xHkUjM/9FIzP/3FqH/+5z' +
      'nf+tO2j/7nOd/+5znf/uc53/7nOd/+5znf+tO2j/8ISp/0UjM//3vdH/973R//e90f/3vdH/973R//e90f/3vdH/973R/+ma' +
      'uv/pmrr/6Zq6/9aAov9FIzP/+8u0//vMtf/6x6z/RSMz/08xHkUjM/9FIzP/3FqH/9xah//cWof/rTto/+5znf/uc53/rTto' +
      '/607aP/whKn/8ISp//CEqf9FIzP/973R//e90f/3vdH/973R//e90f/pmrr/6Zq6/+mauv/pmrr/1oCi/9aAov9FIzP/+8y0' +
      '//vLtP/6y7T/RSMz/1AwIEUjM//60b7//M22/0UjM//cWof/3FqH//CEqf+tO2j/rTto//CEqf/whKn/8ISp//CEqf/whKn/' +
      'RSMz/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/1oCi/9aAov/WgKL/RSMz//3MtP/8y7T/+822//rIs/9FIzP/' +
      'US8iRSMz/0UjM//8ybP/+8y1//zNtf/6yrP/RSMz/9xah//whKn/8ISp//CEqf/whKn/8ISp//CEqf/cWof/RSMz/+mauv/p' +
      'mrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/1oCi/9aAov/WgKL/RSMz//zLtP/7zbT/+sqz//rKtf9FIzP/RSMz/1IuJEUj' +
      'M/9FIzP//Miw//zMtf/8y7T//cq0//vLtP9FIzP/3FqH//CEqf+qO2T/8ISp//CEqf/whKn/8ISp/+xymv9FIzP/6Zq6/+ma' +
      'uv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/WgKL/1oCi/9aAov9FIzP/+8qz//vLs//8y7T/+8u0//rIsf9FIzP/RSMz/1Mu' +
      'JEUjM//8y7P/+8yz//zNtf/8y7T/+822/92ahf9FIzP/RSMz/9xah//scpr/qjtk//CEqf+qO2T/qjtk/+xymv9FIzP/6Zq6' +
      '//3L2P/9y9j/6Zq6/+mauv/pmrr/6Zq6/+mauv/WgKL/1oCi/9aAov9FIzP/3pmF//zMtP/8zLT/+8u1//zLtf/7yrT/RSMz' +
      '/1QtJkUjM//8zLP//My2//3Mtf/7zLT//Mu0//vLtP+6a13/RSMz/0UjM//cWof/3FqH/+xymv+qO2T/7HKa/+xymv/scpr/' +
      'RSMz//3L2P/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/WgKL/1oCi/9aAov/WgKL/RSMz/8l7a//8yrP/+8u0//vMtP/8zbX/' +
      '+8u0//3LtP9FIzP/VS0mRSMz//zLtP/7y7T//M21//rLsv/8zbb/+824//vLtf9FIzP/RSMz/0UjM//cWof/7HKa/+xymv/s' +
      'cpr/7HKa/+xymv/cWof/RSMz/0ssJf9LLCX/Sywl/0ssJf9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/+sy2//zNtv/8' +
      'zbX//M21//vMtf/8y7T/+8y1/0UjM/9WLSZFIzP/+8qy//zNtf/8zLP//My1//vOuP/7zrf//My0/0UjM/9FIzP/pGtO/0Uj' +
      'M//cWof/7HKa/+xymv/scpr/8TuB//E7gf9rJkj/RSMz///PcP/cnUj/Sywl/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/2lD' +
      'M/9FIzP/+9C6//vPuP/8zbb/+8y0//zMtv/7y7X/RSMz/1ctJkUjM//8zbX/+8u0//zLs//7ybH/wXRp//7Yw//7x63/RSMz' +
      '/0UjM/9pQzP/aUMz/2lDM/9rJkj/8TuB//E7gf9rJkj/ayZI/2smSP9FIzP/WUAs/9ydSP9LLCX/aUMz/2lDM/9pQzP/aUMz' +
      '/2lDM/9pQzP/aUMz/2lDM/9FIzP/wnpu//zLtP/8zLT/+8u0//rKtP9FIzP/WC0mRSMz//fLtf/7zLX//Muz//zLtP/7zLj/' +
      'u2hc/0UjM/9FIzP/aUMz/2lDM/9pQzP/PSYj/2smSP9FIzP/3FqH//GJqv/xiar/8Ymq/9xah/9FIzP/3J1I/0ssJf9pQzP/' +
      'PSYj/2lDM/89JiP/aUMz/2lDM/9pQzP/RSMz/0UjM//8y7T/+8uz//vLtP/8y7T/9dHA/0UjM/9ZLiRFIzP/99TD//zMs//9' +
      'zbb/+8ix/0UjM/9FIzP/RSMz/0UjM/9pQzP/aUMz/2lDM/9pQzP/RSMz/9xah//xiar/8Ymq//GJqv/xiar/RSMz/9ydSP9L' +
      'LCX/aUMz/2lDM/9pQzP/aUMz/2lDM/9pQzP/aUMz/0gsJ///03//SCwn//zNtv/6ybL/9NPC/0UjM/9aLyJFIzP/99LA//bK' +
      'tf/3zrv/RSMz/6knWP/DN2j/wzdo/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz//GJqv/xiar/8Ymq//GJqv9FIzP/Sywl/0ss' +
      'Jf9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/SCwn/8GERv9ILCf/9su2//fNuv9FIzP/WzAgRSMz/0UjM/9FIzP/qSdY' +
      '/8M3aP/DN2j/wzdo/8M3aP/DN2j/wzdo/4IdSP+pJ1j/RSMz/9xah//xiar/8Ymq/9xah/9FIzP/hCBO/6knWP/DM2b/wzNm' +
      '/8MzZv/DM2b/wzNm/6knWP+pJ1j/SCwn/8GERv9ILCf/RSMz/0UjM/9cMh1FIzP/wzdo/8M3aP/DN2j/wzdo/8M3aP/DN2j/' +
      'wzdo/4IdSP+pJ1j/RSMz/0UjM//cWof/8Ymq/0UjM/++MGT/hCBO/6knWP/DM2b/wzNm/8MzZv/DM2b/wzNm/6knWP+pJ1j/' +
      'SCwn/+azYf/ms2H/5rNh/10xHkUjM/+pJ1j/wzdo/8M3aP/DN2j/wzdo/8M3aP/DN2j/gh1I/6knWP+pJ1j/qSdY/74wZP9F' +
      'IzP/3FqH/0UjM/++MGT/hCBO/6knWP/DM2b/wzNm/8MzZv/DM2b/hCJL/6knWP+pJ1j/5rNh/1AzI/9QMyP/UDMj/14xH0Uj' +
      'M//DN2j/wzdo/8M3aP/DN2j/wzdo/8M3aP/DN2j/gh1I/6knWP+pJ1j/vjBk/74wZP++MGT/RSMz/74wZP++MGT/hCBO/6kn' +
      'WP/DM2b/wzNm/8MzZv/DM2b/hCJL/8MzZv9QMyP/5rNh/0gsJ//BhEb/UDMj/+azYf9fMCBFIzP/qSdY/8M3aP/DN2j/wzdo' +
      '/8M3aP/DN2j/wzdo/6knWP+CHUj/qSdY/6knWP++MGT/vjBk/74wZP++MGT/vjBk/74wZP+EIE7/qSdY/8MzZv/DM2b/wzNm' +
      '/8MzZv/DM2b/hCJL/1AzI//ms2H/SCwn/0gsJ/9QMyP/5rNh/2AwIUUjM/+pJ1j/wzdo/8M3aP/DN2j/wzdo/8M3aP/DN2j/' +
      'qSdY/4IdSP+pJ1j/qSdY/74wZP++MGT/vjBk/74wZP++MGT/vjBk/4QgTv+pJ1j/wzNm/8MzZv/DM2b/wzNm/8MzZv+EIkv/' +
      'wzNm/1AzI//ms2H/5rNh/+WqU//lqlP/5apT/2EvI0UjM/+pJ1j/wzdo/8M3aP/DN2j/wzdo/8M3aP/DN2j/qSdY/4IdSP+p' +
      'J1j/qSdY/6knWP++MGT/vjBk/74wZP++MGT/vjBk/74wZP+EIE7/qSdY/8MzZv/DM2b/wzNm/8MzZv/DM2b/hCJL/8MzZv+p' +
      'J1j/UDMj/+WqU/9NLiT/TS4k/00uJP/lqlP/Yi4lRSMz/6knWP+pJ1j/wzdo/8M3aP/DN2j/wzdo/8M3aP+pJ1j/qSdY/4Id' +
      'SP+pJ1j/qSdY/6knWP++MGT/vjBk/74wZP++MGT/vjBk/74wZP+EIE7/qSdY/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/4Qi' +
      'S//DM2b/TS4k/00uJP9FIzP/RSMz/0UjM/9FIzP/TS4k/2MtJkUjM/+pJ1j/qSdY/8M3aP/DN2j/wzdo/8M3aP/DN2j/qSdY' +
      '/6knWP+CHUj/qSdY/6knWP+pJ1j/qSdY/74wZP++MGT/vjBk/74wZP++MGT/vjBk/4QgTv+pJ1j/qSdY/8MzZv/DM2b/wzNm' +
      '/8MzZv/DM2b/wzNm/4QiS/9FIzP/RSMz/7FtNv//4JH/sW02/7FtNv9FIzP/ZC0nRSMz/6knWP/DN2j/wzdo/8M3aP/DN2j/' +
      'wzdo/8M3aP+pJ1j/qSdY/4IdSP+pJ1j/qSdY/6knWP++MGT/vjBk/74wZP++MGT/vjBk/74wZP++MGT/qSdY/4QgTv+pJ1j/' +
      'wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/hCJL/+m1Z//ptWf/6bVn/+m1Z//ptWf/6bVn/+m1Z/9FIzP/ZSwoRSMz/6knWP/D' +
      'N2j/4lmH//J4mv/DN2j/wzdo/8M3aP+pJ1j/qSdY/4IdSP+pJ1j/qSdY/6knWP+pJ1j/vjBk/74wZP++MGT/vjBk/74wZP++' +
      'MGT/vjBk/6knWP+EIE7/qSdY/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/0UjM/9gOyb/86ZH///SZ//zpkf/86ZH//OmR/9g' +
      'Oyb/RSMz/2YsKEUjM/+pJ1j/qSdY/8M3aP/DN2j/4lmH/+JZh//iWYf/8nia/+JZh/+CHUj/qSdY/6knWP+pJ1j/4lmH/+JZ' +
      'h//iWYf/4lmH/74wZP++MGT/vjBk/74wZP+pJ1j/hCBO/6knWP/DM2b/wzNm/+JZh//iWYf/4lmH/+JZh/9FIzP//+CR/2A7' +
      'Jv//0mf//9Jn///SZ/9gOyb//+CR/0UjM/9nLidFIzP/qSdY/6knWP+pJ1j/qSdY/8M3aP+pJ1j/qSdY/+JZh//iWYf/4lmH' +
      '/+JZh/+pJ1j/qSdY/74wZP++MGT/4lmH/+JZh//iWYf/8nia/+JZh//iWYf/4lmH/+JZh//iWYf/wzNm/8MzZv/DM2b/wzNm' +
      '/0UjM/+xbTb//9Jn/2A7Jv//87P/YDsm//OmR/+xbTb/sW02/0UjM/9oLwJFIzP/RSMz/2gzIkUjM/9FIzP/RSMz/0UjM/9F' +
      'IzP/RSMz/9lyhf/ZcoX/eS5D/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/95LkP/2XKF/0UjM/9F' +
      'IzP/RSMz/7FtNv/zpkf//9Jn/2A7Jv9gOyb/YDsm///SZ//zpkf/sW02/0UjM/9pMgxFIzP/RSMz/1coPP+fPlX/nz5V/58+' +
      'Vf+fPlX/nz5V/58+Vf+fPlX/RSMz/0UjM/9pQxIXBw7/RSMz/0UjM/+fPlX/nz5V/58+Vf+fPlX/RSMz/7FtNv/zpkf/YDsm' +
      '///SZ///0mf//9Jn/2A7Jv/zpkf/sW02/0UjM/9qMQ5FIzP/eS5D/58+Vf/OaHf/zmh3/85od//OaHf/zmh3/58+Vf+fPlX/' +
      'nz5V/58+Vf95LkP/RSMz/2pCExQHDP9FIzP/eS5D/58+Vf+fPlX/nz5V/58+Vf/OaHf/RSMz/7FtNv9gOyb/86ZH//OmR//z' +
      'pkf/86ZH//OmR/9gOyb/RSMz/0UjM/9rMA8XBw7/RSMz/3kuQ/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+' +
      'Vf+fPlX/eS5D/0UjM/9rQhIWBw7/RSMz/3kuQ/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf9FIzP/3p9T/96fU//en1P/3p9T' +
      '/96fU//en1P/3p9T/0UjM/9sMA8WBw7/RSMz/3kuQ/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/' +
      'eS5D/0UjM/9sQhIWBw7/RSMz/3kuQ/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9F' +
      'IzP/RSMz/0UjM/9tMA8UBw3/RSMz/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/0Uj' +
      'M/9tQg8XCA7/RSMz/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/0UjM/9uMQ5FIzP/' +
      'eS5D/2k3Rf9pN0X/aTdF/2k3Rf9pN0X/aTdF/2k3Rf9pN0X/aTdF/2k3Rf9FIzP/RSMz/25DDkUjM/9FIzP/aTdF/2k3Rf9p' +
      'N0X/aTdF/2k3Rf9pN0X/aTdF/2k3Rf9pN0X/aTdF/3kuQ/9FIzP/bzENRSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0Uj' +
      'M/9FIzP/RSMz/0UjM/9FIzP/RSMz/29DDhcID/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz' +
      '/0UjM/9FIzP/' },
    RI: { name: "調查者", pixels:
      'DDoGQioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/DTcLQioi/0IqIv9CKiL///DD///54P//+eD///DD///ww///8MP/Qioi/0Iq' +
      'Iv8ONg5CKiL/Qioi///54P//+eD/7Ltp/+y7af/su2n///DD///ww///8MP///DD/0IqIv9CKiL/Qioi/w82D0IqIv/su2n/' +
      '7Ltp/+y7af/su2n/7Ltp/+y7af/su2n///DD///ww///8MP///DD///ww/9CKiL/Qioi/xA1EEIqIv//8MP///DD/+y7af/s' +
      'u2n/7Ltp/+y7af/su2n/7Ltp/+y7af/su2n///DD///ww///8MP///DD/0IqIv8RMwFCKiL/ETYQQioi///ww/9CKiL/Qioi' +
      '/0IqIv/su2n/7Ltp/+y7af/su2n/7Ltp///ww///8MP///DD///ww///8MP/Qioi/xFKAUIqIv8SLwlCKiL/Qioi/0IqIv9C' +
      'KiL///DD/0IqIv9CKiL/Qioi/0IqIv8SOxRCKiL///DD///ww//su2n/7Ltp/+y7af//8MP///DD///ww///8MP/Qioi/0Iq' +
      'Iv9CKiL/Qioi/0IqIv//8MP/Qioi/0IqIv9CKiL/Qioi/xMuI0IqIv9CKiL///DD///ww///8MP///DD///ww///8MP///DD' +
      '/0IqIv9CKiL/Qioi/0IqIv//8MP///DD///ww//su2n/7Ltp/+y7af//8MP///DD///ww//su2n/7Ltp/+y7af//8MP///DD' +
      '///ww///8MP///DD///ww///8MP///DD/0IqIv9CKiL/FC0mQioi/0IqIv//8MP///DD///ww//cp1b/3KdW/9ynVv/cp1b/' +
      '//DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/7Ltp/+y7af//8MP///DD/+y7af/su2n/7Ltp/+y7af//8MP/' +
      '//DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/Qioi/0IqIv8VLChCKiL///DD///ww///+eD///DD/9ynVv//' +
      '8MP///DD///ww///8MP/3KdW/9ynVv//8MP///DD///ww///8MP///DD///ww///8MP/7Ltp/+y7af/su2n/7Ltp/+y7af/s' +
      'u2n/5LVl/+S1Zf/ktWX/5LVl///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww/9CKiL/FiwoQioi///w' +
      'w///8MP///DD/9ynVv//8MP///DD/9ynVv//8MP///DD/9ynVv//8MP///DD///ww///8MP///DD///ww///8MP///DD///w' +
      'w//su2n/7Ltp/+y7af/ktWX/5LVl/+y7af/su2n///DD///ww//ktWX/5LVl/+S1Zf//8MP///DD///ww///8MP///DD///w' +
      'w///8MP/Qioi/xcpAUIqIv8XLClCKiL///DD///ww///8MP///DD///ww///8MP/3KdW///ww///8MP/3KdW///ww///8MP/' +
      '//DD///ww///8MP///DD///ww///8MP///DD/+y7af/su2n/7Ltp/+y7af/su2n/7Ltp///ww///9tP///bT///20///9tP/' +
      '//bT/+S1Zf/ktWX///DD///ww///8MP///DD///ww///8MP/Qioi/xgmL0IqIv9CKiL/Qioi///ww/9CKiL/Qioi/0IqIv//' +
      '8MP///DD///ww///8MP///DD///ww///8MP/3KdW/9ynVv//8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///' +
      '8MP///DD/+y7af/su2n/7Ltp/+y7af//8MP///DD///ww///8MP///DD///ww///8MP///bT///20//ktWX/5LVl///ww///' +
      '8MP///DD///ww/9CKiL/GSYvQioi///ww///+eD///DD///ww///8MP/Qioi///ww///8MP///DD///ww///8MP///DD///w' +
      'w///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/5LVk/+S1ZP/ktWT/5LVk///ww///8MP///DD///w' +
      'w///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww//ktWX///DD///ww///8MP///DD/0IqIv8aJTFCKiL/Qioi' +
      '///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww//grFz/4Kxc///ww///8MP///DD' +
      '///ww///8MP///DD/+S1ZP//+df///nX///51///+df///DD/+S1ZP/ktWT/5LVk///ww///8MP///DD///ww///8MP///DD' +
      '///ww///8MP///DD///ww///8MP/5LVl///ww///8MP///DD///ww/9CKiL/GyUxQioi///ww///8MP///DD///ww///8MP/' +
      '//DD///ww///8MP///DD///ww///8MP///DD/+CsXP/grFz///DD///ww///8MP///DD///ww///8MP///DD///51///+df/' +
      '//DD///ww///8MP///DD///51///+df///DD///ww//ktWT///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/' +
      '//DD/+S1Zf//8MP///DD///ww///8MP/Qioi/xtaAUIqIv8cJTdCKiL///DD/+CsXP//8MP///DD///ww///8MP///DD///w' +
      'w///8MP///DD/+CsXP/grFz///DD///ww///8MP///DD///ww///8MP///DD///ww///+df///DD///ww///8MP///DD///w' +
      'w///8MP///DD///ww///8MP///DD///ww//ktWT///DD///ww///8MP///DD///ww///8MP///DD///ww//ktWX///DD///w' +
      'w///8MP///DD///ww///8MP///DD/0IqIv9CKiL/Qioi///ww/9CKiL/HSY3Qioi///ww//grFz///DD///ww///8MP///DD' +
      '///ww//grFz/4Kxc/+GuWv/hrlr/4a5a/+GuWv/hrlr/4a5a///ww///8MP///DD/+S1ZP//8MP///DD///ww///8MP///DD' +
      '///ww///8MP///DD///ww///8MP///DD///ww///8MP/5LVk///ww///8MP///DD///ww///8MP///DD///ww//ktWX///DD' +
      '///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww/9CKiL/Qioi/x4mN0IqIv//8MP///DD/+CsXP/grFz/' +
      '4Kxc/+CsXP/grFz/4a5a/+GuWv//8MP///DD///ww///8MP///DD///ww//hrlr/4a5a/+S1ZP//8MP///DD///ww///8MP/' +
      '//DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/+S1ZP//8MP///DD///ww///8MP///DD/+S1Zf/ktWX/' +
      '//DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/0IqIv8fJjdCKiL///DD///ww///' +
      '8MP///DD///ww///8MP/4a5a///ww///8MP///DD///ww///8MP///DD///42v//+Nr///DD///ww//ktWT///DD///ww///' +
      '8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww//ktWT///DD///ww///8MP///DD///ww///' +
      '8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///ng///ww/9CKiL/ICU4Qioi///w' +
      'w///8MP///DD///ww//irmL///DD///ww//hrlr///DD///ww///8MP///DD///42v//+Nr///DD///ww///+Nr/5LVk///w' +
      'w///8MP///DD///ww//ks2P/5LNj/+SzY//ks2P///DD///ww///8MP///DD///ww///8MP///DD/+S1ZP//8MP///DD///w' +
      'w///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/0Iq' +
      'Iv8hJThCKiL///DD///ww//irmL/4q5i/+KuYv/irmL/4a5a///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD' +
      '/+S1ZP//8MP///DD///ww///8MP/5LNj/+SzY//ks2P/5LNj/+SzY//ks2P///DD///ww///8MP///DD///ww///8MP///DD' +
      '///ww///8MP///DD///ww///8MP///DD/9+uYf/frmH/365h///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD' +
      '///ww///8MP/Qioi/yIkOEIqIv//8MP///DD/+KuYv/irmL/4q5i/+KuYv//8MP/4a5a///ww///8MP///DD///ww///8MP/' +
      '//DD///ww///8MP///DD/+S1ZP//8MP///DD/+SzY//ks2P/5LNj/+SzY//ks2P/5LNj/+SzY//ks2P/5LNj///ww///8MP/' +
      '//DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/9+uYf//8MP///DD///ww///8MP/' +
      '//DD///ww///8MP///DD///ww/9CKiL/IyQ3Qioi///ww//irmL/4q5i/+KuYv/irmL/4q5i///ww//hrlr///DD///ww///' +
      '8MP///DD///ww///8MP///DD///ww//ktWT///DD///ww//ks2P/5LNj/+SzY//ks2P/5LNj/+SzY//ks2P/5LNj/+SzY//k' +
      's2P///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///31///8MP///DD/9+uYf//' +
      '8MP///DD///ww///8MP///DD///ww///8MP/Qioi/yQjOUIqIv//8MP/4q5i/+KuYv/irmL/4q5i/+KuYv//8MP///DD/+Gu' +
      'Wv//8MP///DD///ww///8MP///DD///ww///8MP///DD/+S1ZP/ks2P/5LNj/+SzY//ks2P/5LNj/+SzY///8MP///DD///w' +
      'w//ks2P/5LNj/+SzY//ks2P///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///3' +
      '1///8MP///DD/9+uYf//8MP///DD///ww//ltmf///DD///ww///8MP/Qioi/yUjOkIqIv//8MP/4q5i/+KuYv/irmL/4q5i' +
      '///ww///8MP///DD///ww//ktWT///DD///ww///8MP///DD///ww///8MP/5LVk///ww///8MP/5LNj/+SzY//ks2P/5LNj' +
      '///ww///8MP///DD///ww///8MP/5LNj/0IqIv/7zLT/Qioi/0IqIv9CKiL/Qioi///ww///8MP///DD///ww///8MP///DD' +
      '///ww///8MP///DD///ww///99f///DD/9+uYf//8MP///DD///ww///8MP/5bZn/+W2Z//ltmf/5bZn/0IqIv8mIjtCKiL/' +
      '//DD///ww//irmL/4q5i/+KuYv//8MP///DD///ww///8MP///DD///ww//ktWT///DD///ww///8MP///DD///ww//ktWT/' +
      'Qioi/0IqIv/ks2P/5LNj/+SzY//ks2P///DD///ww///8MP///DD///ww/9CKiL/+821//vMtP/7zLT//c21//vNtf9CKiL/' +
      'Qioi///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///31///8MP/5bVh/9+uYf//8MP///DD///ww///8MP/' +
      '//DD///ww///8MP/Qioi/yciPEIqIv//8MP/4q5i/+KuYv/irmL///DD///ww///8MP///DD///ww///8MP///DD/+S1ZP//' +
      '8MP///DD///ww//ktWT/5LVk///ww/9CKiL/Qioi/+SzY//ks2P/5LNj///ww///8MP///DD///ww///8MP///DD/0IqIv/7' +
      'zLP//Mu0//zMtP/8zLT/+8y1//vMtf9CKiL///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///fX///ww///' +
      '8MP/365h/+W1Yf/ltWH///DD///ww///8MP///DD///ww///8MP/Qioi/ygiPEIqIv//8MP/4q5i/+KuYv/irmL///DD///w' +
      'w///8MP///DD///ww///8MP///DD///ww//ktWT/5LVk/+S1ZP//8MP///DD/0IqIv9CKiL/Qioi/+SzY//ks2P/5LNj///w' +
      'w///8MP///DD///ww///8MP///DD/0IqIv/8zLT//My0//zMtP/7zLT//My0//zMtf/9zLX/Qioi///ww///8MP///DD///w' +
      'w//frmH///DD///ww///8MP///DD///ww///8MP/365h/+W1Yf/ltWH/5bVh/+W1Yf//8MP///DD///ww///8MP/Qioi/ykj' +
      'PEIqIv/irmL/4q5i/+KuYv//8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/Qioi' +
      '//zMtP/8zLT/+820/+SzY//ks2P/5LNj///ww///8MP///DD/+SzZ///8MP/Qioi//zMtP/8y7T//Myz//zLs//8y7P/+8u0' +
      '//zMtP9CKiL///DD///ww///8MP///DD/9+uYf//8MP///DD///ww///8MP///DD/9+uYf//8MP/5bVh/+W1Yf/ltWH/5bVh' +
      '/+W1Yf/ltWH///DD///ww///8MP/Qioi/yogP0IqIv9CKiL/Qioi/0IqIv/irmL/4q5i/+KuYv//8MP///DD///ww///8MP/' +
      '37Bj/9+wY///8MP///DD///ww///+eD///DD///ww/9CKiL/+821//zMtP/8zLX/+8u0/+SzY//ks2P/5LNj///ww//ks2f/' +
      '//DD/+SzZ//ks2f/5LNn//zMtP/7y7T//My0//zMtP/8zLT/+8y1//zMtP/7y7T/Qioi///ww///8MP///DD///ww//frmH/' +
      '365h///ww///8MP///DD/9+uYf//8MP///DD///ww//ltWH/5bVh/+W1Yf/ltWH///DD///ww///8MP/Qioi/ysgP0IqIv//' +
      '8MP/Qioi/0IqIv/irmL/4q5i/+KuYv//8MP///DD///ww//fsGP///DD///ww//fsGP/37Bj///ww///8MP///DD/0IqIv/8' +
      'zbX//My0//vMtP/8zLT//Muz//zMtf9CKiL/5LNn/+SzZ//ks2f///DD///ww//ks2f/5LNn/0IqIv/7y7P//My0//zMtP/7' +
      'zLT//My0//vMtP/7zLT/Qioi///ww///8MP///DD///ww///8MP///DD/9+uYf/frmH/365h///ww///8MP///DD///ww///' +
      '8MP/5bVh/+W1Yf/ltWH/5bVh///ww///8MP/Qioi/ywgP0IqIv/irmL/4q5i/+KuYv/irmL/4q5i///ww///8MP///DD///w' +
      'w///8MP///DD///ww///8MP/37Bj///ww///8MP/Qioi//vLs//8zLP//My0//zNtf/8y7P/+8u0/0IqIv/ks2f/5LNn/+Sz' +
      'Z//ks2f///DD///ww//ks2f/5LNn/0IqIv/8y7P/+8y0//vLs//7zLT//M21//zMtP/8zLT//My0/0IqIv9CKiL///DD///w' +
      'w///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/+W1Yf/ltWH/5bVh///ww///8MP/Qioi/y0f' +
      'P0IqIv//8MP///DD///ww///8MP/4q5i///ww///8MP///DD///ww///8MP///DD/9+wY///8MP///DD/9+wY///8MP///DD' +
      '/0IqIv/8zLT/n2cf/59nH/+fZx//n2cf/59nH/+fZx//n2cf/59nH//ks2f///DD///ww//ks2f/5LNn/0IqIv/7y7P/+suy' +
      '//zMs/+fZx//n2cf/59nH/+fZx//n2cf/59nH/+fZx//n2cf/0IqIv//8MP///DD///ww///8MP///DD///ww///8MP///DD' +
      '///ww///8MP///DD///ww//ltWH/5bVh/+W1Yf//8MP/Qioi/y1fAUIqIv8uH0FCKiL///DD///ww///8MP///DD///ww///' +
      '8MP///DD///ww///8MP///DD///ww///8MP/37Bj/9+wY//irmL///DD/0IqIv/8zLT//My0//zMtP/RjDD/0Yww/9GMMP/R' +
      'jDD/0Yww/9GMMP/ks2f/5LNn/+SzZ//ks2f/5LNn/+SzZ/9CKiL/+8yz//zMs//7zLX/+8uz/9GMMP/RjDD/0Yww/9GMMP/R' +
      'jDD/0Yww//vJs/9CKiL///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/5bVh/+W1Yf//' +
      '8MP/Qioi/0IqIv9CKiL/Qioi/y8gQUIqIv//8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/4q5i/+Ku' +
      'Yv/irmL/4q5i///ww/9CKiL/+8uz//zLs//8zLP/+8y0//vLs//7y7P//Mu0//zMtf9CKiL/5LNn/+SzZ//ks2f/5LNn/0Iq' +
      'Iv9CKiL//My0//vMtP/7zLT//M21//zMtf/8zLT/+8yz//zMtP/7zLP//Myz//vMtP/8zLT/Qioi/0IqIv//8MP///DD///w' +
      'w///8MP///DD/+CrYv//8MP///DD///ww///8MP///DD/+W1Yf/ltWH///DD/0IqIv9CKiL/5bVh/+W1Yf9CKiL/MCFAQioi' +
      '///ww///8MP///DD///ww///8MP///DD///ww///8MP/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL/Qioi//zLtP/8y7P/+8uz' +
      '/0crJf9HKyX/Rysl/0crJf9HKyX//My1/0IqIv9CKiL/Qioi/0IqIv/8y7L/+8uz//vLs//7y7P/+8u0//zMtP/8zbT//My0' +
      '/0crJf9HKyX/Rysl/0crJf9HKyX//M21//vNtf9CKiL///DD/+CrYv/gq2L/4Kti/+CrYv/gq2L/4Kti/+CrYv//8MP///DD' +
      '/+W1Yf/ltWH/5bVh/+W1Yf/ltWH/5bVh/+W1Yf/ltWH/Qioi/zEhQEIqIv9CKiL///DD///ww///8MP///DD///ww///8MP/' +
      '//DD/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/0IqIv/8y7P/Rysl/0crJf9HKyX/Rysl/6VrI/9HKyX/Rysl/0crJf9HKyX/' +
      '+8yz//vLs//7y7T//Muz//zMtP/8y7P//Myz//zMtP/8zLT/Rysl/0crJf9HKyX/Rysl/6VrI/9HKyX/Rysl/0crJf9HKyX/' +
      'Qioi///ww//gq2L/4Kti/+CrYv/gq2L/4Kti/+CrYv/gq2L///DD///ww//ltWH/5bVh/+W1Yf/ltWH/5bVh/+W1Yf/ltWH/' +
      '5bVh/0IqIv8yIT9CKiL/Qioi///ww///8MP///DD///ww///8MP///DD/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/+KuYv9H' +
      'KyX/Rysl/0crJf9HKyX/Rysl/6VrI////fr///36/6VrI/+layP/Rysl//vLtf/7y7T//Muz//vMs//8zLP/+8uz//zMtP/7' +
      'y7T//My0/0crJf+layP/pWsj///9+v///fr/pWsj/0crJf9HKyX/Rysl/0crJf9HKyX/4Kti/+CrYv/gq2L/4Kti/+CrYv/g' +
      'q2L/4Kti///ww///8MP/5bVh/+W1Yf/ltWH/5bVh/+W1Yf/ltWH/5bVh/0IqIv8zIz1CKiL/Qioi/0IqIv9CKiL///DD/+Ku' +
      'Yv/irmL/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/0crJf9HKyX/Rysl/6VrI/+layP///36///9+v+layP/pWsj/0cr' +
      'Jf9HKyX/+8u0//vLtP/8y7T/+8y0//zMs//8y7P//My0/0crJf9HKyX/pWsj/6VrI////fr///36/6VrI/+layP/Rysl/0cr' +
      'Jf9HKyX/4Kti/+CrYv/gq2L/4Kti/+CrYv/gq2L/4Kti///ww///8MP///DD/+W1Yf/ltWH/5bVh/+W1Yf/ltWH/5bVh/+W1' +
      'Yf9CKiL/NCQ7Qioi/0IqIv//8MP///DD/0IqIv9CKiL/Qioi/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/0crJf//9u3/Rysl' +
      '/6VrI/+layP/pWsj/+inKP+layP/pWsj/6VrI/9HKyX//Myz//zMs//8y7P/+8u0//vMs//8zLT//My0/0crJf+layP/pWsj' +
      '/6VrI//opyj/pWsj/6VrI/+layP/Rysl///27f9HKyX/4Kti/+CrYv/gq2L/4Kti/+CrYv/gq2L/4Kti///ww///8MP///DD' +
      '/+W1Yf/ltWH/5bVh/+W1Yf/ltWH/5bVh/0IqIv81JDpCKiL///DD///ww///8MP/Qioi/0IqIv9CKiL/4q5i/+KuYv/irmL/' +
      '4q5i/+KuYv9CKiL///bt///27f9HKyX/pWsj/6VrI//opyj/6Kco/+inKP/opyj/pWsj/0crJf/7y7P/+8uz//vLsv/8zLP/' +
      '/Muz//vMtP/8zLT/Rysl/6VrI//opyj/6Kco/+inKP/opyj/pWsj/6VrI/9HKyX///bt///27f//8MP/4Kti/+CrYv/gq2L/' +
      '4Kti/+CrYv//8MP///DD///ww///8MP///DD///ww///8MP/5bVh/0IqIv9CKiL/NiQ5Qioi///ww///8MP///DD/0IqIv/q' +
      'x4H/6seB/+KuYv/irmL/4q5i/+KuYv/irmL/Qioi//vMtf//9u3/Rysl/6VrI//opyj/6Kco/+inKP/opyj/6Kco/6VrI/9H' +
      'KyX//My0//vMtf/8y7P//My0//3MtP/8zbX//My0/0crJf+layP/6Kco/+inKP/opyj/6Kco/+inKP+layP/Rysl///27f/7' +
      'y7X//M23/0IqIv//8MP/4Kti/0IqIv9CKiL///DD///ww///8MP///DD///ww/9CKiL/Qioi/0IqIv9CKiL/NyM5Qioi///w' +
      'w///8MP///DD///ww/9CKiL/6seB/+rHgf9CKiL/Qioi/+KuYv9CKiL/36SQ/8ByZv/7yrP///bt/0crJf+layP/6Kco/+in' +
      'KP/opyj//+Vs/+inKP/opyj/Rysl//zMtf/8y7T//c20//zNtv/8zLX//M21//vMtP9HKyX/6Kco/+inKP//5Wz/6Kco/+in' +
      'KP/opyj/pWsj/0crJf//9u3/+8y1//vMt/++cGX/Qioi//zKsf/8zrj/Qioi///ww///8MP///DD///ww///8MP/Qioi/76K' +
      'UP9CKiL/OCM5Qioi///ww///8MP///DD///ww/9CKiL/6seB/0IqIv9CKiL//Muz/0IqIv/BcWT/wHJl/71vY//7yrH///bt' +
      '/0crJf+layP/6Kco///lbP//5Wz//+Vs///lbP9HKyX//My1//zNtf/8zbX/+8y0//zMtP/8zbb/+8y1//3Mtv/8zLT/Rysl' +
      '///lbP//5Wz//+Vs///lbP/opyj/pWsj/0crJf//9u3//M63//zNtf++bmP/vnNo/8Byaf/8yrP/+smx/0IqIv//8MP///DD' +
      '///ww///8MP///DD/0IqIv9CKiL/OSQ5//DD///ww///8MP/Qioi/0IqIv/qx4H/Qioi/0IqIv/8zLX/+8u1/9yXhP/RhnP/' +
      'vm1g/7xrYP/7zLX///bt/6VrI//opyj///Om///lbP//86b/6Kco/0crJf/8zbT//My0//zLtP/8zbX/+821//zMtf/7zbX/' +
      '+8y0//zLtP9HKyX/6Kco///zpv//5Wz///Om/+inKP+layP///bt///OuP/7z7n/vW9k/7xrX//NgnH/36GN//3Ntv/7y7T/' +
      'Qioi///ww///8MP///DD///ww///8MP/Qioi/76KUP9CKiL/OiQ5Qioi/0IqIv//8MP/Qioi/+rHgf/qx4H/Qioi/0IqIv/8' +
      'zLX//Mqz//zIsf/WinT/0497/71uYf/8zrf/+8qx///27f9HKyX/6Kco/0crJf9HKyX///bt//zNtf/7y7T//My0//zMtP/7' +
      'zbX//My0//vMtP/7zLT/+8y0//zMtP/8zLP///bt/0crJf9HKyX/6Kco/0crJf//9u3//c62//zMtf/8zrj/vG5i/9SRfP/Y' +
      'jnr//Miv//zLs//6ybL/Qioi///ww///8MP///DD///ww/9CKiL/4bZ1/76KUP9CKiL/OyU3Qioi/76KUP9CKiL/6seB/+rH' +
      'gf/qx4H/Qioi//fKsv/7y7P/+8uz//S8pP/prpr/vGpf//zKsv/8zLT//My1//zMtf/7y7T//Muz//zMtP/7zLT/+8y0//vM' +
      'tP/8zLX/+8y0//vLs//7zLT//Mu0//zMtf/8zLT/+8y0//zMtP/7zLX//c21//zMtf/8zLT//My0//zNtf/8zbX//M22//zO' +
      't/+9b2P/66yY//G6pP/7ybL//My0/0IqIv//8MP///DD///ww///8MP///DD/0IqIv++ilD/Qioi/zwlN0IqIv++ilD/6seB' +
      '/+rHgf/qx4H/6seB/0IqIv9CKiL/+cuz//vLtP/7zLb//Mix//bEq/9CKiL/+c22//vMtv//qbr//6m6//+puv/7zLP//My0' +
      '//vMtf/7zLP/+8uz//vMtP/7zLT//My0//vMs//8zLX//My0//zMtf/9zbX//M20//vMtP//qbr//6m6//+puv/8zbX/+sy1' +
      '///WwP9CKiL/98Gn/0IqIv/7y7T/+sqy//nLtf9CKiL///DD///ww///8MP///DD/0IqIv/htnX/vopQ/0IqIv89JjVCKiL/' +
      'vopQ/76KUP++ilD/6seB/+rHgf9CKiL/Qioi//nMtv/5zLb/Qioi//TKuP9CKiL/+dPA//vKsf//qbr//6m6//+puv/8zbP/' +
      '+8yz//zMtP/8y7T/+8yz//zMs//8zLT/+8uz//vMs//7y7P//My1//vMs//8zLT//My1//zNtP//qbr//6m6//+puv/8zLT/' +
      '+8uy///ax/9CKiL/Qioi///gm/9CKiL/+sew/0IqIv9CKiL/4bZ1/0IqIv//8MP/Qioi/76KUP++ilD/Qioi/z4mM0IqIv9C' +
      'KiL/Qioi/0IqIv9CKiL/6seB/+rHgf9CKiL/Qioi/0IqIv//4Jv/Qioi/0IqIv9CKiL//Mu2//zMtv/8y7P/+8y1//zMtP/8' +
      'zLT//My0//vMs//7zLT/rWJK//vLtP/8zLT/+8y0/61iSv/9zbX//My0//zMtP/8zbb//M21//zNtf/9zbb//Mu2//3Nt//8' +
      'zbf/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/+G2df/htnX/4bZ1/0IqIv9CKiL/Qioi/z8qLUIqIv/qx4H/6seB/+rH' +
      'gf/qx4H/Qioi/0IqIv++ilD/vopQ/0IqIv9CKiL/+9G7//vLs//8zLb/+8y0//3NtP/8zLT//M21//vMtP/8zbX/rWJK/61i' +
      'Sv+tYkr//My0//vMtP/8zLT//My0//zMtf/7y7P//My1//zNtv/7y7P/+9C8/0IqIv++ilD/vopQ/0IqIv//0Wr/Qioi/+G2' +
      'df/htnX/4bZ1/+G2df9CKiL/Qioi/0ArK0IqIv/qx4H/6seB/+rHgf9CKiL//9Fq/0IqIv++ilD/vopQ/0IqIv9CKiL/+8+4' +
      '//zMtf/7y7T//M20//zNtf/8zbb//M21//zNtv/8zLX//My1//zNtP/7zLT//Mu0//zMtf/8zbX//My1//zLtP/8zrj/+8uz' +
      '//rNtv9CKiL/Qioi/76KUP//0Wr//9Fq///zr///0Wr//9Fq/+G2df/htnX/4bZ1/0IqIv9BKytCKiL/vopQ/76KUP//0Wr/' +
      '/9Fq///zr///0Wr//9Fq/76KUP++ilD/Qioi/0IqIv9CKiL/xp6N//vPuf/8y7T//Mmx//zNtf/7zLP//M23//vLtP/6yrT/' +
      '+8y1//vLs//8zrj//Mqx//vMtP/7zrj/OC0p/0IqIv9CKiL/Qioi/76KUP//0Wr///Ov///Rav+NTSL//9Fq///zr///0Wr/' +
      '4bZ1/0IqIv9CKiL/QiwpQioi///Rav//86///9Fq/41NIv//0Wr///Ov///Rav++ilD/vopQ/76KUP9CKiL/Qioi/0IqIv9C' +
      'KiL/Qioi/yQTEv/AcGX/vGlg/75tYv+9bmT/vW1i/8F0af9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv++ilD/vopQ/76KUP9C' +
      'KiL//9Fq/41NIv+NTSL/jU0i///Rav9CKiL/Qioi/0IqIv9DLSZCKiL//9Fq/41NIv+NTSL/jU0i///Rav9CKiL/vopQ/0Iq' +
      'Iv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/u21h/71uZP+6bGH/vG5j/75uYv+9cWX/Qioi/0IqIv9CKiL/Qioi/0Iq' +
      'Iv9CKiL/Qioi/76KUP9CKiL//9Fq///Rav//0Wr/jU0i///Rav//0Wr//9Fq/0QtCP/Rav//0Wr//9Fq/41NIv//0Wr//9Fq' +
      '///Rav9CKiL/RDwIQioi/82EcP/Pi3f/zoh0/9CJdf/Sjnr/zoZy/0IqIv9ESgFCKiL/RE0F/9Fq///Rav//0Wr//9Fq///R' +
      'av9FLgX/0Wr//9Fq///Rav//0Wr//9Fq/0U3EkIqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/+u1n//pq5L/66+Y/+qwmf/qrZP/' +
      '67Sf/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0VOA0IqIv//0Wr/Qioi/0YvA0IqIv//0Wr/Qioi/0Y1FUIqIv9CKiL/inRN' +
      '/+mbFP/37c7/9+3O/0IqIv9qX2T/+cqy//zNt//7zLX/+8y2//rNtv/5zbT/Qioi//ftzv/37c7/9+3O/4p0Tf9CKiL/Qioi' +
      '/0czGUIqIv9CKiL/Qioi///PPP+KdE3/6ZsU/+mbFP/37c7/Qioi//fs7v9pW2H/9s27//bPu//2yLP/9tPA/2VVXP9CKiL/' +
      '9+3O//ftzv/37c7/inRN//ftzv9CKiL/Qioi/0IqIv9IMhtCKiL/Qioi//ftzv//zzz/inRN/3VAGf91QBn//888//ftzv9C' +
      'KiL/Qioi//Hl5/9lVV3/a1pi/21cZf9nVmD/Qioi/0IqIv//zzz//888///PPP/pmxT/inRN//ftzv/37c7/Qioi/0IqIv9J' +
      'MhtCKiL/9+3O//ftzv/pmxT/inRN/3VAGf//zzz//888/0IqIv//9+//Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi///3' +
      '7/9CKiL//888///PPP//zzz/inRN//ftzv/37c7/9+3O/0IqIv9KMR1CKiL/9+3O//ftzv/Yx5//inRN/+mbFP+KdE3/inRN' +
      '//ftzv9CKiL/t56W/7eelv//9+////fv///37///9+////fv/7eelv+3npb/Qioi///PPP+KdE3/inRN///PPP+KdE3/2Mef' +
      '//ftzv/37c7/Qioi/0swH0IqIv/pmxT/2Mef/9jHn//Yx5//inRN/4p0Tf/37c7/9+3O/4p0Tf9CKiL///fv///37/+3npb/' +
      't56W/7eelv+3npb/t56W///37///9+//Qioi/4p0Tf91QBn/dUAZ/4p0Tf+KdE3/2Mef/9jHn//Yx5//9+3O/0IqIv9MLyFC' +
      'KiL//888///PPP/pmxT/2Mef/9jHn//Yx5//9+3O//ftzv/37c7/inRN/0IqIv//9+////fv///37///9+////fv///37///' +
      '9+////fv///37/9CKiL/inRN/3VAGf//zzz//888///PPP/Yx5//2Mef/9jHn//37c7/9+3O/0IqIv9NLyFCKiL/dUAZ///P' +
      'PP//zzz/6ZsU/9jHn/+MqVn/ZINC//ftzv/37c7/jKlZ/2SDQv9CKiL///fv///37///9+////fv///37///9+////fv/0Iq' +
      'Iv/pmxT//888///PPP//zzz//888///PPP/Yx5///888///PPP//zzz/6ZsU/0IqIv9OLiNCKiL/pl4i/3VAGf91QBn//888' +
      '///PPP9kg0L/ZINC/2SDQv/37c7/ZINC/2SDQv9kg0L/Qioi///37///9+////fv///37///9+////fv///37/9CKiL/9+3O' +
      '/+mbFP//zzz//888///PPP/37c7//888///PPP//zzz//888///PPP/pmxT/Qioi/08tJUIqIv//zzz//888/3VAGf//zzz/' +
      '/888///PPP/Yx5//ZINC/2SDQv/37c7/9+3O/2SDQv9kg0L/Qioi///37///9+////fv///37///9+////fv///37/9CKiL/' +
      '9+3O//ftzv/37c7/9+3O//ftzv/37c7//888///PPP//zzz/dUAZ///PPP//zzz/6ZsU/0IqIv9QLCdCKiL/9+3O/+mbFP//' +
      'zzz//888///PPP//zzz//888/9jHn//37c7/9+3O//ftzv/37c7/9+3O//ftzv9CKiL///fv///37///9+////fv///37///' +
      '9+////fv/0IqIv/37c7/9+3O//ftzv/37c7/9+3O//ftzv//zzz//888/6ZeIv91QBn/dUAZ///PPP//zzz/9+3O/0IqIv9R' +
      'LCdCKiL/9+3O//ftzv/pmxT//888///PPP//zzz/2Mef///PPP/37c7//888///PPP/pmxT/9+3O//ftzv9CKiL///fv///3' +
      '7///9+////fv///37///9+////fv/0IqIv/37c7/9+3O/4ypWf9kg0L/9+3O//ftzv/pmxT//888///PPP91QBn//888///P' +
      'PP+MqVn/ZINC/0IqIv9SKylCKiL/9+3O//ftzv/37c7/9+3O/4ypWf9kg0L/2Mef///PPP//zzz//888///PPP//zzz/6ZsU' +
      '///PPP/pmxT/Qioi///37///9+////fv///37///9+////fv///37/9CKiL/9+3O/2SDQv9kg0L/ZINC//ftzv/37c7/9+3O' +
      '/+mbFP//zzz//888///PPP9kg0L/ZINC/2SDQv/37c7/Qioi/1MsJ0IqIv/37c7/9+3O/2SDQv9kg0L/ZINC/9jHn//37c7/' +
      '/888///PPP//zzz//888///PPP//zzz//888/0IqIv//9+////fv///37///9+////fv/+HKzP/hysz/Qioi//ftzv/37c7/' +
      'ZINC/2SDQv/37c7/9+3O//ftzv+MqVn/ZINC///PPP//zzz//888/2SDQv9kg0L/Qioi/1QsJ0IqIv9CKiL/2Mef/9jHn/9k' +
      'g0L/ZINC/9jHn///zzz//888///PPP//zzz/dUAZ///PPP//zzz/6ZsU/0IqIv/hysz/4crM/+HKzP/hysz/4crM///37///' +
      '9+//Qioi//ftzv/37c7//888//ftzv//zzz//888/2SDQv9kg0L/ZINC/9jHn//Yx5//2Mef/9jHn/9CKiL/Qioi/1UtJkIq' +
      'Iv9CKiL/Qioi/9jHn//Yx5//2Mef///PPP//zzz//888/6ZeIv91QBn/dUAZ///PPP//zzz/Qioi///37///9+////fv///3' +
      '7///9+////fv///37/9CKiL/9+3O///PPP//zzz//888///PPP//zzz/6ZsU/2SDQv/Yx5//2Mef/9jHn/9CKiL/Qioi//vM' +
      'tf9CKiL/Vi0mQioi//vKsv/8zbX/Qioi/9jHn/9CKiL/6ZsU/+mbFP//zzz//888/3VAGf//zzz//888///PPP9CKiL///33' +
      '///99////ff///33///99////ff///33/0IqIv/37c7/9+3O///PPP//zzz//888///PPP//zzz//888/0IqIv/Yx5//Qioi' +
      '//vMtP/8zLb/+8u1/0IqIv9XLSZCKiL//M21//vLtP/8y7P/Qioi/0IqIv/d0K3//888///PPP//zzz//888///PPP//zzz/' +
      '/888/0IqIv9CKiL/Qioi/0IqIv+BUx3/gVMd/0IqIv9CKiL/Qioi//ftzv//zzz//888///PPP//zzz/dUAZ///PPP//zzz/' +
      'Qioi/0IqIv/8y7T//My0//vLtP/6yrT/Qioi/1gtJkIqIv/3y7X/+8y1//zLs//8y7T/Qioi/93Qrf/pmxT//888/+mbFP//' +
      'zzz//888///PPP//zzz/Qioi/8iMJv/IjCb/gVMd//jFU//4xVP/gVMd/8iMJv9CKiL/9+3O///PPP//zzz//888/6ZeIv91' +
      'QBn/dUAZ///PPP9CKiL//Mu0//vLs//7y7T//Mu0//XRwP9CKiL/WS0mQioi/0IqIv/31MP//Myz//3Ntv9CKiL/9+3O/93Q' +
      'rf/37c7/6ZsU///PPP//zzz/9+3O///PPP9CKiL/mmIe/5piHv+BUx3/+MVT/4FTHf+BUx3/mmIe/0IqIv/37c7/6ZsU/+mb' +
      'FP//zzz//888/3VAGf//zzz//888/0IqIv/8yrL//M22//rJsv/008L/Qioi/0IqIv9aLiRCKiL/Qioi//fSwP9CKiL/9+3O' +
      '//ftzv/d0K3/jKlZ/2SDQv/37c7/9+3O//ftzv/37c7/Qioi/+asN//IjCb/yIwm/4FTHf+BUx3/yIwm/92hLf9CKiL/9+3O' +
      '//ftzv//zzz/jKlZ/2SDQv//zzz//888///PPP//zzz/Qioi//bLtv/3zbr/Qioi/0IqIv9bLyJCKiL/Qioi/0IqIv/37c7/' +
      '9+3O/2SDQv9kg0L/ZINC//ftzv/37c7/9+3O//ftzv9CKiL/5qw3/+asN//IjCb/yIwm/5VjHv/IjCb/3aEt/0IqIv/37c7/' +
      '9+3O/2SDQv9kg0L/ZINC///PPP//zzz//888/4ypWf9CKiL/Qioi/0IqIv9CKiL/XDIbQioi/0IqIv/37c7/ZINC/2SDQv/d' +
      '0K3/3dCt//ftzv/37c7/Qioi/+asN//mrDf/yIwm/8iMJv+VYx7/yIwm/92hLf9CKiL/9+3O//ftzv/d0K3/ZINC/2SDQv//' +
      'zzz//888/0IqIv9CKiL/XTIcQioi/8iMJv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv/37c7/5qw3/+asN//mrDf/5qw3/8iM' +
      'Jv+VYx7/yIwm/92hLf/doS3/9+3O/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/5FhIP/IjCb/Qioi/14yHEIqIv/IjCb/5qw3' +
      '/+asN//mrDf/5qw3/+asN//mrDf/Qioi/+asN//mrDf/5qw3/+asN/+VYx7/yIwm/8iMJv/doS3/3aEt/0IqIv/doS3/3aEt' +
      '/92hLf/doS3/3aEt/92hLf/doS3/yIwm/0IqIv9fMhxCKiL/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/' +
      '5qw3/+asN//IjCb/Qioi/8iMJv/IjCb/3aEt/92hLf/doS3/3aEt/92hLf/doS3/3aEt/92hLf/doS3/3aEt/92hLf9CKiL/' +
      'YDEeQioi/8iMJv/mrDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/8iMJv9CKiL/Qioi/8iMJv/I' +
      'jCb/3aEt/92hLf/doS3/3aEt/92hLf/doS3/3aEt/92hLf/doS3/3aEt/8iMJv9CKiL/YTEOQioi/8iMJv/zvEn/87xJ//O8' +
      'Sf/zvEn/87xJ//O8Sf/zvEn/87xJ//O8Sf/zvEn/5qw3/0IqIv9hQQ7IjCb/yIwm//O8Sf/zvEn/87xJ//O8Sf/zvEn/87xJ' +
      '//O8Sf/zvEn/87xJ//O8Sf/IjCb/Qioi/2IyDUIqIv/IjCb/yIwm/8iMJv/IjCb/yIwm/8iMJv/IjCb/yIwm/8iMJv/IjCb/' +
      'yIwm/0IqIv9iQQ1CKiL/Qioi/8iMJv/IjCb/yIwm/8iMJv/IjCb/yIwm/8iMJv/IjCb/yIwm/8iMJv9CKiL/YzMMQioi/0Iq' +
      'Iv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Y0EMQioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi' +
      '/0IqIv9CKiL/Qioi/0IqIv9CKiL/ZDQKQioi//vLs//8zLP/+8y0//vLs//8zbX//M23//vNtf+3k4b/Qioi/2RCCkIqIv+4' +
      'm4z//Mu0//zKs//8y7P//My0//vMtP/7zLb//My1/0IqIv9lNApCKiL//My0//rKtP/7zLX/+8y0//vNtP/8zbb/+821/7eR' +
      'g/9CKiL/ZUIKQioi/8Gklv/7yrL/+8u0//zMtf/8zLT//My0//zMtf/7zLT/Qioi/2YzC0IqIv9CKiL/Qioi/0IqIv9CKiL/' +
      'Qioi/0IqIv9CKiL/Qioi/7aRhP9CKiL/ZkILQioi/8Kklf9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9n' +
      'MgxCKiL/s3gn/7N4J//gpDr/s3gn/7N4J/+zeCf/s3gn/7N4J//gpDr/Qioi/0IqIv9nQgxCKiL/Qioi/+CkOv+zeCf/s3gn' +
      '/7N4J/+zeCf/s3gn/+CkOv+zeCf/s3gn/0IqIv9oMgxCKiL/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/' +
      '4KQ6/0IqIv9oQgxCKiL/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/0IqIv9pMgxCKiL/4KQ6///w' +
      'y///8Mv/i1on/4taJ/+LWif///DL///wy//gpDr/4KQ6/0IqIv9pQgxCKiL/4KQ6/+CkOv//8Mv///DL/4taJ/+LWif/i1on' +
      '///wy///8Mv/4KQ6/0IqIv9qMgxCKiL/s3gn/+CkOv+LWif///DL///wy///8Mv/i1on/4taJ//gpDr/4KQ6/0IqIv9qQgxC' +
      'KiL/4KQ6/+CkOv+LWif/i1on///wy///8Mv///DL/4taJ//gpDr/s3gn/0IqIv9rMgxCKiL/s3gn///wy///8Mv/i1on/4ta' +
      'J/+LWif///DL///wy/+zeCf/s3gn/0IqIv9rQgxCKiL/s3gn/7N4J///8Mv///DL/4taJ/+LWif/i1on///wy///8Mv/s3gn' +
      '/0IqIv9sMgxCKiL/s3gn/4taJ/+LWif///DL///wy///8Mv/i1on/4taJ/+zeCf/s3gn/0IqIv9sQgxCKiL/s3gn/7N4J/+L' +
      'Wif/i1on///wy///8Mv///DL/4taJ/+LWif/s3gn/0IqIv9tMQ1CKiL/s3gn/7N4J///8Mv///DL/4taJ/+LWif/i1on///w' +
      'y///8Mv/s3gn/7N4J/9CKiL/bUINQioi/7N4J/+zeCf///DL///wy/+LWif/i1on/4taJ///8Mv///DL/7N4J/+zeCf/Qioi' +
      '/24wD0IqIv+zeCf/4KQ6/+CkOv//8NP///DT///w0///8NP///DT///w0//gpDr/4KQ6/+CkOv+zeCf/Qioi/25BD0IqIv+z' +
      'eCf/4KQ6/+CkOv/gpDr///DT///w0///8NP///DT///w0///8NP/4KQ6/+CkOv+zeCf/Qioi/28wD0IqIv+zeCf///DT///w' +
      '0///8NP///DT///w0///8NP///DT///w0///8NP///DT/+CkOv+zeCf/Qioi/29BD0IqIv+zeCf/4KQ6///w0///8NP///DT' +
      '///w0///8NP///DT///w0///8NP///DT///w0/+zeCf/Qioi/3AwD0IqIv+zeCf/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/' +
      'p3xT/6d8U/+nfFP/p3xT/6d8U/+zeCf/Qioi/3BBD0IqIv+zeCf/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+n' +
      'fFP/p3xT/6d8U/+zeCf/Qioi/3EwD0IqIv//9dv///Xb///12///9dv///Xb///12///9dv///Xb///12///9dv///Xb///1' +
      '2/+zeCf/Qioi/3FBD0IqIv+zeCf///Xb///12///9dv///Xb///12///9dv///Xb///12///9dv///Xb///12///9dv/Qioi' +
      '/3IwD0IqIv+zeCf/3dC3/93Qt//d0Lf/3dC3/93Qt//d0Lf/3dC3/93Qt//d0Lf/3dC3/7N4J/9CKiL/Qioi/3JBD0IqIv9C' +
      'KiL/s3gn/93Qt//d0Lf/3dC3/93Qt//d0Lf/3dC3/93Qt//d0Lf/3dC3/93Qt/+zeCf/Qioi/3MwDkIqIv9CKiL/Qioi/0Iq' +
      'Iv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/c0IOQioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi' +
      '/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv8=' },
  };
  // Piskel 換裝素材依可獨立搭配的部位分類。
  const wardrobeArt = {
    "IMP-watch": { label: "黃銅懷錶", slot: "belt", pixels:
      'TkUCVTon/1U6J/9PRARVOif//9uF///bhf9VOif/UEQEVTon///bhf//24X/VTon/1FFA1U6J/9VOif/Piok/1JFA++4XP+5' +
      'gjb/Piok/1NFA72GQP+9hkD/vYZA/1REBb2GQP/236z///XY//bfrP+9hkD/VUEB99CC/1VDB000Jf/236z///XY/4BcO///' +
      '9dj/9t+s/000Jf9WQAo+KiT/Piok//fQgv9NNCX/9t+s//bfrP+AXDv/9t+s//bfrP9NNCX/V0EJPiok//fQgv9NNCX/9t+s' +
      '//bfrP/236z/gFw7//bfrP9NNCX/WEIHPiok/z4qJP9NNCX/9t+s//bfrP/236z/TTQl/1lFA000Jf9NNCX/TTQl/w==' },
    "RI-skin": { label: "調查者膚色", slot: "skin", pixels:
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
      'tf/8zLT//M21//zNtf/7zLT//My0//zMtP/8zLX//Muz//zMtP/7zLT/+8y1//vLtf/8zbf/qYJ0/zIhH/8xJSP/Nykk/0Iq' +
      'Iv9CKiL/NysqQioi/21WS//8zLb/+8my/9+kkP/Acmb/+8qz//vKs//7zLT/+8y0//zMtf/7zbX//My0//zNtP/8zbX//My1' +
      '//vNtf/8zLX//Mu0//3NtP/8zbb//My1//zNtf/7zLT/+820//vNtP/8zLT/+8y1//zMtP/7zLT//M21//vMtP/7zLT/+8y2' +
      '//vMtf/7zLf/vnBl/9aTgf/8yrH//M64/2ZOSP9CKiL/OCosQioi/0IqIv/8y7P//Mu1/8FxZP/AcmX/vW9j//vKsf/8zbb/' +
      '/Mu0//zMtf/8zLX//M22//zLtP/7zbX//M21//vNtP/8zLX//M21//zNtf/7zLT//My0//zNtv/7zLX//cy2//zMtP/8zLT/' +
      '/Muz//zLtP/8zLT//My0//zNtf/7zLX//M22//vNtf/8zrf//M21/75uY/++c2j/wHJp//zKs//6ybH/Qioi/0IqIv85KixC' +
      'KiL/Qioi//zMtf/7y7X/3JeE/9GGc/++bWD/vGtg//vMtf/8y7P//Mu1//zMtf/7y7P/+8y0//vMtf/8zbX//My2//zNtP/8' +
      'zLT//Mu0//zNtf/7zbX//My1//vNtf/7zLT//Mu0//zLtP/7zLT//M20//vMtf/8zbT//My1//zNtf/9zrX//864//vPuf+9' +
      'b2T/vGtf/82Ccf/foY3//c22//vLtP9CKiL/Qioi/zoqLEIqIv9CKiL//My1//zKs//8yLH/1op0/9OPe/+9bmH//M63//vK' +
      'sf/7y7T/+8y0//vLtP/8zLT//M21//zNtf/8zbX/+8u0//zMtP/8zLT/+821//zMtP/7zLT/+8y0//vMtP/8zLT//Myz//zM' +
      'tf/8zbT/+8y0//zMtP/8zLT//M22//3Otv/8zLX//M64/7xuYv/UkXz/2I56//zIr//8y7P/+smy/0IqIv9CKiL/OysqQioi' +
      '//fKsv/7y7P/+8uz//S8pP/prpr/vGpf//zKsv/8zLT//My1//zMtf/7y7T//Muz//zMtP/7zLT/+8y0//vMtP/8zLX/+8y0' +
      '//vLs//7zLT//Mu0//zMtf/8zLT/+8y0//zMtP/7zLX//c21//zMtf/8zLT//My0//zNtf/8zbX//M22//zOt/+9b2P/66yY' +
      '//G6pP/7ybL//My0//bDqv9CKiL/PCsqQioi/0IqIv/5y7P/+8u0//vMtv/8yLH/9sSr/0IqIv/5zbb/+8y2//zMtP/8zLT/' +
      '+8y1//vMs//8zLT/+8y1//vMs//7y7P/+8y0//vMtP/8zLT/+8yz//zMtf/8zLT//My1//3Ntf/8zbT/+8y0//zMtP/8zLT/' +
      '/M22//zNtf/6zLX//9bA/0IqIv/3waf/+824//vLtP/6yrL/+cu1/0IqIv9CKiL/PSwoQioi/0IqIv/5zLb/+cy2//rGrv/0' +
      'yrj/Qioi//nTwP/7yrH//Muz//vLtf/7zLT//M2z//vMs//8zLT//Mu0//vMs//8zLP//My0//vLs//7zLP/+8uz//zMtf/7' +
      'zLP//My0//zMtf/8zbT/+8y0//3Ntv/8zbX//My0//vLsv//2sf/Qioi//LPvv/5xav/+cu1//rHsP9CKiL/Qioi/z4tJkIq' +
      'Iv9CKiL/Qioi/xgIDv9CKiL/Qioi/0IqIv/8y7b//My2//zLs//7zLX//My0//zMtP/8zLT/+8yz//vMtP/7zLT/+8u0//zM' +
      'tP/7zLT/+8y1//3Ntf/8zLT//My0//zNtv/8zbX//M21//3Ntv/8y7b//c23//zNt/9CKiL/Qioi/0IqIv9CKiL/Qioi/0Iq' +
      'Iv9CKiL/Py8CQioi/0IqIv8/MxlCKiL/Qioi//vRu//7y7P//My2//vMtP/9zbT//My0//zNtf/7zLT//M21//vLs//7zLT/' +
      '+8y0//zMtP/7zLT//My0//zMtP/8zLX/+8uz//zMtf/8zbb/+8uz//vQvP9CKiL/P08CQioi/0IqIv9ANBhCKiL/Qioi//vP' +
      'uP/8zLX/+8u0//zNtP/8zbX//M22//zNtf/8zbb//My1//zMtf/8zbT/+8y0//zLtP/8zLX//M21//zMtf/8y7T//M64//vL' +
      's//6zbb/Qioi/0IqIv9BNRZCKiL/Qioi/0IqIv/Gno3/+8+5//zLtP/8ybH//M21//vMs//8zbf/+8u0//rKtP/7zLX/+8uz' +
      '//zOuP/8yrH/+8y0//vOuP84LSn/Qioi/0IqIv9CKiL/QjcSQioi/0IqIv9CKiL/Qioi/0IqIv8kExL/wHBl/7xpYP++bWL/' +
      'vW5k/71tYv/BdGn/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/QzwIQioi/7ttYf+9bmT/umxh/7xuY/++bmL/vXFl/0IqIv9E' +
      'PAhCKiL/zYRw/8+Ld//OiHT/0Il1/9KOev/OhnL/Qioi/0U3EgAAAP8PBAn/GggQ/xEFC/8cChP/Qioi/+u1n//pq5L/66+Y' +
      '/+qwmf/qrZP/67Sf/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0Y2FAAAAP8AAAD/8cKu/2JVWv/27u//8uLm/2pfZP/5yrL/' +
      '/M23//vMtf/7zLb/+s22//nNtP9vY2r/8eLl/+HT1/9iUVv/7MOu/wAAAP8AAAD/RzUWAAAA/wAAAP/81MD/+sqz/2ZXXv/z' +
      '5Of/8+bo//fs7v9pW2H/9s27//bPu//2yLP/9tPA/2VVXP/06ev/8uXo/+LU2f9lU13/+8qz//vSwP8AAAD/AAAA/0g0GAAA' +
      'AP8AAAD/+siv//zLtP/7zbb/ZVZe//Tm6P/y5ef/8uTn//Hl5/9lVV3/a1pi/21cZf9nVmD/8+jp//Hi5f/y5Ob/4tTZ/2pb' +
      'Y//8zLb/+8u1//vDq/8AAAD/AAAA/0k0GAAAAP/2yLD/+8mx//zLtf/6yrP/al1j//fs7f/x5eb/8ePm//Hj5v/y5Of/8ePm' +
      '//Hk5//y5Of/8ePm//Hk5v/x4uX/5tve/2tdZf/7ybL/+8mz//zKtP/2yrT/AAAA/0ozGhoIEP8EAQL/+8y2//vLtf/8y7T/' +
      '+8qy/3BhaP/y5ef/8uPl//Lk5v/y5Ob/8uXm//Hj5v/x5Ob/8uTn//Hj5v/x4+b/8uTm/+XZ3f9kVV7/+8qy//vMtv/7zbb/' +
      '+su1/xEIC/8AAAD/SzMaDwYG//bOuv/7y7T/+8u1//vMtf/7zLj/Z1df//Li5f/x5Ob/8uXn//Lk5v/x4+f/8uTn//Lk5v/y' +
      '5Of/8uXn//Pl6P/y5ef/4NHX/2hYYP/7z7r/+8y1//vKs//8y7T/9cy6/xIIDP9MMhwTBgz/FwoK//zKtP/7yrT//M22//zK' +
      's/9nQj7/aV1j//Xr7f/x5ef/8uTn//Hj5v/y5eb/8uTm//Lk5v/z5Of/8+Xn//Ll5//y5Ob/5tve/3Jma/+PYFr/+siw//vL' +
      'tP/8yrT/+8my/x0KE/8UBgz/TTEeEAUK/xgJEP/6zbj/+8y1//zMtf/7zbf/6rOg/xAFCv9BNTn/8eXo//Hk5//x5OX/8uTm' +
      '//Lk5v/y5Ob/8ePm//Lk5v/z5ef/8uTn//Ll5//y5ef/jYGG/w0FCP/6xq7/+8y1//vLtf/8zrf/+dHA/xwJEf8NAwf/TjAf' +
      'Gw0R/xMGDP/3zrj//Mu0//vLtf/8zLb/+syz/xYFDf8MAQT/5Nfb//Hj5v/w4uX/8+Tn//Hk5v/y5Ob/8+Tn//Lk5//y5Of/' +
      '8+Xn//Pl6P/y5Of/8uTn/5CCif8ZCBD/3ZWB//vKs//7y7T/+8u0//vMtf/6x6z/FwcO/08wIBQIDP8WBw7/+8my//vMtf/8' +
      'zbX//My0//vIsf8XBg3/AQEB/9fHzv/Zy9H/8ePm//Lk5v/x5OX/8ePm//Lk5v/x5Ob/8uXm//Lk5v/x4+X/59nd/9jI0P+a' +
      'ipP/EwYM/xMKDP/8zLT/+821//vMtP/7y7T/+su0/xgID/8AAAD/UC8iGAgQ/xwKEv/60b7//M22//vLtf/7zLX//M64/92b' +
      'h/8YBw3/CwED/+nZ3v/Yx87/18nQ/+7g4//y4+b/8ePl//Lj5v/x4+X/8uTm//Pl6P/i0dX/2MbO/9jIz//p2t7/Hxkc/xwK' +
      'E//zuaH/+8uz//3MtP/8y7T/+822//rIs/8YCA//GgoP/1EuJBwKE/8MBAj/Ew0M//zJs//7zLX//M21//rKs//7yLL/FQkM' +
      '/xMGDP8CAQL/7d/k//Ln6f/czdP/4dLX/9/S1//w4+X/8eLk//Lj5v/x4+X/3M7T/9/S1//u4uL/7+Di/+va4P8iHB7/FgcO' +
      '/8J/a//8y7L//Mu0//vNtP/6yrP/+sq1/w8MCv8LAwf/EwQM/1ItJhIFDf8QBgv/BwIF//zIsP/8zLX//Mu0//3KtP/7y7T/' +
      '67mm/xoJEf8bCRD/z73E/9nM0f/m1Nj/6dzf//Di5f/w4uX/8OLk//Lk5f/x4+b/8eTl//Hj5f/x4+X/5tjd/+jc3//Yys//' +
      'Hxgc/xgHDv8UBw3/88Ks//vKs//7y7P//Mu0//vLtP/6yLH/FAUM/w4FCP8eDRX/Uy0mHAkR/xcQEP/8y7P/+8yz//zNtf/8' +
      'y7T/+822/92ahf8LAgj/FQcO/wsKCv/x4uX/8+fq//Dg4//y5ej/28zT/9jI0P/YydD/2MjP/9jIz//Yyc//2cnQ/9rM0f/u' +
      '3uH/8OLk//Pn6v/x5Of/FAgN/xQHDf8yIR7/3pmF//zMtP/8zLT/+8u1//zLtf/7yrT/FQ8O/xIGCv9ULiX8zLP//My2//3M' +
      'tf/7zLT//Mu0//vLtP+6a13/GwgQ/xYGDf8YCQ7/4NTa//Dg5P/x5Ob/8+fp//Hj5v/x4+b/8+Xn//Lk5//y5Of/8ePm//Lk' +
      '5v/x4+X/8eXn//Ll5//x4uX/49vf/xMHDP8UBg3/HAwU/8l7a//8yrP/+8u0//vMtP/8zbX/+8u0//3LtP8ZBw//VS0mQioi' +
      '//zLtP/7y7T//M21//rLsv/8zbb/+824//vLtf8OBgn/EwYM/x0JEf9pWGH/alti/+bb3v/l1Nn/793g//Dh5P/x5Ob/8OLl' +
      '//Di5f/w4eT/8eLl/+/f4v/i1tr/5NTX/2tdZP9kVVz/HAoS/xYHDv8mHhv/+sy2//zNtv/8zbX//M21//vMtf/8y7T/+8y1' +
      '/0IqIv9WLSZCKiL/+8qy//zNtf/8zLP//My1//vOuP/7zrf//My0/w8FCf8UBw3/ppKb/8W2vf/HuMD/a15m/2JTW/9kVV3/' +
      'Z1lf/2NUXP9lV17/Zlhf/2ZXX/9jVFr/ZVZd/19RWP9bTlT/xLW8/8CwuP+ik5v/GQkP/yUdGv/8y7T/+9C6//vPuP/8zbb/' +
      '+8y0//zMtv/7y7X/Qioi/1ctJkIqIv/8zbX/+8u0//zLs//7ybH/wXRp//7Yw//7x63/FQkO/xkJD/+ei5X/o5Oc/8e5wP/F' +
      'tbz/xre+/8a2vv/Ftb3/xra9/8W1vP/Ftr3/xra+/8a2vf/FtLz/xLO7/8W2vf/Csrr/nIyX/52PmP8UBg3/JR4b//vJsf/8' +
      'zbj/wnpu//zLtP/8zLT/+8u0//rKtP9CKiL/WC0mQioi//fLtf/7zLX//Muz//zLtP/7zLj/u2hc/2NTTf8PBgr/FQgO/8i6' +
      'wf/HuL7/w7K5/8a2vv/Ht77/xri+/8e3vv/Gtr3/x7e+/8e3vf/Gtr3/xbS8/8W2vf/Gtr3/xbW9/8S0vP/HusD/wrK6/xAF' +
      'C/8XDhH/YE5G/75uYf/8y7T/+8uz//vLtP/8y7T/9dHA/0IqIv9ZLSZCKiL/Qioi//fUw//8zLP//c22//vIsf/6ybP/GwcQ' +
      '/xgID/+cjpb/xLa9/8a0u//Ht77/xra9/8a1vf/Ht77/x7i//8a2vf/HuL7/yLnA/8a2vv/HuMD/x7a+/8e1vf/Gtr3/xbS8' +
      '/8S1vf/Ftr7/xLW8/xcIDv8bCRH//My3//zKsv/8zbb/+smy//TTwv9CKiL/Qioi/1ouJEIqIv9CKiL/99LA//bKtf/3zrv/' +
      '7ruj/xUHDf8VBw3/w7K5/8S1vP/Gtr3/xrW8/8a2vf/Ftr3/x7e9/8O0u//JusD/yLi9/8e3vf/Ku8H/wK+2/8e4wP/Gtbz/' +
      'xrW8/8W1vP/FtLz/xrW9/8e4wP8UBwz/GgkQ//fNtv/30L7/9su2//fNuv9CKiL/Qioi/1svIkIqIv9CKiL/Qioi/0IqIv8U' +
      'Bg3/EwYM/xYHDv/Ds7z/w7O6/8W1vP/Gtbz/xbS8/8a0vf/Ftb3/vay0/xsOEv8WCA7/FAYM/xMHC//IuL7/xbS7/8W1vf/F' +
      'tLv/xbS8/8W0vP/Gtr3/yLjA/xYHDf8VBw7/FAcN/0IqIv9CKiL/Qioi/0IqIv9cNRYZCBD/xba8/8Kyuv/Ds7r/xbW8/8W0' +
      'vP/FtLz/xba9/8Ozu/8QBQr/GQgP/xsJEf8WCA7/wa+3/8S1vP/Ftbv/xbS8/8W0vP/Es7v/xbW9/8W2vv8XBw7/XTULFQcN' +
      '/76wtv+5qbD/vK2z/76wtv+9rbX/vK20/7uss//Asrb/FQcO/xMFC/9dQQoWCA7/vK20/7qrsf+7rLP/wLC2/76utf+9rbT/' +
      'wLC3/7yttP8RBQv/XjUKCwMG/5B4ef+Se3r/kXp5/5J7ev+XfHv/kXl4/5J4eP+gh4j/FQcN/15BChMHDP+XgID/jXV2/5B5' +
      'd/+Senj/kHh3/5B5ef+Rd3f/kXp7/xUGDf9fNQoJBAf//Mmx//vMtP/9zLX/+8qz//zLtf/8y7X//My2//7Tvf8UBw3/X0EK' +
      'FQYN//XPuP/9zLX//Mu0//zMtf/7y7P/+8y0//zLtf/7ybL/FQYM/2A0CxUHDv8aBRD/+8y0//vMtP/7zLP/+8y1//vLtP/6' +
      'y7X/+8u1//3WwP8UBgz/YEELEwcM//jbxf/8y7P/+sqz//zLtP/7y7P/+8uz//zMtf/8zLf/GwYP/xYHDf9hMwwSBgv/DwQK' +
      '/wYEBP/7y7X//Mu0//vLtP/8zLT/+8u1//zMtv/8y7T//9jE/0IqIv9hQQxCKiL/9M65//vLs//7zLT/+8uy//vLs//7zLT/' +
      '/My1//vLtP8KAwb/GQgR/xYID/9iMwwXCA3/GQ0O//vMtP/7y7T/+sux//vMtP/7zLT/+su1//zMtf/0x7L/45aD/0IqIv9i' +
      'QQxCKiL/356K//fGsP/6yrL//Mu0//zMtP/7yrL/+8uz//vMt//7yrL/GgsR/xYHDv9jNAtCKiL/+8mx//vLsf/7y7T/+820' +
      '//rLs//7zLX//c+5/7WQgv9CKiL/Qioi/2NBC0IqIv9CKiL/vZ6Q//rLtf/7y7P/+8u0//vMs//9zbX//My0//vLtP9CKiL/' +
      'ZDQKQioi//vLs//8zLP/+8y0//vLs//8zbX//M23//vNtf+3k4b/Qioi/2RCCkIqIv+4m4z//Mu0//zKs//8y7P//My0//vM' +
      'tP/7zLb//My1/0IqIv9lNApCKiL//My0//rKtP/7zLX/+8y0//vNtP/8zbb/+821/7eRg/9CKiL/ZUIKQioi/8Gklv/7yrL/' +
      '+8u0//zMtf/8zLT//My0//zMtf/7zLT/Qioi/2Y0CkIqIv/7yrP/+suz//vNtf/8zbb/+821//vNtf/8zLb/tpGE/0IqIv9m' +
      'QgpCKiL/wqSV//zLs//7y7T//Mu0//zMtf/7zLX/+8yz//vLtf9CKiL/ZzMLFQcN/0IqIv/7zLX//M22//vNtv/8zbX//M21' +
      '//zNtv/7y7T/uZSG/0IqIv9nQgtCKiL/xKaX//vLtP/8zLX//My0//zMtP/8zLX/+823//vNtv9CKiL/FQcN/2gzCxMGDP9C' +
      'KiL/xnhq//vJsv/8zbb/+821//vNtv/7zLb/+c+4/4dlWP9CKiL/aEILQioi/29PQP/8073/+8qz//vLs//7zbX//M22//vL' +
      'tf/Cb2D/Qioi/xIGDP9pMwoAAAD//ti+//7axf/7zLf/+8u1//vMs//7zLX/+823/4drYv8WBw3/aUMKFwcO/4BlXv/7zLX/' +
      '+8u0//zLs//8zbb//M64///bx//+1bv/AAAA/2oyCwAAAP/6zrn/+8my//zMtP/8y7X/+8u1//zMt//7zLb/+8u1//nKtv8a' +
      'CxH/akMLFAsO//vSuP/8y7T/+8uz//zLtP/7y7X//cy1//zLtP/8y7P/9c69/wAAAP9rMgv30b3//M22//zLtf/8zLT/+su0' +
      '//zMtf/7zLX/+8y1//zMtv/8y7X/HAwS/2tDCx0LEv/8yrL//Mu0//zLs//7y7T/+8u0//zMtf/7zLX//cu1//zMtf/1z73/' +
      'bDIL/Mu0//zMtv/8y7X/+8y1//vMtP/8zbX//M20//vMtv/7zLX/+865/x8MFf9sQwshDBT/+822//vLtP/7y7P/+8q0//zM' +
      'tP/7zLX/+8u0//zLtf/8zLX/+8mx/20yC/zOt//7zLb//M23//vMtv/7zLX/+8y1//vNuP/8zrj//M23//vIsP8YChD/bUML' +
      'Gw0S//vMtv/8zbf/+821//vLtP/7zLT/+8y1//zMtv/8zLX//My2//vLtP9uMgsVCA7/FQcO/xUGDv8UBw3/FQYO/xQGDf8V' +
      'Bg3/FAYM/xgID/8RBQr/GAcP/25DCxgID/8SBQv/FQcO/xQGDf8UBg3/FQYO/xUGDP8UBg3/FAYN/xUGDv8VBw3/bzILGgwP' +
      '/xkKD/8ZCw7/GQsN/xkKDv8bCQ//GQoO/xkKD/8WCQ7/HAoQ/xkKDv9vQwsXCA//GgsO/xkIDv8ZCw//GQwQ/xkMDv8ZChD/' +
      'FwsP/xgLEf8YCg7/GAsN/w==' },
    "RI-hair": { label: "羊毛捲", slot: "hair", pixels:
      'DDoGQioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/DTcLQioi/0IqIv9CKiL///DD///54P//+eD///DD///ww///8MP/Qioi/0Iq' +
      'Iv8ONg5CKiL/Qioi///54P//+eD/7Ltp/+y7af/su2n///DD///ww///8MP///DD/0IqIv9CKiL/Qioi/w82D0IqIv/su2n/' +
      '7Ltp/+y7af/su2n/7Ltp/+y7af/su2n///DD///ww///8MP///DD///ww/9CKiL/Qioi/xA1EEIqIv//8MP///DD/+y7af/s' +
      'u2n/7Ltp/+y7af/su2n/7Ltp/+y7af/su2n///DD///ww///8MP///DD/0IqIv8RMwFCKiL/ETYQQioi///ww/9CKiL/Qioi' +
      '/0IqIv/su2n/7Ltp/+y7af/su2n/7Ltp///ww///8MP///DD///ww///8MP/Qioi/xFKAUIqIv8SLwlCKiL/Qioi/0IqIv9C' +
      'KiL///DD/0IqIv9CKiL/Qioi/0IqIv8SOxRCKiL///DD///ww//su2n/7Ltp/+y7af//8MP///DD///ww///8MP/Qioi/0Iq' +
      'Iv9CKiL/Qioi/0IqIv//8MP/Qioi/0IqIv9CKiL/Qioi/xMuI0IqIv9CKiL///DD///ww///8MP///DD///ww///8MP///DD' +
      '/0IqIv9CKiL/Qioi/0IqIv//8MP///DD///ww//su2n/7Ltp/+y7af//8MP///DD///ww//su2n/7Ltp/+y7af//8MP///DD' +
      '///ww///8MP///DD///ww///8MP///DD/0IqIv9CKiL/FC0mQioi/0IqIv//8MP///DD///ww//cp1b/3KdW/9ynVv/cp1b/' +
      '//DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/7Ltp/+y7af//8MP///DD/+y7af/su2n/7Ltp/+y7af//8MP/' +
      '//DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/Qioi/0IqIv8VLChCKiL///DD///ww///+eD///DD/9ynVv//' +
      '8MP///DD///ww///8MP/3KdW/9ynVv//8MP///DD///ww///8MP///DD///ww///8MP/7Ltp/+y7af/su2n/7Ltp/+y7af/s' +
      'u2n/5LVl/+S1Zf/ktWX/5LVl///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww/9CKiL/FiwoQioi///w' +
      'w///8MP///DD/9ynVv//8MP///DD/9ynVv//8MP///DD/9ynVv//8MP///DD///ww///8MP///DD///ww///8MP///DD///w' +
      'w//su2n/7Ltp/+y7af/ktWX/5LVl/+y7af/su2n///DD///ww//ktWX/5LVl/+S1Zf//8MP///DD///ww///8MP///DD///w' +
      'w///8MP/Qioi/xcpAUIqIv8XLClCKiL///DD///ww///8MP///DD///ww///8MP/3KdW///ww///8MP/3KdW///ww///8MP/' +
      '//DD///ww///8MP///DD///ww///8MP///DD/+y7af/su2n/7Ltp/+y7af/su2n/7Ltp///ww///9tP///bT///20///9tP/' +
      '//bT/+S1Zf/ktWX///DD///ww///8MP///DD///ww///8MP/Qioi/xgmL0IqIv9CKiL/Qioi///ww/9CKiL/Qioi/0IqIv//' +
      '8MP///DD///ww///8MP///DD///ww///8MP/3KdW/9ynVv//8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///' +
      '8MP///DD/+y7af/su2n/7Ltp/+y7af//8MP///DD///ww///8MP///DD///ww///8MP///bT///20//ktWX/5LVl///ww///' +
      '8MP///DD///ww/9CKiL/GSYvQioi///ww///+eD///DD///ww///8MP/Qioi///ww///8MP///DD///ww///8MP///DD///w' +
      'w///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/5LVk/+S1ZP/ktWT/5LVk///ww///8MP///DD///w' +
      'w///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww//ktWX///DD///ww///8MP///DD/0IqIv8aJTFCKiL/Qioi' +
      '///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww//grFz/4Kxc///ww///8MP///DD' +
      '///ww///8MP///DD/+S1ZP//+df///nX///51///+df///DD/+S1ZP/ktWT/5LVk///ww///8MP///DD///ww///8MP///DD' +
      '///ww///8MP///DD///ww///8MP/5LVl///ww///8MP///DD///ww/9CKiL/GyUxQioi///ww///8MP///DD///ww///8MP/' +
      '//DD///ww///8MP///DD///ww///8MP///DD/+CsXP/grFz///DD///ww///8MP///DD///ww///8MP///DD///51///+df/' +
      '//DD///ww///8MP///DD///51///+df///DD///ww//ktWT///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/' +
      '//DD/+S1Zf//8MP///DD///ww///8MP/Qioi/xtaAUIqIv8cJTdCKiL///DD/+CsXP//8MP///DD///ww///8MP///DD///w' +
      'w///8MP///DD/+CsXP/grFz///DD///ww///8MP///DD///ww///8MP///DD///ww///+df///DD///ww///8MP///DD///w' +
      'w///8MP///DD///ww///8MP///DD///ww//ktWT///DD///ww///8MP///DD///ww///8MP///DD///ww//ktWX///DD///w' +
      'w///8MP///DD///ww///8MP///DD/0IqIv9CKiL/Qioi///ww/9CKiL/HSY3Qioi///ww//grFz///DD///ww///8MP///DD' +
      '///ww//grFz/4Kxc/+GuWv/hrlr/4a5a/+GuWv/hrlr/4a5a///ww///8MP///DD/+S1ZP//8MP///DD///ww///8MP///DD' +
      '///ww///8MP///DD///ww///8MP///DD///ww///8MP/5LVk///ww///8MP///DD///ww///8MP///DD///ww//ktWX///DD' +
      '///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww/9CKiL/Qioi/x4mN0IqIv//8MP///DD/+CsXP/grFz/' +
      '4Kxc/+CsXP/grFz/4a5a/+GuWv//8MP///DD///ww///8MP///DD///ww//hrlr/4a5a/+S1ZP//8MP///DD///ww///8MP/' +
      '//DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/+S1ZP//8MP///DD///ww///8MP///DD/+S1Zf/ktWX/' +
      '//DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/0IqIv8fJjdCKiL///DD///ww///' +
      '8MP///DD///ww///8MP/4a5a///ww///8MP///DD///ww///8MP///DD///42v//+Nr///DD///ww//ktWT///DD///ww///' +
      '8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww//ktWT///DD///ww///8MP///DD///ww///' +
      '8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///ng///ww/9CKiL/ICU4Qioi///w' +
      'w///8MP///DD///ww//irmL///DD///ww//hrlr///DD///ww///8MP///DD///42v//+Nr///DD///ww///+Nr/5LVk///w' +
      'w///8MP///DD///ww//ks2P/5LNj/+SzY//ks2P///DD///ww///8MP///DD///ww///8MP///DD/+S1ZP//8MP///DD///w' +
      'w///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/0Iq' +
      'Iv8hJThCKiL///DD///ww//irmL/4q5i/+KuYv/irmL/4a5a///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD' +
      '/+S1ZP//8MP///DD///ww///8MP/5LNj/+SzY//ks2P/5LNj/+SzY//ks2P///DD///ww///8MP///DD///ww///8MP///DD' +
      '///ww///8MP///DD///ww///8MP///DD/9+uYf/frmH/365h///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD' +
      '///ww///8MP/Qioi/yIkOEIqIv//8MP///DD/+KuYv/irmL/4q5i/+KuYv//8MP/4a5a///ww///8MP///DD///ww///8MP/' +
      '//DD///ww///8MP///DD/+S1ZP//8MP///DD/+SzY//ks2P/5LNj/+SzY//ks2P/5LNj/+SzY//ks2P/5LNj///ww///8MP/' +
      '//DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/9+uYf//8MP///DD///ww///8MP/' +
      '//DD///ww///8MP///DD///ww/9CKiL/IyQ3Qioi///ww//irmL/4q5i/+KuYv/irmL/4q5i///ww//hrlr///DD///ww///' +
      '8MP///DD///ww///8MP///DD///ww//ktWT///DD///ww//ks2P/5LNj/+SzY//ks2P/5LNj/+SzY//ks2P/5LNj/+SzY//k' +
      's2P///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///31///8MP///DD/9+uYf//' +
      '8MP///DD///ww///8MP///DD///ww///8MP/Qioi/yQjOUIqIv//8MP/4q5i/+KuYv/irmL/4q5i/+KuYv//8MP///DD/+Gu' +
      'Wv//8MP///DD///ww///8MP///DD///ww///8MP///DD/+S1ZP/ks2P/5LNj/+SzY//ks2P/5LNj/+SzY///8MP///DD///w' +
      'w//ks2P/5LNj/+SzY//ks2P///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///3' +
      '1///8MP///DD/9+uYf//8MP///DD///ww//ltmf///DD///ww///8MP/Qioi/yUjH0IqIv//8MP/4q5i/+KuYv/irmL/4q5i' +
      '///ww///8MP///DD///ww//ktWT///DD///ww///8MP///DD///ww///8MP/5LVk///ww///8MP/5LNj/+SzY//ks2P/5LNj' +
      '///ww///8MP///DD///ww///8MP/5LNj/0IqIv8lQxpCKiL/Qioi/0IqIv9CKiL///DD///ww///8MP///DD///ww///8MP/' +
      '//DD///ww///8MP///DD///31///8MP/365h///ww///8MP///DD///ww//ltmf/5bZn/+W2Z//ltmf/Qioi/yYiH0IqIv//' +
      '8MP///DD/+KuYv/irmL/4q5i///ww///8MP///DD///ww///8MP///DD/+S1ZP//8MP///DD///ww///8MP///DD/+S1ZP9C' +
      'KiL/Qioi/+SzY//ks2P/5LNj/+SzY///8MP///DD///ww///8MP///DD/0IqIv8mRhdCKiL/Qioi///ww///8MP///DD///w' +
      'w///8MP///DD///ww///8MP///DD///31///8MP/5bVh/9+uYf//8MP///DD///ww///8MP///DD///ww///8MP/Qioi/yci' +
      'H0IqIv//8MP/4q5i/+KuYv/irmL///DD///ww///8MP///DD///ww///8MP///DD/+S1ZP//8MP///DD///ww//ktWT/5LVk' +
      '///ww/9CKiL/Qioi/+SzY//ks2P/5LNj///ww///8MP///DD///ww///8MP///DD/0IqIv8nRxdCKiL///DD///ww///8MP/' +
      '//DD///ww///8MP///DD///ww///8MP///fX///ww///8MP/365h/+W1Yf/ltWH///DD///ww///8MP///DD///ww///8MP/' +
      'Qioi/ygiH0IqIv//8MP/4q5i/+KuYv/irmL///DD///ww///8MP///DD///ww///8MP///DD///ww//ktWT/5LVk/+S1ZP//' +
      '8MP///DD/0IqIv9CKiL/Qioi/+SzY//ks2P/5LNj///ww///8MP///DD///ww///8MP///DD/0IqIv8oSBZCKiL///DD///w' +
      'w///8MP///DD/9+uYf//8MP///DD///ww///8MP///DD///ww//frmH/5bVh/+W1Yf/ltWH/5bVh///ww///8MP///DD///w' +
      'w/9CKiL/KSMSQioi/+KuYv/irmL/4q5i///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD' +
      '///ww/9CKiL/KTgJ5LNj/+SzY//ks2P///DD///ww///8MP/5LNn///ww/9CKiL/KUgXQioi///ww///8MP///DD///ww//f' +
      'rmH///DD///ww///8MP///DD///ww//frmH///DD/+W1Yf/ltWH/5bVh/+W1Yf/ltWH/5bVh///ww///8MP///DD/0IqIv8q' +
      'IBRCKiL/Qioi/0IqIv9CKiL/4q5i/+KuYv/irmL///DD///ww///8MP///DD/9+wY//fsGP///DD///ww///8MP///ng///w' +
      'w///8MP/Qioi/yo4CeSzY//ks2P/5LNj///ww//ks2f///DD/+SzZ//ks2f/5LNn/ypJFkIqIv//8MP///DD///ww///8MP/' +
      '365h/9+uYf//8MP///DD///ww//frmH///DD///ww///8MP/5bVh/+W1Yf/ltWH/5bVh///ww///8MP///DD/0IqIv8rIBNC' +
      'KiL///DD/0IqIv9CKiL/4q5i/+KuYv/irmL///DD///ww///8MP/37Bj///ww///8MP/37Bj/9+wY///8MP///DD///ww/9C' +
      'KiL/KzkJQioi/+SzZ//ks2f/5LNn///ww///8MP/5LNn/+SzZ/9CKiL/K0kWQioi///ww///8MP///DD///ww///8MP///DD' +
      '/9+uYf/frmH/365h///ww///8MP///DD///ww///8MP/5bVh/+W1Yf/ltWH/5bVh///ww///8MP/Qioi/ywgEkIqIv/irmL/' +
      '4q5i/+KuYv/irmL/4q5i///ww///8MP///DD///ww///8MP///DD///ww///8MP/37Bj///ww///8MP/Qioi/yw4CkIqIv/k' +
      's2f/5LNn/+SzZ//ks2f///DD///ww//ks2f/5LNn/0IqIv8sShVCKiL/Qioi///ww///8MP///DD///ww///8MP///DD///w' +
      'w///8MP///DD///ww///8MP///DD///ww//ltWH/5bVh/+W1Yf//8MP///DD/0IqIv8tHxNCKiL///DD///ww///8MP///DD' +
      '/+KuYv//8MP///DD///ww///8MP///DD///ww//fsGP///DD///ww//fsGP///DD///ww/9CKiL/LTgJQioi/+SzZ//ks2f/' +
      '5LNn///ww///8MP/5LNn/+SzZ/9CKiL/LUsTQioi/0IqIv//8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///' +
      '8MP///DD///ww//ltWH/5bVh/+W1Yf//8MP/Qioi/y1fAUIqIv8uHxJCKiL///DD///ww///8MP///DD///ww///8MP///DD' +
      '///ww///8MP///DD///ww///8MP/37Bj/9+wY//irmL///DD/0IqIv8uNwpCKiL/5LNn/+SzZ//ks2f/5LNn/+SzZ//ks2f/' +
      '5LNn/+SzZ/9CKiL/LkwUQioi///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/+W1Yf/l' +
      'tWH///DD/0IqIv9CKiL/Qioi/0IqIv8vIBFCKiL///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/+Ku' +
      'Yv/irmL/4q5i/+KuYv//8MP/Qioi/y85B0IqIv/ks2f/5LNn/+SzZ//ks2f/Qioi/0IqIv8vTBVCKiL/Qioi///ww///8MP/' +
      '//DD///ww///8MP/4Kti///ww///8MP///DD///ww///8MP/5bVh/+W1Yf//8MP/Qioi/0IqIv/ltWH/5bVh/0IqIv8wIRBC' +
      'KiL///DD///ww///8MP///DD///ww///8MP///DD///ww//irmL/4q5i/+KuYv/irmL/4q5i/+KuYv9CKiL/MDoEQioi/0Iq' +
      'Iv9CKiL/Qioi/zBNFEIqIv//8MP/4Kti/+CrYv/gq2L/4Kti/+CrYv/gq2L/4Kti///ww///8MP/5bVh/+W1Yf/ltWH/5bVh' +
      '/+W1Yf/ltWH/5bVh/+W1Yf9CKiL/MSEQQioi/0IqIv//8MP///DD///ww///8MP///DD///ww///8MP/4q5i/+KuYv/irmL/' +
      '4q5i/+KuYv/irmL/Qioi/zFNFEIqIv//8MP/4Kti/+CrYv/gq2L/4Kti/+CrYv/gq2L/4Kti///ww///8MP/5bVh/+W1Yf/l' +
      'tWH/5bVh/+W1Yf/ltWH/5bVh/+W1Yf9CKiL/MiERQioi/0IqIv//8MP///DD///ww///8MP///DD///ww//irmL/4q5i/+Ku' +
      'Yv/irmL/4q5i/+KuYv/irmL/Qioi/0IqIv8yTRNCKiL///DD/+CrYv/gq2L/4Kti/+CrYv/gq2L/4Kti/+CrYv//8MP///DD' +
      '/+W1Yf/ltWH/5bVh/+W1Yf/ltWH/5bVh/+W1Yf9CKiL/MyMPQioi/0IqIv9CKiL/Qioi///ww//irmL/4q5i/+KuYv/irmL/' +
      '4q5i/+KuYv/irmL/4q5i/+KuYv9CKiL/M00TQioi/+CrYv/gq2L/4Kti/+CrYv/gq2L/4Kti/+CrYv//8MP///DD///ww//l' +
      'tWH/5bVh/+W1Yf/ltWH/5bVh/+W1Yf/ltWH/Qioi/zQlDUIqIv//8MP///DD/0IqIv9CKiL/Qioi/+KuYv/irmL/4q5i/+Ku' +
      'Yv/irmL/4q5i/0IqIv80TRJCKiL/4Kti/+CrYv/gq2L/4Kti/+CrYv/gq2L/4Kti///ww///8MP///DD/+W1Yf/ltWH/5bVh' +
      '/+W1Yf/ltWH/5bVh/0IqIv81JA1CKiL///DD///ww///8MP/Qioi/0IqIv9CKiL/4q5i/+KuYv/irmL/4q5i/+KuYv9CKiL/' +
      'NU0RQioi///ww//gq2L/4Kti/+CrYv/gq2L/4Kti///ww///8MP///DD///ww///8MP///DD///ww//ltWH/Qioi/0IqIv82' +
      'JAVCKiL///DD///ww///8MP/Qioi/zYrBuKuYv/irmL/4q5i/+KuYv/irmL/Qioi/zZPDkIqIv//8MP/4Kti/0IqIv9CKiL/' +
      '//DD///ww///8MP///DD///ww/9CKiL/Qioi/0IqIv9CKiL/NyMGQioi///ww///8MP///DD///ww/9CKiL/NysEQioi/0Iq' +
      'Iv/irmL/Qioi/zdQAUIqIv83UwdCKiL///DD///ww///8MP///DD///ww/9CKiL/OCMGQioi///ww///8MP///DD///ww/9C' +
      'KiL/OC0BQioi/zhUB0IqIv//8MP///DD///ww///8MP///DD/0IqIv85JAX/8MP///DD///ww/9CKiL/Qioi/zlUB0IqIv//' +
      '8MP///DD///ww///8MP///DD/0IqIv86JARCKiL/Qioi///ww/9CKiL/OlQGQioi///ww///8MP///DD///ww/9CKiL/OycB' +
      'Qioi/ztTB0IqIv//8MP///DD///ww///8MP///DD/0IqIv88UwZCKiL///DD///ww///8MP///DD/0IqIv89VQNCKiL///DD' +
      '/0IqIv8+VgFCKiL/',
      back:
      'HzIXQioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9C' +
      'KiL/Qioi/0IqIv9CKiL/Qioi/0IqIv8gLx5CKiL/Qioi/0IqIv++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/0IqIv9CKiL/Qioi/0Iq' +
      'Iv8hLSNCKiL/Qioi/0IqIv++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/0IqIv9CKiL/Qioi' +
      '/yIqKkIqIv9CKiL/Qioi/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/Qioi/0IqIv9CKiL/Qioi/yMpLEIqIv9CKiL/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP9CKiL/JCgvQioi/0Iq' +
      'Iv++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/Qioi/0IqIv8lKDBCKiL/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/0IqIv8mJzNCKiL/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'Qioi/0IqIv8nJjVCKiL/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/Qioi/yglNkIqIv++ilD/vopQ/76KUP++ilD/vopQ/76KUP/qx4H/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/+G2df++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/Qioi/yklN0IqIv++ilD/vopQ/76KUP++ilD/6seB/+rHgf/qx4H/6seB/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/+G2df/htnX/4bZ1/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/0IqIv8qJDhCKiL/vopQ/76KUP++ilD/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/6seB/+rHgf++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/4bZ1/+G2df/htnX/' +
      '4bZ1/+G2df++ilD/vopQ/76KUP++ilD/Qioi/ysjOkIqIv++ilD/vopQ/76KUP/qx4H/6seB///rrf//663//+ut///rrf/q' +
      'x4H/6seB/+rHgf++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/4bZ1/+G2df/htnX/4bZ1/+G2df/htnX/vopQ/76KUP++ilD/vopQ/0IqIv8sIzpCKiL/vopQ/76KUP++ilD//+ut///r' +
      'rf/qx4H/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/+G2df/htnX/4bZ1/+G2df/htnX/4bZ1/+G2df/htnX/vopQ/76KUP9CKiL/LSI8Qioi' +
      '/76KUP++ilD/vopQ///rrf/qx4H/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/6seB/+rHgf++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP/htnX/4bZ1/+G2df/htnX/4bZ1/+G2df/htnX/4bZ1' +
      '/+G2df/htnX/vopQ/76KUP9CKiL/LiI8Qioi/76KUP++ilD/vopQ///rrf/qx4H/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/' +
      '6seB/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP/htnX/' +
      '4bZ1/+G2df/htnX/4bZ1/+G2df/htnX/4bZ1/+G2df/htnX/vopQ/76KUP9CKiL/LyI8Qioi/76KUP++ilD/6seB///rrf/q' +
      'x4H/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/6seB/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP/htnX/4bZ1/+G2df/htnX/4bZ1/+G2df/htnX/4bZ1/+G2df/htnX/vopQ/76KUP9C' +
      'KiL/MCI8Qioi/76KUP++ilD//+ut/+rHgf/qx4H/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/6seB/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP/htnX/4bZ1/+G2df/htnX/4bZ1/+G2' +
      'df/htnX/+N+g/+G2df/htnX/4bZ1/76KUP9CKiL/MSI8Qioi/76KUP++ilD//+ut/+rHgf/qx4H/6seB/+rHgf/qx4H/6seB' +
      '/+rHgf/qx4H/6seB/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP/htnX/4bZ1/+G2df/htnX/4bZ1/+G2df/htnX/+N+g/+G2df/htnX/4bZ1/76KUP9CKiL/MiI7Qioi/76KUP/qx4H/' +
      '6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/6seB/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP/htnX/4bZ1/+G2df/htnX/4bZ1/+G2df/htnX/+N+g/+G2df/htnX/' +
      'vopQ/0IqIv8zIzlCKiL/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/6seB/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/+G2df/htnX/4bZ1/+G2df/h' +
      'tnX/4bZ1//jfoP/htnX/vopQ/0IqIv80JDhCKiL/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/4bZ1/+G2' +
      'df/htnX/4bZ1/+G2df/436D/4bZ1/+G2df++ilD/Qioi/zUkN0IqIv++ilD/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/6seB' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/4bZ1/+G2df/htnX/+N+g/+G2df/htnX/vopQ/0IqIv82JTZCKiL/vopQ/+rHgf/qx4H/6seB/+rHgf/qx4H/' +
      '6seB/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/4bZ1/+G2df/htnX/+N+g/+G2df/htnX/vopQ/0IqIv83JTdCKiL/vopQ/+rHgf/qx4H/6seB/+rHgf/q' +
      'x4H/6seB/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/4bZ1/+G2df/htnX/4bZ1//jfoP/htnX/4bZ1/76KUP9CKiL/OCU3Qioi/76KUP/qx4H/6seB/+rH' +
      'gf/qx4H/6seB/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP/htnX/4bZ1/+G2df/436D/4bZ1/+G2df++ilD/Qioi/zkkOUIqIv++ilD/6seB' +
      '/+rHgf/qx4H/6seB/+rHgf/qx4H/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/+G2df/htnX/4bZ1//jfoP/htnX/4bZ1/+G2df++ilD/Qioi' +
      '/zokOUIqIv++ilD/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/+G2df/htnX/4bZ1//jfoP/htnX/' +
      '4bZ1/+G2df++ilD/Qioi/zslN0IqIv++ilD/6seB/+rHgf/qx4H/6seB/+rHgf++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP/htnX/4bZ1/+G2df/4' +
      '36D/4bZ1/+G2df/htnX/vopQ/0IqIv88JTdCKiL/vopQ/+rHgf/qx4H/6seB/+rHgf/qx4H/6seB/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/4bZ1/+G2' +
      'df/htnX/+N+g/+G2df/htnX/4bZ1/76KUP9CKiL/PSY1Qioi/76KUP++ilD/vopQ/+rHgf/qx4H/6seB/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP/htnX/4bZ1' +
      '/+G2df/htnX/4bZ1/76KUP++ilD/vopQ/0IqIv8+JjNCKiL/Qioi/0IqIv9CKiL/Qioi/+rHgf/qx4H/6seB/76KUP++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/+G2df/htnX/' +
      '4bZ1/+G2df9CKiL/Qioi/0IqIv8/Ki1CKiL/6seB/+rHgf/qx4H/6seB/+rHgf/qx4H/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++' +
      'ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP/htnX/4bZ1/+G2df/htnX/Qioi/0IqIv9AKytCKiL/6seB/+rH' +
      'gf/qx4H/6seB/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76K' +
      'UP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/+G2' +
      'df/htnX/4bZ1/+G2df9CKiL/QSsrQioi/76KUP++ilD/vopQ/+rHgf++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ' +
      '/76KUP++ilD/vopQ/76KUP++ilD/vopQ/+G2df/htnX/4bZ1/+G2df9CKiL/Qioi/0IsKUIqIv9CKiL/Qioi/0IqIv9CKiL/' +
      'Qioi/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/' +
      'vopQ/76KUP++ilD/vopQ/76KUP++ilD/vopQ/76KUP++ilD/Qioi/0IqIv9CKiL/vopQ/0IqIv9CKiL/Qioi/0IqIv9CKiL/' +
      'QzIaQioi/0IqIv++ilD/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9C' +
      'KiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/vopQ/0IqIv9DTwFCKiL/RDQBQioi/0RKAUIqIv8=' },
    "RI-face": { label: "調查者五官", slot: "face", pixels:
      'LTMIn2cf/59nH/+fZx//n2cf/59nH/+fZx//n2cf/59nH/8tRAifZx//n2cf/59nH/+fZx//n2cf/59nH/+fZx//n2cf/y40' +
      'BtGMMP/RjDD/0Yww/9GMMP/RjDD/0Yww/y5FBtGMMP/RjDD/0Yww/9GMMP/RjDD/0Yww/zA0BUcrJf9HKyX/Rysl/0crJf9H' +
      'KyX/MEYFRysl/0crJf9HKyX/Rysl/0crJf8xMglHKyX/Rysl/0crJf9HKyX/pWsj/0crJf9HKyX/Rysl/0crJf8xRAlHKyX/' +
      'Rysl/0crJf9HKyX/pWsj/0crJf9HKyX/Rysl/0crJf8yMAtHKyX/Rysl/0crJf9HKyX/Rysl/6VrI////fr///36/6VrI/+l' +
      'ayP/Rysl/zJEC0crJf+layP/pWsj///9+v///fr/pWsj/0crJf9HKyX/Rysl/0crJf9HKyX/MzELRysl/0crJf9HKyX/pWsj' +
      '/6VrI////fr///36/6VrI/+layP/Rysl/0crJf8zQwtHKyX/Rysl/6VrI/+layP///36///9+v+layP/pWsj/0crJf9HKyX/' +
      'Rysl/zQxC0crJf//9u3/Rysl/6VrI/+layP/pWsj/+inKP+layP/pWsj/6VrI/9HKyX/NEMLRysl/6VrI/+layP/pWsj/+in' +
      'KP+layP/pWsj/6VrI/9HKyX///bt/0crJf81MQv/9u3///bt/0crJf+layP/pWsj/+inKP/opyj/6Kco/+inKP+layP/Rysl' +
      '/zVDC0crJf+layP/6Kco/+inKP/opyj/6Kco/6VrI/+layP/Rysl///27f//9u3/NjIK//bt/0crJf+layP/6Kco/+inKP/o' +
      'pyj/6Kco/+inKP+layP/Rysl/zZDCkcrJf+layP/6Kco/+inKP/opyj/6Kco/+inKP+layP/Rysl///27f83Mgr/9u3/Rysl' +
      '/6VrI//opyj/6Kco/+inKP//5Wz/6Kco/+inKP9HKyX/N0MKRysl/+inKP/opyj//+Vs/+inKP/opyj/6Kco/6VrI/9HKyX/' +
      '//bt/zgyCf/27f9HKyX/pWsj/+inKP//5Wz//+Vs///lbP//5Wz/Rysl/zhECUcrJf//5Wz//+Vs///lbP//5Wz/6Kco/6Vr' +
      'I/9HKyX///bt/zkzCP/27f+layP/6Kco///zpv//5Wz///Om/+inKP9HKyX/OUQIRysl/+inKP//86b//+Vs///zpv/opyj/' +
      'pWsj///27f86NAb/9u3/Rysl/+inKP9HKyX/Rysl///27f86RQb/9u3/Rysl/0crJf/opyj/Rysl///27f88NQP/qbr//6m6' +
      '//+puv88RwP/qbr//6m6//+puv89NQP/qbr//6m6//+puv89RwP/qbr//6m6//+puv8+PQGtYkr/PkEBrWJK/z8+A61iSv+t' +
      'Ykr/rWJK/w==' },
    "RI-top": { label: "小吊帶", slot: "top", pixels:
      'RTgEQioi/0IqIv9CKiL/Qioi/0VDBEIqIv9CKiL/Qioi/0IqIv9GNwVCKiL///fv///37///9+//Qioi/0ZDBUIqIv//9+//' +
      '//fv///37/9CKiL/RzYGQioi///37///9+//59vb///37/9CKiL/R0MGQioi///37/+3npb///fv///37/9CKiL/SDUIQioi' +
      '///37///9+////fv///37/+3npb///fv/0IqIv9IQghCKiL///fv///37/+3npb///fv///37///9+//Qioi/0k1FUIqIv//' +
      '9+////fv///37///9+//t56W///37/9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL///fv/7eelv//9+////fv///37///' +
      '9+//Qioi/0o0FEIqIv9CKiL///fv///37///9+////fv///37/+3npb/t56W///37///9+////fv///37///9+//t56W/7ee' +
      'lv//9+////fv///37///9+//SkkBQioi/0s0F0IqIv//9+////fv///37///9+////fv///37///9+////fv/7eelv+3npb/' +
      't56W/7eelv+3npb///fv///37///9+////fv/+fb2//n29v/59vb///37/9CKiL/TDQXQioi///37///9+//5dfU///37///' +
      '9+////fv///37///9+////fv///37///9+////fv///37///9+////fv///37///9+//59vb/+fb2//n29v/59vb/0IqIv9N' +
      'NBdCKiL/5dfU/+XX1P/l19T///fv///37///9+////fv///37///9+////fv///37///9+////fv///37///9+////fv///3' +
      '7//n29v/59vb/+fb2//n29v/Qioi/041FkIqIv/l19T/5dfU///37///9+////fv///37///9+////fv///37///9+////fv' +
      '///37///9+////fv///37///9+//59vb/+fb2//n29v/59vb/0IqIv9PNRVCKiL/5dfU/+XX1P//9+////fv///37///9+//' +
      '//fv///37///9+////fv///37///9+////fv///37///9+//59vb/+fb2//n29v/59vb/0IqIv9QNRVCKiL/5dfU/+XX1P//' +
      '9+////fv///37///9+////fv///37///9+////fv///37///9+////fv///37///9+//59vb/+fb2//n29v/59vb/0IqIv9R' +
      'NRVCKiL/5dfU/+XX1P//9+////fv///37///9+////fv///37///9+////fv///37///9+////fv///37///9+//59vb/+fb' +
      '2//n29v/59vb/0IqIv9SNRVCKiL/5dfU/+XX1P//9+////fv///37///9+////fv///37///9+////fv///37///9+////fv' +
      '///37///9+//59vb/+fb2//n29v/59vb/0IqIv9TNRVCKiL/5dfU/+XX1P/l19T///fv///37///9+////fv///37///9+//' +
      '//fv///37//hysz/4crM///37///9+//59vb/+fb2//n29v/59vb/0IqIv9UNRVCKiL/5dfU/+XX1P/l19T/4crM/+HKzP/h' +
      'ysz/4crM/+HKzP/hysz/4crM/+HKzP//9+////fv///37///9+////fv/+fb2//n29v/59vb/0IqIv9VNRVCKiL/5dfU/+HK' +
      'zP/hysz///fv///37///9+////fv///37///9+////fv///37///9+////fv///99////ff///33/+fb2//n29v/59vb/0Iq' +
      'Iv9WNRVCKiL/5dfU/+XX1P//9+////fv///37////ff///33///99////ff///33///99////ff///33///37///9+////fv' +
      '/+fb2//n29v/59vb/0IqIv9XNRVCKiL/5dfU/+XX1P//9+////33///99///9+////fv///37///9+////fv///37///9+//' +
      '//fv///37///9+////fv/+fb2//n29v/59vb/0IqIv9YNhNCKiL/5dfU///37///9+////fv///37///9+////fv///37///' +
      '9+////fv///37///9+////fv///37//n29v/59vb/+fb2/9CKiL/WTYTQioi///37///9+////fv///37///9+////fv///3' +
      '7///9+////fv///37///9+////fv///37///9+//59vb/+fb2//n29v/Qioi/1o1E0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi' +
      '/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv8=' },
    "RI-bottom": { label: "短褲", slot: "bottom", pixels:
      'VzUWQioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/4FTHf+BUx3/Qioi/0IqIv9CKiL/Qioi/0IqIv9C' +
      'KiL/Qioi/0IqIv9CKiL/Qioi/1g0GEIqIv/IjCb/yIwm/8iMJv/IjCb/yIwm/8iMJv/IjCb/yIwm/8iMJv+BUx3/+MVT//jF' +
      'U/+BUx3/yIwm/8iMJv/IjCb/yIwm/8iMJv/IjCb/yIwm/8iMJv/IjCb/Qioi/1kzGUIqIv9CKiL/mmIe/5piHv+aYh7/mmIe' +
      '/5piHv+aYh7/mmIe/5piHv+aYh7/gVMd//jFU/+BUx3/gVMd/5piHv+aYh7/mmIe/5piHv+aYh7/mmIe/5piHv+aYh7/mmIe' +
      '/0IqIv9aMxpCKiL/yIwm/+asN//mrDf/5qw3/5FhIP/mrDf/5qw3/+asN//mrDf/yIwm/8iMJv+BUx3/gVMd/8iMJv/doS3/' +
      '3aEt/92hLf/doS3/3aEt/92hLf+RYSD/3aEt/92hLf/IjCb/Qioi/1szGkIqIv/IjCb/5qw3/+asN/+RYSD/5qw3/+asN//m' +
      'rDf/5qw3/+asN//mrDf/yIwm/8iMJv+VYx7/yIwm/92hLf/doS3/3aEt/92hLf/doS3/3aEt/92hLf+RYSD/3aEt/8iMJv9C' +
      'KiL/XDIbQioi/8iMJv/mrDf/5qw3/+asN/+RYSD/5qw3/+asN//mrDf/5qw3/+asN//mrDf/yIwm/8iMJv+VYx7/yIwm/92h' +
      'Lf/doS3/3aEt/92hLf/doS3/3aEt/92hLf+RYSD/3aEt/92hLf9CKiL/XTIcQioi/8iMJv/mrDf/kWEg/5FhIP/mrDf/5qw3' +
      '/+asN//mrDf/5qw3/+asN//mrDf/5qw3/8iMJv+VYx7/yIwm/92hLf/doS3/3aEt/92hLf/doS3/3aEt/92hLf/doS3/kWEg' +
      '/5FhIP/IjCb/Qioi/14yHEIqIv/IjCb/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN/+VYx7/' +
      'yIwm/8iMJv/doS3/3aEt/92hLf/doS3/3aEt/92hLf/doS3/3aEt/92hLf/doS3/yIwm/0IqIv9fMhxCKiL/5qw3/+asN//m' +
      'rDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN//IjCb/Qioi/8iMJv/IjCb/3aEt/92hLf/doS3/3aEt/92hLf/d' +
      'oS3/3aEt/92hLf/doS3/3aEt/92hLf9CKiL/YDEeQioi/8iMJv/mrDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+as' +
      'N//mrDf/5qw3/8iMJv9CKiL/Qioi/8iMJv/IjCb/3aEt/92hLf/doS3/3aEt/92hLf/doS3/3aEt/92hLf/doS3/3aEt/8iM' +
      'Jv9CKiL/YTEOQioi/8iMJv/zvEn/87xJ//O8Sf/zvEn/87xJ//O8Sf/zvEn/87xJ//O8Sf/zvEn/5qw3/0IqIv9hQQ7IjCb/' +
      'yIwm//O8Sf/zvEn/87xJ//O8Sf/zvEn/87xJ//O8Sf/zvEn/87xJ//O8Sf/IjCb/Qioi/2IyDUIqIv/IjCb/yIwm/8iMJv/I' +
      'jCb/yIwm/8iMJv/IjCb/yIwm/8iMJv/IjCb/yIwm/0IqIv9iQQ1CKiL/Qioi/8iMJv/IjCb/yIwm/8iMJv/IjCb/yIwm/8iM' +
      'Jv/IjCb/yIwm/8iMJv9CKiL/YzMKQioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/2NDCkIqIv9CKiL/' +
      'Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv8=' },
    "RI-outer": { label: "向日葵花襯衫", slot: "outer", pixels:
      'RTcEQioi/0IqIv9CKiL/Qioi/0VEBEIqIv9CKiL/Qioi/0IqIv9GNQZCKiL/Qioi/4p0Tf/pmxT/9+3O//ftzv9GRAb37c7/' +
      '9+3O//ftzv+KdE3/Qioi/0IqIv9HMwlCKiL/Qioi/0IqIv//zzz/inRN/+mbFP/pmxT/9+3O/0IqIv9HQwlCKiL/9+3O//ft' +
      'zv/37c7/inRN//ftzv9CKiL/Qioi/0IqIv9IMgpCKiL/Qioi//ftzv//zzz/inRN/3VAGf91QBn//888//ftzv9CKiL/SEMK' +
      'Qioi///PPP//zzz//888/+mbFP+KdE3/9+3O//ftzv9CKiL/Qioi/0kyCUIqIv/37c7/9+3O/+mbFP+KdE3/dUAZ///PPP//' +
      'zzz/Qioi/0lECUIqIv//zzz//888///PPP+KdE3/9+3O//ftzv/37c7/Qioi/0oxCkIqIv/37c7/9+3O/9jHn/+KdE3/6ZsU' +
      '/4p0Tf+KdE3/9+3O/0IqIv9KRApCKiL//888/4p0Tf+KdE3//888/4p0Tf/Yx5//9+3O//ftzv9CKiL/SzALQioi/+mbFP/Y' +
      'x5//2Mef/9jHn/+KdE3/inRN//ftzv/37c7/inRN/0IqIv9LRAtCKiL/inRN/3VAGf91QBn/inRN/4p0Tf/Yx5//2Mef/9jH' +
      'n//37c7/Qioi/0wvDEIqIv//zzz//888/+mbFP/Yx5//2Mef/9jHn//37c7/9+3O//ftzv+KdE3/Qioi/0xEDEIqIv+KdE3/' +
      'dUAZ///PPP//zzz//888/9jHn//Yx5//2Mef//ftzv/37c7/Qioi/00vDUIqIv91QBn//888///PPP/pmxT/2Mef/4ypWf9k' +
      'g0L/9+3O//ftzv+MqVn/ZINC/0IqIv9NQw1CKiL/6ZsU///PPP//zzz//888///PPP//zzz/2Mef///PPP//zzz//888/+mb' +
      'FP9CKiL/Ti4OQioi/6ZeIv91QBn/dUAZ///PPP//zzz/ZINC/2SDQv9kg0L/9+3O/2SDQv9kg0L/ZINC/0IqIv9OQw5CKiL/' +
      '9+3O/+mbFP//zzz//888///PPP/37c7//888///PPP//zzz//888///PPP/pmxT/Qioi/08tD0IqIv//zzz//888/3VAGf//' +
      'zzz//888///PPP/Yx5//ZINC/2SDQv/37c7/9+3O/2SDQv9kg0L/Qioi/09DD0IqIv/37c7/9+3O//ftzv/37c7/9+3O//ft' +
      'zv//zzz//888///PPP91QBn//888///PPP/pmxT/Qioi/1AsEEIqIv/37c7/6ZsU///PPP//zzz//888///PPP//zzz/2Mef' +
      '//ftzv/37c7/9+3O//ftzv/37c7/9+3O/0IqIv9QQxBCKiL/9+3O//ftzv/37c7/9+3O//ftzv/37c7//888///PPP+mXiL/' +
      'dUAZ/3VAGf//zzz//888//ftzv9CKiL/USwQQioi//ftzv/37c7/6ZsU///PPP//zzz//888/9jHn///zzz/9+3O///PPP//' +
      'zzz/6ZsU//ftzv/37c7/Qioi/1FDEEIqIv/37c7/9+3O/4ypWf9kg0L/9+3O//ftzv/pmxT//888///PPP91QBn//888///P' +
      'PP+MqVn/ZINC/0IqIv9SKxFCKiL/9+3O//ftzv/37c7/9+3O/4ypWf9kg0L/2Mef///PPP//zzz//888///PPP//zzz/6ZsU' +
      '///PPP/pmxT/Qioi/1JDEUIqIv/37c7/ZINC/2SDQv9kg0L/9+3O//ftzv/37c7/6ZsU///PPP//zzz//888/2SDQv9kg0L/' +
      'ZINC//ftzv9CKiL/UywQQioi//ftzv/37c7/ZINC/2SDQv9kg0L/2Mef//ftzv//zzz//888///PPP//zzz//888///PPP//' +
      'zzz/Qioi/1NDEEIqIv/37c7/9+3O/2SDQv9kg0L/9+3O//ftzv/37c7/jKlZ/2SDQv//zzz//888///PPP9kg0L/ZINC/0Iq' +
      'Iv9ULBBCKiL/Qioi/9jHn//Yx5//ZINC/2SDQv/Yx5///888///PPP//zzz//888/3VAGf//zzz//888/+mbFP9CKiL/VEMQ' +
      'Qioi//ftzv/37c7//888//ftzv//zzz//888/2SDQv9kg0L/ZINC/9jHn//Yx5//2Mef/9jHn/9CKiL/Qioi/1UuDkIqIv9C' +
      'KiL/2Mef/9jHn//Yx5///888///PPP//zzz/pl4i/3VAGf91QBn//888///PPP9CKiL/VUMOQioi//ftzv//zzz//888///P' +
      'PP//zzz//888/+mbFP9kg0L/2Mef/9jHn//Yx5//Qioi/0IqIv9WMAxCKiL/2Mef/0IqIv/pmxT/6ZsU///PPP//zzz/dUAZ' +
      '///PPP//zzz//888/0IqIv9WQwxCKiL/9+3O//ftzv//zzz//888///PPP//zzz//888///PPP9CKiL/2Mef/0IqIv9XMQtC' +
      'KiL/Qioi/93Qrf//zzz//888///PPP//zzz//888///PPP//zzz/Qioi/1dDC0IqIv/37c7//888///PPP//zzz//888/3VA' +
      'Gf//zzz//888/0IqIv9CKiL/WDIKQioi/93Qrf/pmxT//888/+mbFP//zzz//888///PPP//zzz/Qioi/1hDCkIqIv/37c7/' +
      '/888///PPP//zzz/pl4i/3VAGf91QBn//888/0IqIv9ZMgpCKiL/9+3O/93Qrf/37c7/6ZsU///PPP//zzz/9+3O///PPP9C' +
      'KiL/WUMKQioi//ftzv/pmxT/6ZsU///PPP//zzz/dUAZ///PPP//zzz/Qioi/1oxC0IqIv/37c7/9+3O/93Qrf+MqVn/ZINC' +
      '//ftzv/37c7/9+3O//ftzv9CKiL/WkMLQioi//ftzv/37c7//888/4ypWf9kg0L//888///PPP//zzz//888/0IqIv9bMQtC' +
      'KiL/9+3O//ftzv9kg0L/ZINC/2SDQv/37c7/9+3O//ftzv/37c7/Qioi/1tDC0IqIv/37c7/9+3O/2SDQv9kg0L/ZINC///P' +
      'PP//zzz//888/4ypWf9CKiL/XDMJQioi//ftzv9kg0L/ZINC/93Qrf/d0K3/9+3O//ftzv9CKiL/XEMJQioi//ftzv/37c7/' +
      '3dCt/2SDQv9kg0L//888///PPP9CKiL/XTQHQioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/9+3O/11EB/ftzv9CKiL/Qioi/0Iq' +
      'Iv9CKiL/Qioi/0IqIv9eOgFCKiL/XkQBQioi/w==' },
    "RI-ear": { label: "花花耳環", slot: "ear", pixels:
      'PE8BQioi/z0wAUIqIv89TgNCKiL//+Cb/0IqIv8+LwNCKiL//+Cb/0IqIv8+TwFCKiL/PzABQioi/z9OA0IqIv//0Wr/Qioi' +
      '/0AvA0IqIv//0Wr/Qioi/0BNBf/Rav//0Wr///Ov///Rav//0Wr/QS4F/9Fq///Rav//86///9Fq///Rav9BTAf/0Wr///Ov' +
      '///Rav+NTSL//9Fq///zr///0Wr/Qi0H/9Fq///zr///0Wr/jU0i///Rav//86///9Fq/0JMB0IqIv//0Wr/jU0i/41NIv+N' +
      'TSL//9Fq/0IqIv9DLQdCKiL//9Fq/41NIv+NTSL/jU0i///Rav9CKiL/Q0wH/9Fq///Rav//0Wr/jU0i///Rav//0Wr//9Fq' +
      '/0QtB//Rav//0Wr//9Fq/41NIv//0Wr//9Fq///Rav9ETQX/0Wr//9Fq///Rav//0Wr//9Fq/0UuBf/Rav//0Wr//9Fq///R' +
      'av//0Wr/RU4DQioi///Rav9CKiL/Ri8DQioi///Rav9CKiL/' },
    "RI-shoes": { label: "高筒鞋", slot: "shoes", pixels:
      'ZjMJQioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/ZkQJQioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0Iq' +
      'Iv9CKiL/ZzIMQioi/7N4J/+zeCf/4KQ6/7N4J/+zeCf/s3gn/7N4J/+zeCf/4KQ6/0IqIv9CKiL/Z0IMQioi/0IqIv/gpDr/' +
      's3gn/7N4J/+zeCf/s3gn/7N4J//gpDr/s3gn/7N4J/9CKiL/aDIMQioi/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/g' +
      'pDr/4KQ6/+CkOv9CKiL/aEIMQioi/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv9CKiL/aTIMQioi' +
      '/+CkOv//8Mv///DL/4taJ/+LWif/i1on///wy///8Mv/4KQ6/+CkOv9CKiL/aUIMQioi/+CkOv/gpDr///DL///wy/+LWif/' +
      'i1on/4taJ///8Mv///DL/+CkOv9CKiL/ajIMQioi/7N4J//gpDr/i1on///wy///8Mv///DL/4taJ/+LWif/4KQ6/+CkOv9C' +
      'KiL/akIMQioi/+CkOv/gpDr/i1on/4taJ///8Mv///DL///wy/+LWif/4KQ6/7N4J/9CKiL/azIMQioi/7N4J///8Mv///DL' +
      '/4taJ/+LWif/i1on///wy///8Mv/s3gn/7N4J/9CKiL/a0IMQioi/7N4J/+zeCf///DL///wy/+LWif/i1on/4taJ///8Mv/' +
      '//DL/7N4J/9CKiL/bDIMQioi/7N4J/+LWif/i1on///wy///8Mv///DL/4taJ/+LWif/s3gn/7N4J/9CKiL/bEIMQioi/7N4' +
      'J/+zeCf/i1on/4taJ///8Mv///DL///wy/+LWif/i1on/7N4J/9CKiL/bTENQioi/7N4J/+zeCf///DL///wy/+LWif/i1on' +
      '/4taJ///8Mv///DL/7N4J/+zeCf/Qioi/21CDUIqIv+zeCf/s3gn///wy///8Mv/i1on/4taJ/+LWif///DL///wy/+zeCf/' +
      's3gn/0IqIv9uMA9CKiL/s3gn/+CkOv/gpDr///DT///w0///8NP///DT///w0///8NP/4KQ6/+CkOv/gpDr/s3gn/0IqIv9u' +
      'QQ9CKiL/s3gn/+CkOv/gpDr/4KQ6///w0///8NP///DT///w0///8NP///DT/+CkOv/gpDr/s3gn/0IqIv9vMA9CKiL/s3gn' +
      '///w0///8NP///DT///w0///8NP///DT///w0///8NP///DT///w0//gpDr/s3gn/0IqIv9vQQ9CKiL/s3gn/+CkOv//8NP/' +
      '//DT///w0///8NP///DT///w0///8NP///DT///w0///8NP/s3gn/0IqIv9wMA9CKiL/s3gn/6d8U/+nfFP/p3xT/6d8U/+n' +
      'fFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/s3gn/0IqIv9wQQ9CKiL/s3gn/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8' +
      'U/+nfFP/p3xT/6d8U/+nfFP/s3gn/0IqIv9xMA9CKiL///Xb///12///9dv///Xb///12///9dv///Xb///12///9dv///Xb' +
      '///12///9dv/s3gn/0IqIv9xQQ9CKiL/s3gn///12///9dv///Xb///12///9dv///Xb///12///9dv///Xb///12///9dv/' +
      '//Xb/0IqIv9yMA9CKiL/s3gn/93Qt//d0Lf/3dC3/93Qt//d0Lf/3dC3/93Qt//d0Lf/3dC3/93Qt/+zeCf/Qioi/0IqIv9y' +
      'QQ9CKiL/Qioi/7N4J//d0Lf/3dC3/93Qt//d0Lf/3dC3/93Qt//d0Lf/3dC3/93Qt//d0Lf/s3gn/0IqIv9zMA5CKiL/Qioi' +
      '/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/3NCDkIqIv9CKiL/Qioi/0IqIv9CKiL/' +
      'Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/Qioi/0IqIv9CKiL/' },
    "TW-skin": { label: "團隊工作者膚色", slot: "skin", pixels:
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
      '//vMtf/7zLf/vnBl/9aTgf/8yrH//M64/2ZOSP8NBQj/OCosRSMz/xUIDf/8y7P//Mu1/8FxZP/AcmX/vW9j//vKsf/8zbb/' +
      '/Mu0//zMtf/8zLX//M22//zLtP/7zbX//M21//vNtP/8zLX//M21//zNtf/7zLT//My0//zNtv/7zLX//cy2//zMtP/8zLT/' +
      '/Muz//zLtP/8zLT//My0//zNtf/7zLX//M22//vNtf/8zrf//M21/75uY/++c2j/wHJp//zKs//6ybH/HggS/0UjM/85KixF' +
      'IzP/DAYH//zMtf/7y7X/3JeE/9GGc/++bWD/vGtg//vMtf/8y7P//Mu1//zMtf/7y7P/+8y0//vMtf/8zbX//My2//zNtP/8' +
      'zLT//Mu0//zNtf/7zbX//My1//vNtf/7zLT//Mu0//zLtP/7zLT//M20//vMtf/8zbT//My1//zNtf/9zrX//864//vPuf+9' +
      'b2T/vGtf/82Ccf/foY3//c22//vLtP8VCA3/RSMz/zoqLEUjM/8SCAr//My1//zKs//8yLH/1op0/9OPe/+9bmH//M63//vK' +
      'sf/7y7T/+8y0//vLtP/8zLT//M21//zNtf/8zbX/+8u0//zMtP/8zLT/+821//zMtP/7zLT/+8y0//vMtP/8zLT//Myz//zM' +
      'tf/8zbT/+8y0//zMtP/8zLT//M22//3Otv/8zLX//M64/7xuYv/UkXz/2I56//zIr//8y7P/+smy/xYIDf9FIzP/OysqFQgN' +
      '//fKsv/7y7P/+8uz//S8pP/prpr/vGpf//zKsv/8zLT//My1//zMtf/7y7T//Muz//zMtP/7zLT/+8y0//vMtP/8zLX/+8y0' +
      '//vLs//7zLT//Mu0//zMtf/8zLT/+8y0//zMtP/7zLX//c21//zMtf/8zLT//My0//zNtf/8zbX//M22//zOt/+9b2P/66yY' +
      '//G6pP/7ybL//My0//bDqv8ZCA//PCsqRSMz/0UjM//5y7P/+8u0//vMtv/8yLH/9sSr/xUIDP/5zbb/+8y2//zMtP/8zLT/' +
      '+8y1//vMs//8zLT/+8y1//vMs//7y7P/+8y0//vMtP/8zLT/+8yz//zMtf/8zLT//My1//3Ntf/8zbT/+8y0//zMtP/8zLT/' +
      '/M22//zNtf/6zLX//9bA/xcJEP/3waf/+824//vLtP/6yrL/+cu1/0UjM/9FIzP/PSwoEAQK/x4KFP/5zLb/+cy2//rGrv/0' +
      'yrj/FAYM//nTwP/7yrH//Muz//vLtf/7zLT//M2z//vMs//8zLT//Mu0//vMs//8zLP//My0//vLs//7zLP/+8uz//zMtf/7' +
      'zLP//My0//zMtf/8zbT/+8y0//3Ntv/8zbX//My0//vLsv//2sf/FQgO//LPvv/5xav/+cu1//rHsP8aCBH/IxAX/z4tJkUj' +
      'M/9FIzP/RSMz/0UjM/8VBw3/FwcO/0UjM//8y7b//My2//zLs//7zLX//My0//zMtP/8zLT/+8yz//vMtP/7zLT/+8u0//zM' +
      'tP/7zLT/+8y1//3Ntf/8zLT//My0//zNtv/8zbX//M21//3Ntv/8y7b//c23//zNt/9FIzP/FQYN/xgIDv9FIzP/RSMz/0Uj' +
      'M/9FIzP/Py4DAAAA/wAAAP8AAAD/PzIcEgYL/0UjM/9FIzP/+9G7//vLs//8zLb/+8y0//3NtP/8zLT//M21//vMtP/8zbX/' +
      '+8uz//vMtP/7zLT//My0//vMtP/8zLT//My0//zMtf/7y7P//My1//zNtv/7y7P/+9C8/0UjM/9FIzP/EQYL/0A0GEUjM/9F' +
      'IzP/+8+4//zMtf/7y7T//M20//zNtf/8zbb//M21//zNtv/8zLX//My1//zNtP/7zLT//Mu0//zMtf/8zbX//My1//zLtP/8' +
      'zrj/+8uz//rNtv9FIzP/RSMz/0E1FkUjM/9FIzP/RSMz/0UjM//7z7n//Mu0//zJsf/8zbX/+8yz//zNt//7y7T/+sq0//vM' +
      'tf/7y7P//M64//zKsf/7zLT/+864/0UjM/9FIzP/RSMz/0UjM/9CNxJFIzP/RSMz/0UjM/9FIzP/RSMz/yQTEv/AcGX/vGlg' +
      '/75tYv+9bmT/vW1i/8F0af9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9DOwkUBQz/JxUX/7ttYf+9bmT/umxh/7xuY/++bmL/' +
      'vXFl/0UjM/9EOwkSBQv/NSEg/82EcP/Pi3f/zoh0/9CJdf/Sjnr/zoZy/0UjM/9FNxJFIzP/RSMz/xoIEP8RBQv/HAoT/z8w' +
      'L//rtZ//6auS/+uvmP/qsJn/6q2T/+u0n/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9GNhRFIzP/AAAA//HCrv9iVVr/9u7v' +
      '//Li5v9qX2T/+cqy//zNt//7zLX/+8y2//rNtv/5zbT/b2Nq//Hi5f/h09f/YlFb/+zDrv9FIzP/RSMz/0c1FQAAAP9FIzP/' +
      '/NTA//rKs/9mV17/8+Tn//Pm6P/37O7/aVth//bNu//2z7v/9siz//bTwP9lVVz/9Onr//Ll6P/i1Nn/ZVNd//vKs//70sD/' +
      'RSMz/0g0FwAAAP9FIzP/+siv//zLtP/7zbb/ZVZe//Tm6P/y5ef/8uTn//Hl5/9lVV3/a1pi/21cZf9nVmD/8+jp//Hi5f/y' +
      '5Ob/4tTZ/2pbY//8zLb/+8u1//vDq/9FIzP/STQYRSMz//bIsP/7ybH//Mu1//rKs/9qXWP/9+zt//Hl5v/x4+b/8ePm//Lk' +
      '5//x4+b/8eTn//Lk5//x4+b/8eTm//Hi5f/m297/a11l//vJsv/7ybP//Mq0//bKtP9FIzP/SjMZGggQ/0UjM//7zLb/+8u1' +
      '//zLtP/7yrL/cGFo//Ll5//y4+X/8uTm//Lk5v/y5eb/8ePm//Hk5v/y5Of/8ePm//Hj5v/y5Ob/5dnd/2RVXv/7yrL/+8y2' +
      '//vNtv/6y7X/RSMz/0szGkUjM//2zrr/+8u0//vLtf/7zLX/+8y4/2dXX//y4uX/8eTm//Ll5//y5Ob/8ePn//Lk5//y5Ob/' +
      '8uTn//Ll5//z5ej/8uXn/+DR1/9oWGD/+8+6//vMtf/7yrP//Mu0//XMuv9FIzP/TDIbEwYM/0UjM//8yrT/+8q0//zNtv/8' +
      'yrP/Z0I+/2ldY//16+3/8eXn//Lk5//x4+b/8uXm//Lk5v/y5Ob/8+Tn//Pl5//y5ef/8uTm/+bb3v9yZmv/j2Ba//rIsP/7' +
      'y7T//Mq0//vJsv9FIzP/TTIcRSMz//rNuP/7zLX//My1//vNt//qs6D/EAUK/0E1Of/x5ej/8eTn//Hk5f/y5Ob/8uTm//Lk' +
      '5v/x4+b/8uTm//Pl5//y5Of/8uXn//Ll5/+NgYb/DQUI//rGrv/7zLX/+8u1//zOt//50cD/RSMz/04xHkUjM//3zrj//Mu0' +
      '//vLtf/8zLb/+syz/xYFDf8MAQT/5Nfb//Hj5v/w4uX/8+Tn//Hk5v/y5Ob/8+Tn//Lk5//y5Of/8+Xn//Pl6P/y5Of/8uTn' +
      '/5CCif8ZCBD/3ZWB//vKs//7y7T/+8u0//vMtf/6x6z/RSMz/08xHkUjM//7ybL/+8y1//zNtf/8zLT/+8ix/xcGDf8BAQH/' +
      '18fO/9nL0f/x4+b/8uTm//Hk5f/x4+b/8uTm//Hk5v/y5eb/8uTm//Hj5f/n2d3/2MjQ/5qKk/8TBgz/EwoM//zMtP/7zbX/' +
      '+8y0//vLtP/6y7T/RSMz/1AwIEUjM//60b7//M22//vLtf/7zLX//M64/92bh/8YBw3/CwED/+nZ3v/Yx87/18nQ/+7g4//y' +
      '4+b/8ePl//Lj5v/x4+X/8uTm//Pl6P/i0dX/2MbO/9jIz//p2t7/Hxkc/xwKE//zuaH/+8uz//3MtP/8y7T/+822//rIs/9F' +
      'IzP/US8iRSMz/0UjM//8ybP/+8y1//zNtf/6yrP/+8iy/xUJDP8TBgz/AgEC/+3f5P/y5+n/3M3T/+HS1//f0tf/8OPl//Hi' +
      '5P/y4+b/8ePl/9zO0//f0tf/7uLi/+/g4v/r2uD/Ihwe/xYHDv/Cf2v//Muy//zLtP/7zbT/+sqz//rKtf9FIzP/RSMz/1Iu' +
      'JEUjM/9FIzP//Miw//zMtf/8y7T//cq0//vLtP/ruab/GgkR/xsJEP/PvcT/2czR/+bU2P/p3N//8OLl//Di5f/w4uT/8uTl' +
      '//Hj5v/x5OX/8ePl//Hj5f/m2N3/6Nzf/9jKz/8fGBz/GAcO/xQHDf/zwqz/+8qz//vLs//8y7T/+8u0//rIsf9FIzP/RSMz' +
      '/1MuJEUjM//8y7P/+8yz//zNtf/8y7T/+822/92ahf8LAgj/FQcO/wsKCv/x4uX/8+fq//Dg4//y5ej/28zT/9jI0P/YydD/' +
      '2MjP/9jIz//Yyc//2cnQ/9rM0f/u3uH/8OLk//Pn6v/x5Of/FAgN/xQHDf8yIR7/3pmF//zMtP/8zLT/+8u1//zLtf/7yrT/' +
      'RSMz/1QtJkUjM//8zLP//My2//3Mtf/7zLT//Mu0//vLtP+6a13/GwgQ/xYGDf8YCQ7/4NTa//Dg5P/x5Ob/8+fp//Hj5v/x' +
      '4+b/8+Xn//Lk5//y5Of/8ePm//Lk5v/x4+X/8eXn//Ll5//x4uX/49vf/xMHDP8UBg3/HAwU/8l7a//8yrP/+8u0//vMtP/8' +
      'zbX/+8u0//3LtP9FIzP/VS0mRSMz//zLtP/7y7T//M21//rLsv/8zbb/+824//vLtf8OBgn/EwYM/x0JEf9pWGH/alti/+bb' +
      '3v/l1Nn/793g//Dh5P/x5Ob/8OLl//Di5f/w4eT/8eLl/+/f4v/i1tr/5NTX/2tdZP9kVVz/HAoS/xYHDv8mHhv/+sy2//zN' +
      'tv/8zbX//M21//vMtf/8y7T/+8y1/0UjM/9WLSZFIzP/+8qy//zNtf/8zLP//My1//vOuP/7zrf//My0/w8FCf8UBw3/ppKb' +
      '/8W2vf/HuMD/a15m/2JTW/9kVV3/Z1lf/2NUXP9lV17/Zlhf/2ZXX/9jVFr/ZVZd/19RWP9bTlT/xLW8/8CwuP+ik5v/GQkP' +
      '/yUdGv/8y7T/+9C6//vPuP/8zbb/+8y0//zMtv/7y7X/RSMz/1ctJkUjM//8zbX/+8u0//zLs//7ybH/wXRp//7Yw//7x63/' +
      'FQkO/xkJD/+ei5X/o5Oc/8e5wP/Ftbz/xre+/8a2vv/Ftb3/xra9/8W1vP/Ftr3/xra+/8a2vf/FtLz/xLO7/8W2vf/Csrr/' +
      'nIyX/52PmP8UBg3/JR4b//vJsf/8zbj/wnpu//zLtP/8zLT/+8u0//rKtP9FIzP/WC0mRSMz//fLtf/7zLX//Muz//zLtP/7' +
      'zLj/u2hc/2NTTf8PBgr/FQgO/8i6wf/HuL7/w7K5/8a2vv/Ht77/xri+/8e3vv/Gtr3/x7e+/8e3vf/Gtr3/xbS8/8W2vf/G' +
      'tr3/xbW9/8S0vP/HusD/wrK6/xAFC/8XDhH/YE5G/75uYf/8y7T/+8uz//vLtP/8y7T/9dHA/0UjM/9ZLiRFIzP/99TD//zM' +
      's//9zbb/+8ix//rJs/9FIzP/RSMz/5yOlv/Etr3/xrS7/8e3vv/Gtr3/xrW9/8e3vv/HuL//xra9/8e4vv/IucD/xra+/8e4' +
      'wP/Htr7/x7W9/8a2vf/FtLz/xLW9/8W2vv/Etbz/RSMz/0UjM//8zLf//Mqy//zNtv/6ybL/9NPC/0UjM/9aLyJFIzP/99LA' +
      '//bKtf/3zrv/7ruj/0UjM/9FIzP/w7K5/8S1vP/Gtr3/xrW8/8a2vf/Ftr3/x7e9/8O0u//JusD/yLi9/8e3vf/Ku8H/wK+2' +
      '/8e4wP/Gtbz/xrW8/8W1vP/FtLz/xrW9/8e4wP9FIzP/RSMz//fNtv/30L7/9su2//fNuv9FIzP/WzAgRSMz/0UjM/9FIzP/' +
      'RSMz/0UjM/9FIzP/w7O8/8Ozuv/Ftbz/xrW8/8W0vP/GtL3/xbW9/72stP8bDhL/FggO/xQGDP8TBwv/yLi+/8W0u//Ftb3/' +
      'xbS7/8W0vP/FtLz/xra9/8i4wP9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9cNRZFIzP/xba8/8Kyuv/Ds7r/xbW8/8W0vP/F' +
      'tLz/xba9/8Ozu/8QBQr/GQgP/xsJEf8WCA7/wa+3/8S1vP/Ftbv/xbS8/8W0vP/Es7v/xbW9/8W2vv9FIzP/XTULRSMz/76w' +
      'tv+5qbD/vK2z/76wtv+9rbX/vK20/7uss//Asrb/FQcO/xMFC/9dQQoWCA7/vK20/7qrsf+7rLP/wLC2/76utf+9rbT/wLC3' +
      '/7yttP9FIzP/XjUKRSMz/5B4ef+Se3r/kXp5/5J7ev+XfHv/kXl4/5J4eP+gh4j/FQcN/15BChMHDP+XgID/jXV2/5B5d/+S' +
      'enj/kHh3/5B5ef+Rd3f/kXp7/0UjM/9fNQpFIzP//Mmx//vMtP/9zLX/+8qz//zLtf/8y7X//My2//7Tvf8UBw3/X0EKFQYN' +
      '//XPuP/9zLX//Mu0//zMtf/7y7P/+8y0//zLtf/7ybL/RSMz/2A0C0UjM/9FIzP/+8y0//vMtP/7zLP/+8y1//vLtP/6y7X/' +
      '+8u1//3WwP8UBgz/YEELEwcM//jbxf/8y7P/+sqz//zLtP/7y7P/+8uz//zMtf/8zLf/RSMz/0UjM/9hMwwSBgv/RSMz/0Uj' +
      'M//7y7X//Mu0//vLtP/8zLT/+8u1//zMtv/8y7T//9jE/xYHDf9hQQwWCA//9M65//vLs//7zLT/+8uy//vLs//7zLT//My1' +
      '//vLtP9FIzP/RSMz/xYID/9iMwwXCA3/RSMz//vMtP/7y7T/+sux//vMtP/7zLT/+su1//zMtf/0x7L/45aD/xQGDP9iQQwT' +
      'Bg3/356K//fGsP/6yrL//Mu0//zMtP/7yrL/+8uz//vMt//7yrL/RSMz/xYHDv9jMwwUBgz/RSMz//vJsf/7y7H/+8u0//vN' +
      'tP/6y7P/+8y1//3Puf+1kIL/GggQ/xoJEf9jQQwbCBL/FwgO/72ekP/6y7X/+8uz//vLtP/7zLP//c21//zMtP/7y7T/RSMz' +
      '/xUGDf9kMwsVBw3/Gg4P//vLs//8zLP/+8y0//vLs//8zbX//M23//vNtf+3k4b/FQYN/2RCCxUGDf+4m4z//Mu0//zKs//8' +
      'y7P//My0//vMtP/7zLb//My1/xsJEP8VBw3/ZTMLFAYM/xkODv/8zLT/+sq0//vMtf/7zLT/+820//zNtv/7zbX/t5GD/xUG' +
      'Df9lQgsVBw3/waSW//vKsv/7y7T//My1//zMtP/8zLT//My1//vMtP8bCxH/FQcO/2YzCxUHDf8bDhD/+8qz//rLs//7zbX/' +
      '/M22//vNtf/7zbX//My2/7aRhP8UBg3/ZkILFgYN/8Kklf/8y7P/+8u0//zLtP/8zLX/+8y1//vMs//7y7X/HQwT/xUHDv9n' +
      'MwsVBw3/Gg0P//vMtf/8zbb/+822//zNtf/8zbX//M22//vLtP+5lIb/FQYN/2dCCxYHDv/Eppf/+8u0//zMtf/8zLT//My0' +
      '//zMtf/7zbf/+822/xgKEf8VBw3/aDMLEwYM/x0PEv/GeGr/+8my//zNtv/7zbX/+822//vMtv/5z7j/h2VY/xMFDP9oQgsU' +
      'Bgz/b09A//zTvf/7yrP/+8uz//vNtf/8zbb/+8u1/8JvYP8gDBT/EgYM/2kyCxoIEv8AAAD//ti+//7axf/7zLf/+8u1//vM' +
      's//7zLX/+823/4drYv8WBw3/aUMLFwcO/4BlXv/7zLX/+8u0//zLs//8zbb//M64///bx//+1bv/AAAA/xsJEv9qMQ0OBQr/' +
      'AAAA//rOuf/7ybL//My0//zLtf/7y7X//My3//vMtv/7y7X/+cq2/xoLEf8VCA7/akINFAcM/xQLDv/70rj//Mu0//vLs//8' +
      'y7T/+8u1//3Mtf/8y7T//Muz//XOvf8AAAD/EQUL/2swDhcHDv8AAAD/99G9//zNtv/8y7X//My0//rLtP/8zLX/+8y1//vM' +
      'tf/8zLb//Mu1/xwMEv8WBw3/a0IOFgcO/x0LEv/8yrL//Mu0//zLs//7y7T/+8u0//zMtf/7zLX//cu1//zMtf/1z73/EAcL' +
      '/xUHDv9sMA4WBw7/AAAA//zLtP/8zLb//Mu1//vMtf/7zLT//M21//zNtP/7zLb/+8y1//vOuf8fDBX/FwgO/2xCDhYHDv8h' +
      'DBT/+822//vLtP/7y7P/+8q0//zMtP/7zLX/+8u0//zLtf/8zLX/+8mx/w0FCf8VCA3/bTAOFAcN/wAAAP/8zrf/+8y2//zN' +
      't//7zLb/+8y1//vMtf/7zbj//M64//zNt//7yLD/GAoQ/xYIDv9tQg4XCA7/Gw0S//vMtv/8zbf/+821//vLtP/7zLT/+8y1' +
      '//zMtv/8zLX//My2//vLtP8VCQ7/FQcN/24xDAAAAP8VCA7/FQcO/xUGDv8UBw3/FQYO/xQGDf8VBg3/FAYM/xgID/8RBQr/' +
      'GAcP/25DDBgID/8SBQv/FQcO/xQGDf8UBg3/FQYO/xUGDP8UBg3/FAYN/xUGDv8VBw3/EgUL/28xDAAAAP8aDA//GQoP/xkL' +
      'Dv8ZCw3/GQoO/xsJD/8ZCg7/GQoP/xYJDv8cChD/GQoO/29DDBcID/8aCw7/GQgO/xkLD/8ZDBD/GQwO/xkKEP8XCw//GAsR' +
      '/xgKDv8YCw3/GQsQ/w==' },
    "TW-shoes": { label: "靴子", slot: "shoes", pixels:
      'YzQIRSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9jRghFIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/2Qz' +
      'CkUjM/95LkP/Vyg8/9lyhf95LkP/eS5D/3kuQ//ZcoX/eS5D/0UjM/9kRQpFIzP/eS5D/9lyhf95LkP/eS5D/3kuQ//ZcoX/' +
      'Vyg8/3kuQ/9FIzP/ZTMKRSMz/3kuQ/9XKDz/eS5D/9lyhf/ZcoX/2XKF/3kuQ/95LkP/RSMz/2VFCkUjM/95LkP/eS5D/9ly' +
      'hf/ZcoX/2XKF/3kuQ/9XKDz/eS5D/0UjM/9mMwpFIzP/eS5D/1coPP/ZcoX/2XKF/3kuQ//ZcoX/2XKF/3kuQ/9FIzP/ZkUK' +
      'RSMz/3kuQ//ZcoX/2XKF/3kuQ//ZcoX/2XKF/1coPP95LkP/RSMz/2czCkUjM/95LkP/Vyg8/3kuQ//ZcoX/2XKF/9lyhf95' +
      'LkP/eS5D/0UjM/9nRQpFIzP/eS5D/3kuQ//ZcoX/2XKF/9lyhf95LkP/Vyg8/3kuQ/9FIzP/aDMKRSMz/1coPP95LkP/2XKF' +
      '/9lyhf95LkP/2XKF/9lyhf95LkP/RSMz/2hFCkUjM/95LkP/2XKF/9lyhf95LkP/2XKF/9lyhf95LkP/Vyg8/0UjM/9pMgxF' +
      'IzP/RSMz/1coPP+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/RSMz/0UjM/9pRAxFIzP/RSMz/58+Vf+fPlX/nz5V/58+' +
      'Vf+fPlX/nz5V/58+Vf9XKDz/RSMz/0UjM/9qMQ5FIzP/eS5D/58+Vf/OaHf/zmh3/85od//OaHf/zmh3/58+Vf+fPlX/nz5V' +
      '/58+Vf95LkP/RSMz/2pDDkUjM/95LkP/nz5V/58+Vf+fPlX/nz5V/85od//OaHf/zmh3/85od//OaHf/nz5V/3kuQ/9FIzP/' +
      'azEORSMz/3kuQ/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/eS5D/0UjM/9rQw5FIzP/eS5D/58+' +
      'Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf95LkP/RSMz/2wxDkUjM/95LkP/nz5V/58+Vf+fPlX/nz5V' +
      '/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/3kuQ/9FIzP/bEMORSMz/3kuQ/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/' +
      'nz5V/58+Vf+fPlX/eS5D/0UjM/9tMQ5FIzP/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9U' +
      'KTf/RSMz/21DDkUjM/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9FIzP/bjEORSMz' +
      '/3kuQ/9pN0X/aTdF/2k3Rf9pN0X/aTdF/2k3Rf9pN0X/aTdF/2k3Rf9pN0X/RSMz/0UjM/9uQw5FIzP/RSMz/2k3Rf9pN0X/' +
      'aTdF/2k3Rf9pN0X/aTdF/2k3Rf9pN0X/aTdF/2k3Rf95LkP/RSMz/28xDUUjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9F' +
      'IzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9vRA1FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0Uj' +
      'M/9FIzP/' },
    "TW-bottom": { label: "長裙", slot: "bottom", pixels:
      'VTYURSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9F' +
      'IzP/RSMz/0UjM/9WNRZFIzP/qSdY/6knWP+pJ1j/qSdY/6knWP+pJ1j/qSdY/6knWP+pJ1j/qSdY/6knWP+pJ1j/qSdY/6kn' +
      'WP+pJ1j/qSdY/6knWP+pJ1j/qSdY/6knWP9FIzP/VzUXqSdY/6knWP+pJ1j/qSdY/6knWP/DN2j/qSdY/6knWP++MGT/vjBk' +
      '/74wZP++MGT/vjBk/6knWP+pJ1j/wzNm/8MzZv/DM2b/wzNm/6knWP+pJ1j/qSdY/0UjM/9YNBlFIzP/qSdY/8M3aP/DN2j/' +
      'wzdo/8M3aP/DN2j/qSdY/6knWP++MGT/vjBk/74wZP++MGT/vjBk/6knWP+pJ1j/wzNm/8MzZv/DM2b/wzNm/6knWP+pJ1j/' +
      'wjto/6knWP9FIzP/WTMaRSMz/6knWP/DN2j/wzdo/8M3aP/DN2j/wzdo/8M3aP+pJ1j/qSdY/74wZP++MGT/vjBk/74wZP++' +
      'MGT/qSdY/6knWP/DM2b/wzNm/8MzZv/DM2b/qSdY/6knWP/CO2j/qSdY/0UjM/9aMxpFIzP/qSdY/8M3aP/DN2j/wzdo/8M3' +
      'aP/DN2j/gh1I/6knWP+pJ1j/vjBk/74wZP++MGT/vjBk/74wZP+EIE7/qSdY/8MzZv/DM2b/wzNm/8MzZv+pJ1j/qSdY/8I7' +
      'aP/CO2j/RSMz/1syHEUjM/+pJ1j/wzdo/8M3aP/DN2j/wzdo/8M3aP/DN2j/gh1I/6knWP+pJ1j/vjBk/74wZP++MGT/vjBk' +
      '/74wZP+EIE7/qSdY/8MzZv/DM2b/wzNm/8MzZv/DM2b/qSdY/6knWP/CO2j/qSdY/0UjM/9cMhxFIzP/wzdo/8M3aP/DN2j/' +
      'wzdo/8M3aP/DN2j/wzdo/4IdSP+pJ1j/qSdY/74wZP++MGT/vjBk/74wZP++MGT/hCBO/6knWP/DM2b/wzNm/8MzZv/DM2b/' +
      'wzNm/6knWP+pJ1j/wjto/6knWP9FIzP/XTEdRSMz/6knWP/DN2j/wzdo/8M3aP/DN2j/wzdo/8M3aP+CHUj/qSdY/6knWP+p' +
      'J1j/vjBk/74wZP++MGT/vjBk/74wZP+EIE7/qSdY/8MzZv/DM2b/wzNm/8MzZv+EIkv/qSdY/6knWP/CO2j/wjto/0UjM/9e' +
      'MR5FIzP/wzdo/8M3aP/DN2j/wzdo/8M3aP/DN2j/wzdo/4IdSP+pJ1j/qSdY/74wZP++MGT/vjBk/74wZP++MGT/vjBk/4Qg' +
      'Tv+pJ1j/wzNm/8MzZv/DM2b/wzNm/4QiS//DM2b/qSdY/6knWP/CO2j/qSdY/0UjM/9fMB9FIzP/qSdY/8M3aP/DN2j/wzdo' +
      '/8M3aP/DN2j/wzdo/6knWP+CHUj/qSdY/6knWP++MGT/vjBk/74wZP++MGT/vjBk/74wZP+EIE7/qSdY/8MzZv/DM2b/wzNm' +
      '/8MzZv/DM2b/hCJL/6knWP+pJ1j/wjto/8I7aP9FIzP/YDAgRSMz/6knWP/DN2j/wzdo/8M3aP/DN2j/wzdo/8M3aP+pJ1j/' +
      'gh1I/6knWP+pJ1j/vjBk/74wZP++MGT/vjBk/74wZP++MGT/hCBO/6knWP/DM2b/wzNm/8MzZv/DM2b/wzNm/4QiS//DM2b/' +
      'qSdY/8I7aP/CO2j/qSdY/0UjM/9hLyJFIzP/qSdY/8M3aP/DN2j/wzdo/8M3aP/DN2j/wzdo/6knWP+CHUj/qSdY/6knWP+p' +
      'J1j/vjBk/74wZP++MGT/vjBk/74wZP++MGT/hCBO/6knWP/DM2b/wzNm/8MzZv/DM2b/wzNm/4QiS//DM2b/qSdY/6knWP/C' +
      'O2j/wjto/6knWP9FIzP/Yi4kRSMz/6knWP+pJ1j/wzdo/8M3aP/DN2j/wzdo/8M3aP+pJ1j/qSdY/4IdSP+pJ1j/qSdY/6kn' +
      'WP++MGT/vjBk/74wZP++MGT/vjBk/74wZP+EIE7/qSdY/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/4QiS//DM2b/qSdY/8I7' +
      'aP/CO2j/wjto/6knWP9FIzP/Yy0mRSMz/6knWP+pJ1j/wzdo/8M3aP/DN2j/wzdo/8M3aP+pJ1j/qSdY/4IdSP+pJ1j/qSdY' +
      '/6knWP+pJ1j/vjBk/74wZP++MGT/vjBk/74wZP++MGT/hCBO/6knWP+pJ1j/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/hCJL' +
      '/8MzZv+pJ1j/wjto/8I7aP/CO2j/qSdY/0UjM/9kLSZFIzP/qSdY/8M3aP/DN2j/wzdo/8M3aP/DN2j/wzdo/6knWP+pJ1j/' +
      'gh1I/6knWP+pJ1j/qSdY/74wZP++MGT/vjBk/74wZP++MGT/vjBk/74wZP+pJ1j/hCBO/6knWP/DM2b/wzNm/8MzZv/DM2b/' +
      'wzNm/8MzZv+EIkv/wzNm/6knWP/CO2j/wjto/8I7aP+pJ1j/RSMz/2UsKEUjM/+pJ1j/wzdo/+JZh//yeJr/wzdo/8M3aP/D' +
      'N2j/qSdY/6knWP+CHUj/qSdY/6knWP+pJ1j/qSdY/74wZP++MGT/vjBk/74wZP++MGT/vjBk/74wZP+pJ1j/hCBO/6knWP/D' +
      'M2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/hCJL/8MzZv+pJ1j/4lmH//J4mv/iWYf/qSdY/0UjM/9mLCdFIzP/qSdY/6kn' +
      'WP/DN2j/wzdo/+JZh//iWYf/4lmH//J4mv/iWYf/gh1I/6knWP+pJ1j/qSdY/+JZh//iWYf/4lmH/+JZh/++MGT/vjBk/74w' +
      'ZP++MGT/qSdY/4QgTv+pJ1j/wzNm/8MzZv/iWYf/4lmH/+JZh//iWYf/4lmH/+JZh//iWYf/4lmH/6knWP+pJ1j/RSMz/0Uj' +
      'M/9nLiRFIzP/qSdY/6knWP+pJ1j/qSdY/8M3aP+pJ1j/qSdY/+JZh//iWYf/4lmH/+JZh/+pJ1j/qSdY/74wZP++MGT/4lmH' +
      '/+JZh//iWYf/8nia/+JZh//iWYf/4lmH/+JZh//iWYf/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/0UjM/9FIzP/RSMz' +
      '/0UjM/9oLwJFIzP/RSMz/2g0BUUjM/9FIzP/RSMz/0UjM/9FIzP/aDwKRSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0Uj' +
      'M/9FIzP/RSMz/2hICUUjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/w==' },
    "TW-top": { label: "吊帶背心", slot: "top", pixels:
      'RTgERSMz/0UjM/9FIzP/RSMz/0VEBUUjM/9FIzP/RSMz/0UjM/9FIzP/RjcFRSMz/+mauv+tU37/6Zq6/0UjM/9GRAZFIzP/' +
      '6Zq6/61Tfv/pmrr/6Zq6/0UjM/9HNgdFIzP/6Zq6/+mauv+tU37/6Zq6/0UjM/9FIzP/R0MIRSMz/0UjM//pmrr/rVN+//e9' +
      '0f/3vdH/6Zq6/0UjM/9INgdFIzP/973R//e90f+tU37/6Zq6/+mauv9FIzP/SEMIRSMz/+mauv/pmrr/rVN+//e90f/3vdH/' +
      '6Zq6/0UjM/9JNRZFIzP/6Zq6//e90f/3vdH/rVN+//e90f/pmrr/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM//p' +
      'mrr/rVN+//e90f/3vdH/973R//e90f9FIzP/SjUXRSMz/+mauv/3vdH/973R//e90f+tU37/6Zq6/+mauv/pmrr/6Zq6/+ma' +
      'uv/pmrr/6Zq6/+mauv/pmrr/6Zq6/61Tfv/3vdH/973R//e90f/3vdH/6Zq6/0UjM/9LNBhFIzP/6Zq6/+mauv/3vdH/973R' +
      '//e90f/3vdH/rVN+/61Tfv/3vdH/973R//e90f/3vdH/973R//e90f+tU37/rVN+//e90f/3vdH/973R//e90f/3vdH/6Zq6' +
      '/0UjM/9MNBhFIzP/6Zq6/+mauv/3vdH/973R//e90f/3vdH/973R//e90f+tU37/rVN+/61Tfv+tU37/rVN+/61Tfv/3vdH/' +
      '973R//e90f/3vdH/973R//e90f/pmrr/6Zq6/0UjM/9NNBhFIzP/6Zq6/+mauv/3vdH/973R//e90f/3vdH/973R//e90f/3' +
      'vdH/973R//e90f/3vdH/973R//e90f/3vdH/973R//e90f/3vdH/973R//e90f/pmrr/6Zq6/0UjM/9ONRZFIzP/6Zq6/+ma' +
      'uv/pmrr/973R//e90f/3vdH/973R//e90f/3vdH/973R//e90f/3vdH/973R//e90f/3vdH/973R/+mauv/pmrr/6Zq6/9aA' +
      'ov9FIzP/TzUWRSMz/9V/pP/pmrr/6Zq6/+mauv/pmrr/973R//e90f/3vdH/973R//e90f/3vdH/973R//e90f/3vdH/6Zq6' +
      '/+mauv/pmrr/6Zq6/9aAov/WgKL/RSMz/1A1FkUjM//Vf6T/1X+k/9V/pP/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/' +
      '6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/9aAov/WgKL/1oCi/0UjM/9RNRZFIzP/1X+k/9V/pP/Vf6T/6Zq6/+mauv/p' +
      'mrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/WgKL/1oCi/9aAov9FIzP/UjUWRSMz/9V/' +
      'pP/Vf6T/1X+k/9V/pP/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/1oCi/9aA' +
      'ov/WgKL/RSMz/1M1FkUjM//Vf6T/1X+k/9V/pP/Vf6T/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr//cvY//3L2P/pmrr/6Zq6' +
      '/+mauv/pmrr/6Zq6/9aAov/WgKL/1oCi/0UjM/9UNRZFIzP/1X+k/9V/pP/Vf6T/1X+k/+mauv/pmrr//cvY//3L2P/9y9j/' +
      '/cvY/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/9aAov/WgKL/1oCi/9aAov9FIzP/VTUWRSMz/9V/pP/Vf6T/1X+k/+mauv/9' +
      'y9j//cvY/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/4scz/+LHM//ixzP/4scz/1oCi/9aAov/WgKL/RSMz/1Y1FkUj' +
      'M//Vf6T/1X+k/9V/pP/9y9j/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/4scz/6Zq6/+mauv/pmrr/1oCi/9aA' +
      'ov/WgKL/1oCi/0UjM/9XNRbpmrr/1X+k/9V/pP/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6' +
      '/+mauv/pmrr/6Zq6/+mauv/WgKL/1oCi/9aAov/WgKL/WDQYRSMz/+mauv/Vf6T/p1F1/6dRdf+nUXX/p1F1/6dRdf+nUXX/' +
      'p1F1/6dRdf+nUXX/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/9aAov/WgKL/1oCi/9aAov9FIzP/WTQYRSMz/0UjM/9F' +
      'IzP/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/p1F1/6dRdf+nUXX/p1F1/6dRdf+nUXX/p1F1/6dRdf+n' +
      'UXX/6Zq6/+mauv9FIzP/WjcSRSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0Uj' +
      'M/9FIzP/RSMz/0UjM/9FIzP/' },
    "TW-belt": { label: "腰帶", slot: "belt", pixels:
      'VTYVRSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0ssJf9LLCX/Sywl/0ssJf9LLCX/Sywl/0ssJf9FIzP/RSMz/0UjM/9F' +
      'IzP/RSMz/0UjM/9FIzP/VjYWRSMz/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/0ssJf//z3D//89w///PcP//z3D/3J1I/0ss' +
      'Jf+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv9pQzP/RSMz/1c1GEUjM/9FIzP/aUMz/2lDM/9pQzP/aUMz/2lDM/9pQzP/Sywl' +
      '/9ydSP9ZQCz/WUAs/1lALP/cnUj/Sywl/2lDM/9pQzP/aUMz/2lDM/9pQzP/aUMz/2lDM/9pQzP/RSMz/1g1GEUjM/9pQzP/' +
      'aUMz/2lDM/89JiP/aUMz/z0mI/9pQzP/Sywl/9ydSP9ZQCz/WUAs/1lALP/cnUj/Sywl/2lDM/89JiP/aUMz/z0mI/9pQzP/' +
      'aUMz/2lDM/9FIzP/RSMz/1k2FkUjM/9pQzP/aUMz/2lDM/9pQzP/aUMz/2lDM/9LLCX/3J1I/9ydSP/cnUj/3J1I/9ydSP9L' +
      'LCX/aUMz/2lDM/9pQzP/aUMz/2lDM/9pQzP/aUMz/0UjM/9aNxVFIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9LLCX/Sywl/0ss' +
      'Jf9LLCX/Sywl/0ssJf9LLCX/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/8=' },
    "TW-hair": { label: "低辮子", slot: "hair", pixels:
      'EjwKRSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/xM6DkUjM/9FIzP/RSMz/+12nf/tdp3/7Xad/+12' +
      'nf/tdp3/7Xad/+12nf/tdp3/RSMz/0UjM/9FIzP/FDgTRSMz/0UjM/9FIzP/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad' +
      '/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/0UjM/9FIzP/RSMz/xU2F0UjM/9FIzP/RSMz/+12nf/tdp3/7Xad/+12nf/tdp3/' +
      '7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/0UjM/9FIzP/FjQaRSMz/0UjM/9F' +
      'IzP/7Xad/+12nf/tdp3/7Xad/+12nf/6j7P/+o+z//qPs//tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/6j7P/7Xad/+12nf/t' +
      'dp3/7Xad/+12nf/tdp3/7Xad/0UjM/8XMx1FIzP/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/+o+z//qPs//6j7P/+o+z//qP' +
      's//6j7P/7Xad/+12nf/tdp3/7Xad//qPs//6j7P/+o+z//qPs//6j7P/+o+z/+12nf/tdp3/7Xad/+12nf9FIzP/RSMz/xgy' +
      'H0UjM//tdp3/7Xad/+12nf/tdp3/+o+z//qPs//6j7P/1FKA/9RSgP/UUoD/1FKA/9RSgP/6j7P/+o+z/+12nf/6j7P/+o+z' +
      '//qPs//UUoD/1FKA/9RSgP/6j7P/+o+z//qPs//6j7P/7Xad/+12nf/tdp3/7Xad/0UjM/8ZMCJFIzP/7Xad/+12nf/tdp3/' +
      '7Xad/+12nf/6j7P/+o+z/9RSgP/UUoD/+o+z//qPs//6j7P/+o+z//qPs//UUoD/+o+z/+12nf/6j7P/1FKA/9RSgP/6j7P/' +
      '+o+z//qPs//UUoD/1FKA/9RSgP/6j7P/+o+z//qPs//tdp3/7Xad/+12nf9FIzP/Gi8kRSMz/+12nf/tdp3/7Xad/+12nf/t' +
      'dp3/+o+z/9RSgP/UUoD/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//UUoD/+o+z/9RSgP/6j7P/+o+z//qPs//6' +
      'j7P/+o+z//qPs//6j7P/+o+z/9RSgP/UUoD/+o+z//qPs//tdp3/7Xad/+12nf9FIzP/Gy4mRSMz/+12nf/tdp3/7Xad/+12' +
      'nf/6j7P/1FKA/9RSgP/6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z/9RSgP/UUoD/+o+z//qP' +
      's//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z/9RSgP/UUoD/+o+z/+12nf/tdp3/7Xad/0UjM/8cLiZFIzP/7Xad' +
      '/+12nf/tdp3/+o+z/9RSgP/6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/1FKA' +
      '//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//UUoD/+o+z/+12nf/tdp3/RSMz' +
      '/x0tKEUjM//tdp3/7Xad/+12nf/6j7P/1FKA//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/zk99/85Pff/OT33/' +
      '7Xad//qPs//6j7P/+o+z//qPs//tdp3/7Xad/9BSf//QUn//7Xad//qPs//6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/' +
      '1FKA//qPs//tdp3/7Xad/0UjM/8eLClFIzP/7Xad/+12nf/tdp3/+o+z/9RSgP/6j7P//8DT///A0///wNP/+o+z//qPs//6' +
      'j7P/zk99/85Pff/tdp3/7Xad/+12nf/tdp3/+o+z//qPs//6j7P/7Xad/+12nf/tdp3/7Xad/+12nf/QUn//0FJ//9BSf//6' +
      'j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/1FKA/+12nf/tdp3/RSMz/x8sKkUjM//tdp3/7Xad/+12nf/UUoD/+o+z///A' +
      '0///wNP//8DT///A0//6j7P/+o+z/85Pff/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/+o+z/+12nf/tdp3/7Xad/+12' +
      'nf/tdp3/7Xad/+12nf/tdp3/7Xad/9BSf//6j7P/+o+z//qPs//6j7P//7zT//+80//UUoD/+o+z/+12nf/tdp3/RSMz/yAr' +
      'K0UjM//tdp3/7Xad/+12nf/UUoD/+o+z///A0///wNP//8DT///A0///wNP/+o+z/85Pff//t9D/7Xad/+12nf/tdp3/7Xad' +
      '/+12nf9FIzP/RSMz/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/0FJ///+/1f/6j7P/+o+z' +
      '//+80///vNP//7zT/9RSgP/tdp3/7Xad/0UjM/8hKxNFIzP/7Xad/+12nf/UUoD/+o+z///A0///wNP//8DT///A0///wNP/' +
      '+o+z/85Pff//t9D//7fQ//+30P//t9D/7Xad/+12nf9FIzP/IT8YRSMz/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/t' +
      'dp3/7Xad/+12nf//v9X//7/V//+/1f//v9X//7/V//+80///vNP//7zT//+80//6j7P/7Xad/+12nf9FIzP/IioTRSMz/+12' +
      'nf/tdp3/7Xad//qPs//6j7P/+o+z///A0///wNP//8DT///A0//OT33//7fQ//+30P//t9D//7fQ//+30P/tdp3/RSMz/yJA' +
      'F0UjM//tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/GSnb//7/V//+/1f//v9X//7/V//qPs//6j7P//7zT' +
      '//+80//6j7P/7Xad/+12nf9FIzP/IyoTRSMz/+12nf/tdp3/+o+z//qPs//6j7P/+o+z///A0//6j7P/+o+z/85Pff//t9D/' +
      '/7fQ//+30P//t9D//7fQ//+30P/tdp3/RSMz/yNAGEUjM//tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/G' +
      'Snb//7/V//+/1f//v9X//7/V//+/1f/6j7P/+o+z//+80//6j7P/7Xad/+12nf/tdp3/RSMz/yQpFEUjM//tdp3/7Xad/+12' +
      'nf/6j7P/+o+z//qPs//6j7P/+o+z//qPs//6j7P/zk99//+30P//t9D//7fQ/+12nf/tdp3/7Xad/+12nf9FIzP/JEAYRSMz' +
      '/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/8ZKdv/GSnb/xkp2//+/1f/QUn//7Xad/+12nf/tdp3/+o+z' +
      '//qPs//tdp3/7Xad/+12nf9FIzP/JSkURSMz/+12nf/tdp3/+o+z//qPs//6j7P/+o+z//qPs//6j7P/+o+z/85Pff/NUHv/' +
      '7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/0UjM/8lQBlFIzP/7Xad/+12nf/tdp3/7Xad/0UjM//tdp3/7Xad/+12nf/t' +
      'dp3/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/QUn//7Xad/+12nf/tdp3/+o+z/+12nf/tdp3/7Xad/+12nf9FIzP/JikURSMz/+12' +
      'nf/tdp3/+o+z//qPs//6j7P/+o+z//qPs//6j7P/zk99/81Qe//tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/0Uj' +
      'M/8mQBlFIzP/7Xad/+12nf/tdp3/7Xad/0UjM//tdp3/7Xad/+12nf/tdp3/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/QUn//xkp2' +
      '/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf9FIzP/JykURSMz/+12nf/6j7P/+o+z//qPs//6j7P/+o+z//qPs//OT33/' +
      'zVB7/81Qe//tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/0UjM/8nQBlFIzP/7Xad/+12nf/tdp3/7Xad/0UjM/9F' +
      'IzP/7Xad/+12nf/tdp3/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/0FJ//8ZKdv/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf9F' +
      'IzP/KCgVRSMz/+12nf/tdp3/+o+z//qPs//6j7P/+o+z//qPs//NUHv/zk99/81Qe//tdp3/7Xad/+12nf/tdp3/RSMz/0Uj' +
      'M//tdp3/7Xad/+12nf9FIzP/KEAZRSMz/+12nf/tdp3/7Xad/+12nf9FIzP/RSMz/+12nf/tdp3/7Xad/+12nf/GSnb/xkp2' +
      '/8ZKdv/GSnb/xkp2/8ZKdv/QUn//xkp2/+12nf/tdp3/7Xad/+12nf/tdp3/RSMz/ykoFUUjM//tdp3/7Xad//qPs//6j7P/' +
      '+o+z//qPs//NUHv/zk99/81Qe//NUHv/7Xad/+12nf/tdp3/7Xad/0UjM/9FIzP/7Xad/+12nf/tdp3/RSMz/ylABkUjM//t' +
      'dp3/7Xad/+12nf/tdp3/RSMz/ylHEkUjM//tdp3/7Xad/+12nf/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/QUn//xkp2/8ZK' +
      'dv/GSnb/7Xad/+12nf/tdp3/RSMz/yooDkUjM//tdp3/7Xad//qPs//6j7P/zVB7/81Qe//NUHv/zk99/81Qe//tdp3/7Xad' +
      '/+12nf/tdp3/KjcFRSMz/+12nf/tdp3/7Xad/0UjM/8qQAZFIzP/RSMz/+12nf/tdp3/7Xad/0UjM/8qRxJFIzP/7Xad/+12' +
      'nf/tdp3/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/9BSf//GSnb/xkp2/8ZKdv/tdp3/7Xad/0UjM/8rKA5FIzP/7Xad' +
      '/+12nf/6j7P/zVB7/81Qe//NUHv/zk99/81Qe//NUHv/7Xad/+12nf/tdp3/RSMz/ys4BO12nf/tdp3/7Xad/0UjM/8rQQRF' +
      'IzP/7Xad/+12nf9FIzP/K0gRRSMz/+12nf/tdp3/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/QUn//xkp2/8ZK' +
      'dv/GSnb/7Xad/0UjM/8sKA1FIzP/7Xad/+12nf/NUHv/zVB7/81Qe//NUHv/zVB7/81Qe//tdp3/7Xad/+12nf/tdp3/LDgD' +
      'RSMz/0UjM/9FIzP/LEEERSMz/0UjM//tdp3/RSMz/yxIEUUjM//tdp3/7Xad/+12nf/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZK' +
      'dv/GSnb/xkp2/9BSf//GSnb/xkp2/8ZKdv9FIzP/LSgNRSMz/81Qe//NUHv/zVB7/81Qe//NUHv/zVB7/81Qe//NUHv/7Xad' +
      '/+12nf/tdp3/RSMz/y1DAUUjM/8tSRBFIzP/7Xad/+12nf/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/Q' +
      'Un//xkp2/8ZKdv9FIzP/LigNRSMz/81Qe//NUHv/zVB7/81Qe//NUHv/zVB7/81Qe//tdp3/7Xad/+12nf/tdp3/RSMz/y5J' +
      'EEUjM//tdp3/7Xad/+12nf/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/0UjM/8vKAxFIzP/' +
      'zVB7/81Qe//NUHv/zVB7/81Qe//NUHv/zVB7/+12nf/tdp3/7Xad/0UjM/8vSg9FIzP/7Xad/+12nf/GSnb/xkp2/8ZKdv/G' +
      'Snb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/7Xad/0UjM/8wKAxFIzP/zVB7/81Qe//NUHv/zVB7/81Qe//NUHv/7Xad/+12' +
      'nf/tdp3/7Xad/0UjM/8wSw1FIzP/7Xad/+12nf/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv9FIzP/MSgL' +
      'RSMz/81Qe//NUHv/zVB7/81Qe//NUHv/zVB7/+12nf/tdp3/7Xad/0UjM/8xSw1FIzP/7Xad/+12nf/GSnb/xkp2/8ZKdv/G' +
      'Snb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv9FIzP/MigLRSMz/81Qe//NUHv/zVB7/81Qe//NUHv/zVB7/+12nf/tdp3/7Xad/0Uj' +
      'M/8yTAxFIzP/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/0UjM/8zKAtFIzP/zVB7/81Qe//NUHv/' +
      'zVB7/81Qe//NUHv/tEBu/+12nf/tdp3/RSMz/zNMC0UjM//tdp3/7Xad/8ZKdv/GSnb/xkp2//eauP/GSnb/xkp2/8ZKdv9F' +
      'IzP/NCkKRSMz/81Qe//NUHv/zVB7/81Qe//NUHv/tEBu/+12nf/tdp3/RSMz/zRMC0UjM//tdp3/7Xad/8ZKdv/GSnb/xkp2' +
      '//eauP/GSnb/xkp2/8ZKdv9FIzP/NSkKRSMz/81Qe//4mbf/zVB7/81Qe//NUHv/7Xad/7RAbv/tdp3/RSMz/zVMCkUjM//t' +
      'dp3/7Xad/8ZKdv/GSnb/xkp2//eauP/GSnb/xkp2/0UjM/82KQpFIzP/zVB7//iZt//NUHv/zVB7/81Qe//tdp3/tEBu/+12' +
      'nf9FIzP/Nk0JRSMz/+12nf/GSnb/xkp2/8ZKdv/3mrj/xkp2/8ZKdv9FIzP/NykKRSMz/81Qe//4mbf/zVB7/81Qe//NUHv/' +
      '7Xad/7RAbv/tdp3/RSMz/zdNCUUjM//GSnb/xkp2/8ZKdv/GSnb/95q4/8ZKdv/GSnb/RSMz/zgpC0UjM//NUHv/zVB7//iZ' +
      't//NUHv/zVB7/+12nf/tdp3/tEBu/+12nf9FIzP/OE0JRSMz/8ZKdv/GSnb/xkp2/8ZKdv/3mrj/xkp2/8ZKdv9FIzP/OSkL' +
      'RSMz/81Qe//NUHv/+Jm3/81Qe//NUHv/7Xad/+12nf+0QG7/7Xad/0UjM/85TApFIzP/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/3' +
      'mrj/xkp2/8ZKdv9FIzP/OikLRSMz/81Qe//NUHv/+Jm3/81Qe//NUHv/zVB7/+12nf/tdp3/tEBu/0UjM/86TAlFIzP/xkp2' +
      '/8ZKdv/GSnb/xkp2//eauP/GSnb/xkp2/0UjM/87KgtFIzP/zVB7/81Qe//4mbf/+Jm3/81Qe//tdp3/7Xad/+12nf/tdp3/' +
      'RSMz/ztLCkUjM//GSnb/xkp2/8ZKdv/GSnb/xkp2//eauP/GSnb/xkp2/0UjM/88KgpFIzP/RSMz/81Qe//NUHv/zVB7//iZ' +
      't//NUHv/7Xad/+12nf9FIzP/PEsJRSMz/8ZKdv/GSnb/xkp2/8ZKdv/3mrj/xkp2/8ZKdv9FIzP/PSsJRSMz/0UjM/9FIzP/' +
      'zVB7/81Qe//NUHv/7Xad/+12nf9FIzP/PUsJRSMz/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv9FIzP/Pi0HRSMz/0Uj' +
      'M//NUHv/zVB7/+12nf/tdp3/RSMz/z5LBkUjM//GSnb/xkp2/8ZKdv9FIzP/RSMz/z8uB0UjM/9FIzP/RSMz/81Qe//tdp3/' +
      '7Xad/0UjM/8/SwRFIzP/RSMz/8ZKdv9FIzP/QDAFRSMz/0UjM//tdp3/7Xad/0UjM/9ATQFFIzP/QTEERSMz/+12nf/tdp3/' +
      'RSMz/0IyBEUjM/9FIzP/7Xad/0UjM/9DNQFFIzP/',
      back:
      'PzEBRSMz/0AxB0UjM//cWof/RSMz/0UjM/9FIzP/RSMz/0UjM/9BMApFIzP/RSMz/9xah//cWof/3FqH/9xah//cWof/3FqH' +
      '/0UjM/9FIzP/QjALRSMz/9xah//cWof/3FqH/9xah//cWof/3FqH/9xah//cWof/3FqH/0UjM/9DMA1FIzP/3FqH/9xah//c' +
      'Wof/3FqH/9xah//cWof/3FqH/9xah//cWof/3FqH/9xah/9FIzP/RDAORSMz/9xah//cWof/3FqH/9xah//cWof/3FqH/9xa' +
      'h//cWof/3FqH/9xah//wgqf/3FqH/0UjM/9FLw9FIzP/3FqH/9xah//cWof/3FqH/9xah//cWof/3FqH/9xah//cWof/3FqH' +
      '//CCp//wgqf/8IKn/0UjM/9GLxBFIzP/3FqH/9xah//cWof/3FqH/9xah//cWof/3FqH/9xah//wgqf/8IKn//CCp//wgqf/' +
      '8IKn//CCp/9FIzP/RzAPRSMz/9xah//cWof/3FqH/9xah//cWof/3FqH//CCp//wgqf/8IKn//CCp//wgqf/8IKn//CCp/9F' +
      'IzP/SDAORSMz/9xah//cWof/3FqH/9xah//wgqf/8IKn//CCp//wgqf/8IKn//CCp//wgqf/8IKn/0UjM/9JMQ1FIzP/3FqH' +
      '/6g3ZP/wgqf/8IKn//CCp//wgqf/8IKn//CCp//wgqf/8IKn/6g3ZP9FIzP/SjENRSMz/9xah//cWof/qDdk/6g3ZP/wgqf/' +
      '8IKn//CCp//wgqf/qDdk/6g3ZP/cWof/RSMz/0sxDUUjM//cWof/7nOd/+5znf/uc53/qDdk/6g3ZP+oN2T/qDdk/+5znf/u' +
      'c53/3FqH/0UjM/9MMQ1FIzP/3FqH/+5znf/uc53/7nOd/+5znf/uc53/7nOd/+5znf/uc53/7nOd/+5znf9FIzP/TTENRSMz' +
      '/9xah//cWof/7nOd/+5znf/uc53/7nOd/+5znf/uc53/7nOd/+5znf+tO2j/RSMz/04yDEUjM//cWof/7nOd/607aP/uc53/' +
      '7nOd/+5znf/uc53/7nOd/607aP/whKn/RSMz/08yDUUjM//cWof/3FqH/9xah/+tO2j/7nOd/+5znf+tO2j/rTto//CEqf/w' +
      'hKn/8ISp/0UjM/9QMwxFIzP/3FqH/9xah//whKn/rTto/607aP/whKn/8ISp//CEqf/whKn/8ISp/0UjM/9RNQpFIzP/3FqH' +
      '//CEqf/whKn/8ISp//CEqf/whKn/8ISp/9xah/9FIzP/UjUKRSMz/9xah//whKn/qjtk//CEqf/whKn/8ISp//CEqf/scpr/' +
      'RSMz/1M2CUUjM//cWof/7HKa/6o7ZP/whKn/qjtk/6o7ZP/scpr/RSMz/1Q2CUUjM//cWof/3FqH/+xymv+qO2T/7HKa/+xy' +
      'mv/scpr/RSMz/1U3CUUjM//cWof/7HKa/+xymv/scpr/7HKa/+xymv/cWof/RSMz/1Y4CUUjM//cWof/7HKa/+xymv/scpr/' +
      '8TuB//E7gf9rJkj/RSMz/1c6B2smSP/xO4H/8TuB/2smSP9rJkj/ayZI/0UjM/9YOghrJkj/RSMz/9xah//xiar/8Ymq//GJ' +
      'qv/cWof/RSMz/1k7B0UjM//cWof/8Ymq//GJqv/xiar/8Ymq/0UjM/9aOwdFIzP/RSMz//GJqv/xiar/8Ymq//GJqv9FIzP/' +
      'WzwGRSMz/9xah//xiar/8Ymq/9xah/9FIzP/XDwFRSMz/0UjM//cWof/8Ymq/0UjM/9dPgNFIzP/3FqH/0UjM/9ePwFFIzP/' },
    "TW-face": { label: "團隊工作者五官", slot: "face", pixels:
      'LTYFvEp2/7xKdv+8Snb/vEp2/7xKdv8tRQa8Snb/vEp2/7xKdv+8Snb/vEp2/7xKdv8uNAK8Snb/vEp2/y47ArxKdv+8Snb/' +
      'LkQBvEp2/y5LArxKdv+8Snb/MDYFSSQ6/0kkOv9JJDr/SSQ6/0kkOv8wRgVJJDr/SSQ6/0kkOv9JJDr/SSQ6/zE0CEkkOv9J' +
      'JDr/SSQ6/0kkOv+dJ17/SSQ6/0kkOv9JJDr/MUUISSQ6/0kkOv9JJDr/nSde/0kkOv9JJDr/SSQ6/0kkOv8yMwpJJDr/SSQ6' +
      '/0kkOv9JJDr/nSde///7+v//+/r/nSde/0kkOv9JJDr/MkQKSSQ6/0kkOv+dJ17///v6///7+v+dJ17/SSQ6/0kkOv9JJDr/' +
      'SSQ6/zMyC0kkOv9JJDr/SSQ6/0kkOv+dJ17/nSde///7+v//+/r/nSde/0kkOv9JJDr/M0QLSSQ6/0kkOv+dJ17///v6///7' +
      '+v+dJ17/nSde/0kkOv9JJDr/SSQ6/0kkOv80MwtJJDr///Tu/0kkOv+dJ17/nSde/50nXv+dJ17/nSde/50nXv9JJDr/SSQ6' +
      '/zRDC0kkOv9JJDr/nSde/50nXv+dJ17/nSde/50nXv+dJ17/SSQ6///07v9JJDr/NTMK//Tu///07v9JJDr/nSde///7+v+d' +
      'J17/nSde/50nXv+dJ17///Tu/zVECv/07v+dJ17/nSde/50nXv+dJ17///v6/50nXv9JJDr///Tu///07v82NAn/9O7/SSQ6' +
      '/50nXv+dJ17/nSde/+FMkf+dJ17/nSde///07v82RAn/9O7/nSde/50nXv/hTJH/nSde/50nXv+dJ17/SSQ6///07v83NAn/' +
      '9O7/SSQ6/50nXv/hTJH/4UyR/+FMkf/hTJH/nSde///07v83RAn/9O7/nSde/+FMkf/hTJH/4UyR/+FMkf+dJ17/SSQ6///0' +
      '7v84NAj/9O7/SSQ6/50nXv/hTJH/4UyR/+FMkf/hTJH/SSQ6/zhFCEkkOv/hTJH/4UyR/+FMkf/hTJH/nSde/0kkOv//9O7/' +
      'OTUH//Tu/0kkOv//g7T//4O0//+DtP/hTJH///Tu/zlFB//07v/hTJH//4O0//+DtP//g7T/SSQ6///07v86NgX/9O7/SSQ6' +
      '/0kkOv/hTJH/SSQ6/zpGBUkkOv/hTJH/SSQ6/0kkOv//9O7/PDQB/6m6/zw2Af+puv88OAH/qbr/PEcB/6m6/zxJAf+puv88' +
      'SwH/qbr/PTQB/6m6/z02Af+puv89OAH/qbr/PT4BzXht/z1CAc14bf89RwH/qbr/PUkB/6m6/z1LAf+puv8+PwOrUUr/q1FK' +
      '/6tRSv8=' },
    "TW-hand": { label: "腰間掛油燈", slot: "hand", pixels:
      'WUsDSCwn///Tf/9ILCf/WksDSCwn/8GERv9ILCf/W0sDSCwn/8GERv9ILCf/XEsESCwn/+azYf/ms2H/5rNh/11LBOazYf9Q' +
      'MyP/UDMj/1AzI/9eSgZQMyP/5rNh/0gsJ//BhEb/UDMj/+azYf9fSgZQMyP/5rNh/0gsJ/9ILCf/UDMj/+azYf9gSwZQMyP/' +
      '5rNh/+azYf/lqlP/5apT/+WqU/9hTAZQMyP/5apT/00uJP9NLiT/TS4k/+WqU/9iTAdNLiT/TS4k/0UjM/9FIzP/RSMz/0Uj' +
      'M/9NLiT/Y0wHRSMz/0UjM/+xbTb//+CR/7FtNv+xbTb/RSMz/2RMCOm1Z//ptWf/6bVn/+m1Z//ptWf/6bVn/+m1Z/9FIzP/' +
      'ZUsJRSMz/2A7Jv/zpkf//9Jn//OmR//zpkf/86ZH/2A7Jv9FIzP/ZksJRSMz///gkf9gOyb//9Jn///SZ///0mf/YDsm///g' +
      'kf9FIzP/Z0sKRSMz/7FtNv//0mf/YDsm///zs/9gOyb/86ZH/7FtNv+xbTb/RSMz/2hKC0UjM/+xbTb/86ZH///SZ/9gOyb/' +
      'YDsm/2A7Jv//0mf/86ZH/7FtNv9FIzP/aUoLRSMz/7FtNv/zpkf/YDsm///SZ///0mf//9Jn/2A7Jv/zpkf/sW02/0UjM/9q' +
      'SgtFIzP/sW02/2A7Jv/zpkf/86ZH//OmR//zpkf/86ZH/2A7Jv9FIzP/RSMz/2tLCUUjM//en1P/3p9T/96fU//en1P/3p9T' +
      '/96fU//en1P/RSMz/2xLCUUjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/0UjM/9FIzP/RSMz/w==' },
    "CO-skin": { label: "協調者膚色", slot: "skin", pixels:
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
      'GAsN/xkLEP8=' },
    "CO-hair": { label: "刺刺短髮（長度中等）", slot: "hair", pixels:
      'ETgBOB0i/xE/BDgdIv84HSL/OB0i/zgdIv8SOAM4HSL/9HUg/zgdIv8SQAU4HSL/9HUg//R1IP/0dSD/OB0i/xM4BDgdIv/0' +
      'dSD/9HUg/zgdIv8TQAc4HSL/OB0i//R1IP/0dSD/9HUg/zgdIv84HSL/FDgFOB0i//R1IP/0dSD/OB0i/zgdIv8UQQc4HSL/' +
      '9HUg//R1IP/0dSD/9HUg//R1IP84HSL/FTgROB0i//R1IP/0dSD/9HUg/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i//R1IP+5' +
      'QRz/9HUg//R1IP/0dSD/9HUg/zgdIv8WORH0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP84HSL/9HUg/7lB' +
      'HP/0dSD/9HUg//R1IP/0dSD/OB0i/xc5ETgdIv/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg' +
      '/7lBHP/0dSD/9HUg//R1IP84HSL/GDkSOB0i//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/' +
      'uUEc//R1IP/0dSD/9HUg//R1IP84HSL/GE0BOB0i/xktATgdIv8ZNR44HSL/OB0i/zgdIv84HSL/OB0i//R1IP/0dSD/9HUg' +
      '//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg/7lBHP/0dSD/9HUg//R1IP84HSL/OB0i/zgdIv/0dSD/OB0i' +
      '/zgdIv84HSL/OB0i/zgdIv8aLQM4HSL/OB0i/zgdIv8aMyE4HSL/OB0i/zgdIv/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0' +
      'dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/uUEc//R1IP/0dSD/9HUg//R1IP84HSL/9HUg//R1IP/0' +
      'dSD/9HUg//R1IP/0dSD/OB0i/zgdIv8bLSg4HSL/9HUg/zgdIv84HSL/OB0i/zgdIv84HSL/9HUg//R1IP/0dSD//79k//+/' +
      'ZP/0dSD/9HUg//+SK///kiv//5Ir//+SK/+nOBz/pzgc/6c4HP/0dSD/9HUg//R1IP/0dSD/9HUg/7lBHP/0dSD/9HUg//R1' +
      'IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg/zgdIv84HSL/HC0pOB0i//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg' +
      '//R1IP/0dSD//79k//+/ZP//kiv//5Ir//+SK///kiv/pzgc/6c4HP+nOBz//5Ir//+SK///kiv/pzgc/6c4HP/0dSD/9HUg' +
      '//R1IP+5QRz/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/OB0i/zgdIv8dLSo4HSL/' +
      '9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP//kiv//5Ir//+SK///kiv/pzgc/6c4HP//kiv//5Ir//+SK///kiv/' +
      '/5Ir//R1IP/0dSD/9HUg/6c4HP+nOBz/9HUg//R1IP+5QRz/9HUg//R1IP+5QRz/uUEc/7lBHP/0dSD/9HUg//R1IP/0dSD/' +
      '9HUg//R1IP/0dSD/OB0i/zgdIv8eLik4HSL/9HUg//R1IP/0dSD/9HUg//R1IP//kiv//5Ir//+SK///kiv//5Ir/6c4HP//' +
      'kiv//5Ir//+SK///kiv/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//+NKv//jSr//40q//+NKv+5QRz/uUEc//R1IP/0' +
      'dSD/9HUg/7lBHP+5QRz/uUEc//R1IP/0dSD/9HUg//R1IP/0dSD/OB0i/x8vKTgdIv/0dSD/9HUg//R1IP//kiv//5Ir//+S' +
      'K///kiv//5Ir/6c4HP//kiv//5Ir//+SK//0dSD/9HUg//R1IP/0dSD/9HUg//+NKv//jSr//40q//+NKv//jSr//40q//+N' +
      'Kv//jSr//40q//+NKv//jSr//40q//R1IP/0dSD/9HUg//R1IP+5QRz/9HUg//R1IP/0dSD/9HUg/zgdIv84HSL/IC4qOB0i' +
      '//R1IP/0dSD/9HUg//+SK///kiv//5Ir//+SK/+nOBz/pzgc//+SK///kiv/9HUg//R1IP/0dSD/9HUg//+NKv//jSr//40q' +
      '//+NKv//jSr//40q//+NKv//jSr//40q//+NKv//jSr//40q//+NKv//jSr//40q//+NKv/0dSD/9HUg//R1IP/0dSD/uUEc' +
      '//R1IP/0dSD/9HUg//R1IP84HSL/IS0sOB0i//R1IP/0dSD/9HUg//+SK///kiv//5Ir///Qdf//0HX//5Ir//+SK///kiv/' +
      '9HUg//R1IP/0dSD/9HUg//+NKv//jSr//40q//+NKv//jSr//40q//+NKv//jSr//40q//+NKv//jSr//40q//+NKv//jSr/' +
      '/40q//+NKv//jSr//40q//R1IP/0dSD/9HUg//R1IP+5QRz/9HUg//R1IP/0dSD/OB0i/zgdIv8iLDA4HSL/OB0i//R1IP/0' +
      'dSD//5Ir//+SK///kiv//9B1///Qdf//0HX//5Ir///FaP//xWj/9HUg//R1IP/0dSD//40q//+NKv//jSr//40q//+NKv//' +
      'jSr//40q/9ZKHf/WSh3/1kod/9ZKHf/WSh3/9HUg//R1IP/0dSD/9HUg//+NKv/0dSD//8Fq///Bav/0dSD/9HUg//R1IP/0' +
      'dSD/uUEc//R1IP/0dSD/9HUg/zgdIv84HSL/OB0i/zgdIv8jKzA4HSL/OB0i//R1IP/0dSD//5Ir//+SK///0HX//9B1///Q' +
      'df//0HX//9B1///FaP//xWj//8Vo//R1IP/0dSD/vEMc//+NKv//jSr//71l//+9Zf//vWX//40q///Bav/WSh3/1kod/9ZK' +
      'Hf/WSh3/1kod/9ZKHf/0dSD/9HUg//R1IP/QSx7//8Fq/9BLHv//wWr//8Fq//R1IP/0dSD/9HUg/7lBHP/0dSD/9HUg//R1' +
      'IP/0dSD/9HUg/zgdIv8kJTY4HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/9HUg//R1IP//kiv//5Ir///Qdf//0HX//9B1' +
      '///Qdf//kiv//8Vo///FaP//xWj//8Vo//R1IP+8Qxz//40q//+NKv//jSr//71l//+9Zf//vWX/1kod///Bav/WSh3/1kod' +
      '/9ZKHf84HSL/OB0i//R1IP/0dSD/9HUg//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/9HUg//R1IP+5QRz/9HUg' +
      '//R1IP/0dSD/OB0i/zgdIv8lJiA4HSL/9HUg//R1IP/0dSD//5Ir//+SK///kiv//5Ir//+SK///kiv//9B1///Qdf//0HX/' +
      '/5Ir//+SK///xWj//8Vo///FaP+8Qxz/vEMc//+NKv//jSr//40q//+NKv//jSr/1kod/9ZKHf/WSh3/1kod/9ZKHf/WSh3/' +
      'OB0i/yVIETgdIv/0dSD/9HUg//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese//R1IP+5QRz/9HUg/zgdIv84' +
      'HSL/JiYfOB0i/zgdIv/0dSD//5Ir//+SK///kiv//5Ir//+SK/+nOBz/pzgc/6c4HP//kiv//5Ir//+SK/+5Qhz/9HUg/7xD' +
      'HP+8Qxz/vEMc/7xDHP+8Qxz//40q//+NKv//jSr/1kod/9ZKHf/WSh3/1kod/9ZKHf/WSh3/OB0i/yZIEDgdIv/0dSD/9HUg' +
      '//R1IP/0dSD/9HUg/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/OB0i/zgdIv8nKB04HSL/9HUg//R1IP/0dSD/' +
      'pzgc/6c4HP//kiv//5Ir//+SK///kiv//5Ir//R1IP+5Qhz/vEMc/7xDHP+8Qxz/vEMc/7xDHP+8Qxz//40q//+NKv//jSr/' +
      '1kod/9ZKHf/WSh3/1kod/9ZKHf/WSh3/OB0i/ydJEDgdIv/0dSD/9HUg//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/Q' +
      'Sx7/0Ese/9BLHv/QSx7/OB0i/zgdIv8oKho4HSL/OB0i//+SK///kiv//5Ir//+SK///kiv//5Ir//R1IP+5Qhz/vEMc/7xD' +
      'HP+8Qxz/vEMc/7xDHP+8Qxz/vEMc//R1IP//jSr/1kod/9ZKHf/WSh3/1kod/9ZKHf/WSh3/OB0i/yhJEjgdIv/0dSD/9HUg' +
      '//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese//R1IP84HSL/OB0i/ykpGzgdIv//kiv/' +
      '/5Ir//+SK///kiv//5Ir//+SK///kiv/9HUg/7lCHP+8Qxz/vEMc/7xDHP+8Qxz/vEMc/7xDHP+8Qxz/OB0i//R1IP/WSh3/' +
      '1kod/9ZKHf/WSh3/1kod/9ZKHf/WSh3/OB0i/ylKEjgdIv/0dSD/9HUg//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/Q' +
      'Sx7/9HUg/9BLHv/QSx7/0Ese//R1IP84HSL/OB0i/yonHTgdIv/0dSD/9HUg//R1IP/0dSD//5Ir//R1IP/0dSD/9HUg//R1' +
      'IP+5Qhz/vEMc/7xDHP+8Qxz/vEMc/7xDHP+8Qxz/vEMc/zgdIv84HSL/9HUg/9ZKHf/WSh3/1kod/9ZKHf/WSh3/1kod/9ZK' +
      'Hf84HSL/KkoTOB0i//R1IP/0dSD/9HUg//R1IP/QSx7/0Ese/9BLHv/QSx7/OB0i/zgdIv/0dSD/9HUg//R1IP/0dSD/9HUg' +
      '//R1IP/0dSD/OB0i/ysmEzgdIv84HSL/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg/7lCHP+5Qhz/vEMc/7xDHP+8Qxz/' +
      'vEMc/7xDHP+8Qxz/vEMc/zgdIv8rOgk4HSL/OB0i/9ZKHf/WSh3/1kod/9ZKHf/WSh3/1kod/zgdIv8rSxE4HSL/9HUg//R1' +
      'IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv84HSL/9HUg//R1IP/0dSD/9HUg//R1IP84HSL/OB0i/ywmEzgdIv/0dSD/9HUg' +
      '//R1IP/0dSD/9HUg//R1IP+5Qhz/uUIc//R1IP+8Qxz/vEMc/7xDHP+8Qxz/vEMc/7xDHP+8Qxz/vEMc/zgdIv8sOwg4HSL/' +
      '9HUg/9ZKHf/WSh3/1kod/9ZKHf/WSh3/OB0i/yxLETgdIv/0dSD/9HUg//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/zgdIv84' +
      'HSL/9HUg/zgdIv84HSL/OB0i/zgdIv84HSL/LSUUOB0i/zgdIv84HSL/OB0i/zgdIv84HSL/9HUg//R1IP/0dSD/9HUg//R1' +
      'IP+8Qxz/OB0i/7xDHP+8Qxz/vEMc/7xDHP+8Qxz/OB0i/zgdIv8tOwc4HSL/OB0i/9ZKHf/WSh3/1kod/9ZKHf84HSL/LUwN' +
      'OB0i//R1IP/0dSD/9HUg/9BLHv/QSx7/0Ese/9BLHv/QSx7/OB0i/zgdIv84HSL/0Ese/y4pDzgdIv84HSL/9HUg//R1IP/0' +
      'dSD/9HUg/7xDHP84HSL/vEMc/7xDHP+8Qxz/vEMc/zgdIv84HSL/OB0i/y48BjgdIv/WSh3/1kod/9ZKHf/WSh3/OB0i/y5M' +
      'DjgdIv/0dSD/9HUg//R1IP/QSx7/0Ese/9BLHv84HSL/0Ese/9BLHv/QSx7/0Ese/zgdIv84HSL/LykOOB0i//R1IP/0dSD/' +
      '9HUg//R1IP/0dSD/OB0i/7xDHP+8Qxz/vEMc/7xDHP+8Qxz/OB0i/zgdIv8vPAU4HSL/OB0i/9ZKHf/WSh3/OB0i/y9NDjgd' +
      'Iv/0dSD/9HUg/9BLHv/QSx7/0Ese/9BLHv84HSL/0Ese/9BLHv/QSx7/0Ese/zgdIv84HSL/MCgOOB0i/zgdIv/0dSD/9HUg' +
      '//R1IP+8Qxz/vEMc/zgdIv++QRv/vEMc/7xDHP84HSL/OB0i/zgdIv8wPQQ4HSL/1kod/9ZKHf84HSL/ME0POB0i//R1IP/0' +
      'dSD/0Ese/9BLHv/QSx7/0Ese/zgdIv/QSx7/0Ese/9BLHv/QSx7/0Ese/zgdIv84HSL/MSgMOB0i//R1IP/0dSD/vEMc/7xD' +
      'HP+8Qxz/vEMc/zgdIv++QRv/vEMc/7xDHP84HSL/MT4DOB0i/zgdIv84HSL/MU4OOB0i/9BLHv/QSx7/0Ese/9BLHv/QSx7/' +
      '0Ese/zgdIv84HSL/0Ese/9BLHv/QSx7/0Ese/zgdIv8yJw04HSL/OB0i//R1IP/0dSD/vEMc/7xDHP+8Qxz/vEMc/zgdIv+8' +
      'Qxz/vkEb/7xDHP84HSL/Mk4QOB0i/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv84HSL/OB0i/zgdIv84HSL/OB0i/zgd' +
      'Iv84HSL/OB0i/zMnDDgdIv84HSL/OB0i/zgdIv+8Qxz/vEMc/7xDHP84HSL/vEMc/7xDHP++QRv/OB0i/zNOCzgdIv/QSx7/' +
      '0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/zgdIv84HSL/M1wCOB0i/zgdIv80Kgk4HSL/vEMc/7xDHP+8Qxz/OB0i/7xD' +
      'HP+8Qxz/vkEb/zgdIv80Tgo4HSL/0Ese/9BLHv/QSx7/0Ese/9BLHv84HSL/OB0i/zgdIv84HSL/NSkKOB0i/7xDHP+8Qxz/' +
      'vEMc/zgdIv84HSL/vEMc/75BG/+8Qxz/OB0i/zVOBzgdIv/QSx7/0Ese/9BLHv/QSx7/0Ese/zgdIv82KQo4HSL/vEMc/7xD' +
      'HP+8Qxz/OB0i/zgdIv+8Qxz/vkEb/zgdIv84HSL/Nk4HOB0i/9BLHv84HSL/0Ese/9BLHv/QSx7/OB0i/zcpBDgdIv+8Qxz/' +
      'vEMc/zgdIv83LwM4HSL/OB0i/zgdIv83Tgc4HSL/0Ese/zgdIv/QSx7/0Ese/9BLHv84HSL/OCkEOB0i/zgdIv84HSL/OB0i' +
      '/zgxATgdIv84TwE4HSL/OFEEOB0i/9BLHv84HSL/OB0i/zlPATgdIv85UgE4HSL/PlABOB0i/z8wAjgdIv84HSL/P04DOB0i' +
      '/7hHIv84HSL/QC4GOB0i/7hHIv/QSx7/0Ese/9BLHv/QSx7/QEsGOB0i/9BLHv84HSL/uEci/7hHIv84HSL/QS4IOB0i/7hH' +
      'Iv+4RyL/uEci/zgdIv84HSL/OB0i/zgdIv9BSwY4HSL/0Ese/zgdIv+4RyL/uEci/zgdIv9CLgU4HSL/uEci/7hHIv+4RyL/' +
      'OB0i/0I0AzgdIv+4RyL/OB0i/0JJCTgdIv/QSx7/0Ese/zgdIv+4RyL/uEci/7hHIv+4RyL/OB0i/0MtBjgdIv+4RyL/OB0i' +
      '/zgdIv84HSL/OB0i/0M0AzgdIv+4RyL/OB0i/0NJCjgdIv84HSL/uEci/zgdIv+4RyL/OB0i/zgdIv84HSL/OB0i/zgdIv9E' +
      'LAM4HSL/OB0i/zgdIv9ENAI4HSL/OB0i/0RKBTgdIv84HSL/OB0i/zgdIv84HSL/RSsDOB0i/zgdIv84HSL/RTQBOB0i/0VM' +
      'ATgdIv8=' },
    "CO-face": { label: "協調者五官", slot: "face", pixels:
      'LjQEtUsg/7VLIP+1SyD/tUsg/y5HBLVLIP+1SyD/tUsg/7VLIP8vMwG1SyD/LzgCtUsg/7VLIP8vRQK1SyD/tUsg/y9LAbVL' +
      'IP8zNQNWJiD/ViYg/1YmIP8zRwRWJiD/ViYg/1YmIP9WJiD/NDIJViYg/1YmIP9WJiD///Da/6ZJKf+mSSn/ViYg/1YmIP9W' +
      'JiD/NEUJViYg/1YmIP+mSSn/pkkp/6ZJKf//8Nr/ViYg/1YmIP9WJiD/NTIEViYg/1YmIP+mSSn/pkkp/zU4BKZJKf+mSSn/' +
      'ViYg/1YmIP81RARWJiD/ViYg/6ZJKf+mSSn/NUkFpkkp/6ZJKf+mSSn/ViYg/1YmIP82MQNWJiD/ViYg/6ZJKf82OgOmSSn/' +
      'ViYg/1YmIP82QwNWJiD/ViYg/6ZJKf82SwSmSSn/pkkp/1YmIP9WJiD/OjQB8YCH/zo2AfGAh/86OAHxgIf/OjwIUSYt/1Em' +
      'Lf9RJi3/USYt/1EmLf9RJi3/USYt/1EmLf86RwHxgIf/OkkB8YCH/zpLAfGAh/87NAHxgIf/OzYB8YCH/zs4AfGAh/87PAhR' +
      'Ji3/12Ry//aKkf/2ipH/9oqR//aKkf/XZHL/USYt/ztHAfGAh/87SQHxgIf/O0sB8YCH/zw8CFEmLf/2ipH/9oqR//aKkf/2' +
      'ipH/9oqR//aKkf9RJi3/PTwIUSYt//aKkf/2ipH/9oqR//aKkf/2ipH/9oqR/1EmLf8+PAhRJi3/9oqR//aKkf/2ipH/9oqR' +
      '//aKkf/2ipH/USYt/z89BlEmLf/2ipH/9oqR//aKkf/2ipH/USYt/0A+BFEmLf9RJi3/USYt/1EmLf8=' },
    "CO-top": { label: "T 恤", slot: "top", pixels:
      'QzoBOB0i/0NEATgdIv9EOAU4HSL/OB0i//Tt9P84HSL/OB0i/0RCBTgdIv84HSL/9O30/zgdIv84HSL/RTYIOB0i/zgdIv/0' +
      '7fT/9O30//Tt9P/07fT/9O30/zgdIv9FQQg4HSL/9O30//Tt9P/07fT/9O30//Tt9P84HSL/OB0i/0Y0FjgdIv84HSL/9O30' +
      '//Tt9P/07fT/t6a+//Tt9P/07fT/9O30//Tt9P84HSL/OB0i/zgdIv/07fT/9O30//Tt9P+3pr7/t6a+//Tt9P/07fT/9O30' +
      '/zgdIv9HMxk4HSL/OB0i//Tt9P/07fT/9O30//Tt9P/07fT/t6a+/7emvv/07fT/9O30//Tt9P/07fT/9O30//Tt9P+3pr7/' +
      't6a+//Tt9P/07fT/9O30//Tt9P/07fT/9O30/zgdIv84HSL/SDEcOB0i/zgdIv/07fT/9O30//Tt9P/07fT/9O30//Tt9P/0' +
      '7fT/9O30//Tt9P+3pr7/t6a+/7emvv+3pr7/t6a+/7emvv/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P84' +
      'HSL/OB0i/0kwHjgdIv84HSL/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt' +
      '9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P84HSL/OB0i/0owHjgdIv/07fT/yb3O' +
      '/8m9zv/Jvc7/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30' +
      '//Tt9P/07fT/9O30//Tt9P/07fT/9O30/8K3yP/07fT/OB0i/0svIDgdIv84HSL///r+/8m9zv/Jvc7/yb3O//Tt9P/07fT/' +
      '9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/' +
      '9O30//Tt9P/Ct8j///r+/zgdIv84HSL/TC4iOB0i/zgdIv//+v7/yb3O/8m9zv/Jvc7/yb3O/8m9zv/07fT/9O30//Tt9P/0' +
      '7fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/C' +
      't8j/wrfI///6/v84HSL/OB0i/00uIzgdIv/07fT///r+/8m9zv/Jvc7/yb3O/8m9zv/Jvc7/9O30//Tt9P/07fT/9O30//Tt' +
      '9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30/8K3' +
      'yP//+v7/wrfI/zgdIv84HSL/Ti0kOB0i//Tt9P//+v7/9O30/8m9zv/Jvc7/yb3O/8m9zv/07fT/9O30//Tt9P/07fT/9O30' +
      '//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30' +
      '/8K3yP/Ct8j///r+//Tt9P84HSL/Ty0lOB0i//Tt9P//+v7/yb3O/8m9zv/Jvc7/yb3O/8m9zv/07fT/9O30//Tt9P/07fT/' +
      '9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/' +
      '9O30/8K3yP/Ct8j/wrfI/8K3yP/07fT/OB0i/1AsJjgdIv/07fT/9O30//Tt9P/Jvc7/yb3O/8m9zv/Jvc7/9O30//Tt9P/0' +
      '7fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/0' +
      '7fT/9O30//Tt9P/07fT/wrfI/8K3yP/Ct8j/wrfI/8K3yP84HSL/USwnOB0i/8m9zv/Jvc7/yb3O/8m9zv/Jvc7/yb3O/8m9' +
      'zv/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt' +
      '9P/07fT/9O30//Tt9P/07fT/9O30/8K3yP/Ct8j/wrfI/8K3yP/Ct8j/wrfI/8m9zv84HSL/Ui0mOB0i/8m9zv/Jvc7/yb3O' +
      '/8m9zv/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30' +
      '//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30/8K3yP/Ct8j/wrfI/8m9zv/Jvc7/yb3O/zgdIv9TLSY4HSL/' +
      'OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/' +
      '9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/' +
      'OB0i/1QzGjgdIv84HSL/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/0' +
      '7fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30/zgdIv84HSL/VTQYOB0i//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt' +
      '9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P84HSL/VjQYOB0i' +
      '/zgdIv/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30' +
      '//Tt9P/07fT/9O30/zgdIv84HSL/VzUWOB0i//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/' +
      '9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/OB0i/1g1FjgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84' +
      'HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv8=' },
    "CO-bottom": { label: "吊帶長褲", slot: "bottom", pixels:
      'RDoBOB0i/0RFATgdIv9FOAM4HSL/7Ggd/zgdIv9FRQM4HSL/7Ggd/zgdIv9GNwQ4HSL/7Ggd/+xoHf84HSL/RkUEOB0i/+xo' +
      'Hf/saB3/OB0i/0c3BDgdIv/saB3/7Ggd/zgdIv9HRQQ4HSL/7Ggd/+xoHf84HSL/SDcEOB0i/+xoHf/saB3/OB0i/0hFBDgd' +
      'Iv/saB3/7Ggd/zgdIv9JNQg4HSL/OB0i/zgdIv/saB3/7Ggd/+xoHf84HSL/OB0i/0lEBzgdIv84HSL/7Ggd/+xoHf84HSL/' +
      'OB0i/zgdIv9KNQg4HSL/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/OB0i/0pEBzgdIv/saB3/7Ggd/+xoHf/saB3/7Ggd/zgd' +
      'Iv9LNQg4HSL/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/OB0i/0tEBzgdIv/saB3/7Ggd/+xoHf/saB3/7Ggd/zgdIv9MNQg4' +
      'HSL/7Ggd/+xoHf84HSL/7Ggd/+xoHf/saB3/OB0i/0xEBzgdIv/saB3/7Ggd/zgdIv/saB3/7Ggd/zgdIv9NNBg4HSL/7Ggd' +
      '/+xoHf84HSL/9ejg/zgdIv//iCn/7Ggd/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/+xoHf84HSL/9ejg' +
      '/zgdIv/saB3/7Ggd/zgdIv9ONBg4HSL/7Ggd//+IKf//iCn/w66z//+IKf//iCn/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/' +
      '7Ggd/+xoHf/saB3/7Ggd/+xoHf//iCn/w66z//+IKf/saB3/7Ggd/zgdIv9PNBg4HSL/7Ggd//+IKf//iCn//4gp//+IKf//' +
      'iCn//4gp//+IKf//iCn//4gp//+IKf//iCn//4gp//+IKf//iCn//4gp//+IKf//iCn//4gp//+IKf//iCn/7Ggd/zgdIv9Q' +
      'NBg4HSL/7Ggd//+IKf//iCn//4gp//+IKf//iCn/r0Ae/69AHv+vQB7/r0Ae/69AHv+vQB7/r0Ae/69AHv+vQB7/r0Ae//+I' +
      'Kf//iCn//4gp//+IKf//iCn/7Ggd/zgdIv9RNBg4HSL/7Ggd//+IKf//iCn//4gp//+IKf+vQB7/+4Es//uBLP/7gSz/+4Es' +
      '//uBLP/7gSz/+4Es//uBLP/7gSz/+4Es/69AHv//iCn//4gp//+IKf//iCn/7Ggd/zgdIv9SNRY4HSL//4gp//+IKf//iCn/' +
      '/4gp/69AHv/7gSz/yFIk/8hSJP/IUiT/yFIk/8hSJP/IUiT/yFIk/8hSJP/7gSz/r0Ae//+IKf//iCn//4gp/+xoHf84HSL/' +
      'UzUWOB0i//+IKf//iCn//4gp//+IKf+vQB7/+4Es//uBLP/7gSz/+4Es//uBLP/7gSz/+4Es//uBLP/7gSz/+4Es/69AHv//' +
      'iCn//4gp//+IKf/saB3/OB0i/1Q1FjgdIv//iCn//4gp//+IKf//iCn/r0Ae//uBLP/7gSz/+4Es//uBLP/7gSz/+4Es//uB' +
      'LP/7gSz/+4Es//uBLP+vQB7//4gp//+IKf//iCn/7Ggd/zgdIv9VNBg4HSL/7Ggd/+xoHf/saB3//4gp//+IKf+vQB7/r0Ae' +
      '//uBLP/7gSz/+4Es//uBLP/7gSz/+4Es//uBLP/7gSz/r0Ae/69AHv//iCn//4gp/+xoHf/saB3/7Ggd/zgdIv9WNBg4HSL/' +
      '7Ggd/zgdIv/saB3/7Ggd//+IKf//iCn//4gp/69AHv+vQB7/r0Ae/69AHv+vQB7/r0Ae/69AHv+vQB7//4gp//+IKf//iCn/' +
      '/4gp/+xoHf84HSL/7Ggd/zgdIv9XNBg4HSL/OB0i//Xo4P84HSL/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/s' +
      'aB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/zgdIv/16OD/OB0i/zgdIv9YMxo4HSL/7Ggd/+xoHf/DrrP/nTsh/507' +
      'If+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/w66z/+xo' +
      'Hf/saB3/OB0i/1kzGjgdIv/saB3/7Ggd//+CJv//gib//4Im//+CJv//gib//4Im//+CJv/saB3/7Ggd/6NAIv/saB3/7Ggd' +
      '//+CJv//gib//4Im//+CJv//gib//4Im//+CJv//gib/7Ggd/+xoHf84HSL/WjMaOB0i/+xoHf/saB3//4Im//+CJv//gib/' +
      '/4Im//+CJv//gib//4Im//+CJv/saB3/o0Ai/+xoHf/saB3//4Im//+CJv//gib//4Im//+CJv//gib//4Im//+CJv/saB3/' +
      '7Ggd/zgdIv9bMhw4HSL/7Ggd/6dCIv+nQiL/p0Ii/6dCIv//gib//4Im//+CJv//gib//4Im//+CJv//gib/o0Ai/+xoHf/s' +
      'aB3/7Ggd//+CJv//gib//4Im//+CJv//gib/p0Ii/6dCIv+nQiL/p0Ii/+xoHf84HSL/XDIcOB0i/+xoHf//mkb//5pG//+a' +
      'Rv+nQiL//4Im//+CJv//gib//4Im//+CJv++TiL/7Ggd/6NAIv++TiL/vk4i/+xoHf//gib//4Im//+CJv//gib//4Im/6dC' +
      'Iv//mkb//5pG/+xoHf/saB3/OB0i/10yHDgdIv/saB3/7Ggd//+CJv//mkb/p0Ii//+CJv//gib//4Im//+CJv//gib/w0Yg' +
      '/75OIv++TiL/OB0i/+xoHf/saB3//4Im//+CJv//gib//4Im//+CJv+nQiL//4Im//+aRv//gib/7Ggd/zgdIv9eMhw4HSL/' +
      '7Ggd//+CJv//gib//5pG/6dCIv//gib//4Im//+CJv//gib/w0Yg/8NGIP/DRiD/OB0i/zgdIv/saB3/w0Yg/+xoHf//gib/' +
      '/4Im//+CJv//gib/p0Ii//+CJv//mkb//4Im/+xoHf84HSL/XzINOB0i/+xoHf//gib//4Im//+aRv+nQiL//4Im//+CJv//' +
      'gib/w0Yg/8NGIP/DRiD/OB0i/19BDTgdIv/DRiD/w0Yg/8NGIP//gib//4Im//+CJv+nQiL//4Im//+aRv//gib/7Ggd/zgd' +
      'Iv9gMg04HSL/p0Ii/6dCIv+nQiL/p0Ii//+CJv//gib//4Im/8NGIP/DRiD/w0Yg/8NGIP84HSL/YEENOB0i/8NGIP/DRiD/' +
      'w0Yg/8NGIP//gib//4Im//+CJv+nQiL/p0Ii/6dCIv+nQiL/OB0i/2EyDDgdIv/saB3//4Im//+CJv//gib//4Im//+CJv/D' +
      'RiD/w0Yg/8NGIP/DRiD/w0Yg/2FBDTgdIv/saB3/w0Yg/8NGIP/DRiD/7Ggd//+CJv//gib//4Im//+CJv//gib/7Ggd/zgd' +
      'Iv9iMgw4HSL/7Ggd//+CJv//gib//4Im//+CJv/DRiD/w0Yg/8NGIP/DRiD/w0Yg/zgdIv9iQgw4HSL/w0Yg/8NGIP/DRiD/' +
      'w0Yg/+xoHf//gib//4Im//+CJv//gib/7Ggd/zgdIv9jMgw4HSL/7Ggd//+CJv//gib//4Im/8NGIP/DRiD/w0Yg/8NGIP/D' +
      'RiD/w0Yg/zgdIv9jQgw4HSL/w0Yg/8NGIP/DRiD/w0Yg/8NGIP/saB3/7Ggd/+xoHf//gib/7Ggd/zgdIv9kMgw4HSL/7Ggd' +
      '/+xoHf/saB3/w0Yg/8NGIP/DRiD/w0Yg/8NGIP/DRiD/w0Yg/zgdIv9kQgw4HSL/w0Yg/8NGIP/DRiD/w0Yg/8NGIP/DRiD/' +
      '7Ggd/+xoHf/saB3/7Ggd/zgdIv9lMgw4HSL/7Ggd/+xoHf/DRiD/w0Yg/8NGIP/DRiD/w0Yg/8NGIP/DRiD/w0Yg/zgdIv9l' +
      'Qgw4HSL/w0Yg/8NGIP/DRiD/w0Yg/8NGIP/DRiD/w0Yg/+xoHf/saB3/7Ggd/zgdIv9mMQ04HSL/7Ggd/+xoHf/DRiD/w0Yg' +
      '//WHQv/1h0L/9YdC/8NGIP/DRiD/w0Yg/8NGIP84HSL/ZkINOB0i/8NGIP/DRiD/w0Yg/8NGIP/1h0L/9YdC//WHQv/DRiD/' +
      '7Ggd/+xoHf/saB3/OB0i/2cxDTgdIv/saB3/w0Yg//WHQv/1h0L/w0Yg/8NGIP/DRiD/9YdC//WHQv/DRiD/w0Yg/zgdIv9n' +
      'Qg04HSL/w0Yg/8NGIP/1h0L/9YdC/8NGIP/DRiD/w0Yg//WHQv/1h0L/w0Yg/+xoHf84HSL/aDENOB0i/+xoHf/saB3/w0Yg' +
      '/+xoHf/saB3/7Ggd/+xoHf/saB3/w0Yg/+xoHf/saB3/OB0i/2hCDTgdIv/saB3/7Ggd/8NGIP/saB3/7Ggd/+xoHf/saB3/' +
      '7Ggd/8NGIP/saB3/7Ggd/zgdIv9pMgs4HSL/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/OB0i/2lDCzgd' +
      'Iv/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/zgdIv84HSL/ajMJOB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i' +
      '/zgdIv84HSL/akQJOB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/' },
    "CO-neck": { label: "橘色紫色格紋圍巾", slot: "neck", pixels:
      'QTgBOB0i/0FIATgdIv9CNRU4HSL/OB0i/+luL/9rPoD/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i' +
      '/zgdIv84HSL/OB0i/zgdIv84HSL/5Xc2/zgdIv9DNBg4HSL/az6A/2s+gP/pbi//6W4v/+luL/9rPoD/az6A/2s+gP9rPoD/' +
      '6XAx/+lwMf/pcDH/6XAx/2s+gP9rPoD/az6A/2s+gP/ldzb/5Xc2/+V3Nv/ldzb/az6A/zgdIv9EMxk4HSL/az6A//uoUP/7' +
      'qFD/6W4v/+luL/9rPoD/sISx/7CEsf9rPoD/az6A/+lwMf/pcDH/6XAx/+lwMf9rPoD/sISx/7CEsf9rPoD/az6A/+V3Nv/l' +
      'dzb/+6hQ//uoUP84HSL/RTMaOB0i/2s+gP84K2P/6W4v//uoUP/7qFD/+6hQ//uoUP/7qFD/az6A/2s+gP/pcDH/6XAx/+lw' +
      'Mf/pcDH/az6A/2s+gP9rPoD/az6A//uoUP/7qFD/+6hQ/+V3Nv/ldzb/OCtj/zgdIv9GMxo4HSL/az6A/zgrY//pbi//6W4v' +
      '/+luL/84K2P/az6A/2s+gP/7qFD/+6hQ//uoUP/7qFD/+6hQ//uoUP/7qFD/+6hQ//uoUP/7qFD/az6A/2s+gP/ldzb/5Xc2' +
      '/+V3Nv/ldzb/OB0i/0czGzgdIv84K2P//5pD/+luL//pbi//OCtj/zgrY/84K2P/OCtj/zgrY/84K2P/6XAx/+lwMf/pcDH/' +
      '6XAx/zgrY/84K2P/OCtj/zgrY/+whLH/OCtj/+V3Nv/ldzb/5Xc2//+aQ/84K2P/OB0i/0g0GTgdIv/pbi///5pD//+aQ/84' +
      'K2P/OCtj/zgrY/84K2P/OCtj/zgrY//pcDH/6XAx/+lwMf/pcDH/OCtj/zgrY/84K2P/OCtj/zgrY/84K2P/5Xc2//+aQ///' +
      'mkP/5Xc2/zgdIv9JNRc4HSL/OB0i/+luL///mkP//5pD//+aQ///mkP/OCtj/zgrY//pcDH/6XAx/+lwMf/pcDH/OCtj/zgr' +
      'Y/84K2P/OCtj//+aQ///mkP//5pD/zgdIv84HSL/OB0i/0o3FTgdIv84HSL/az6A/2s+gP9rPoD//5pD//+aQ///mkP//5pD' +
      '//+aQ///mkP//5pD//+aQ///mkP//5pD/2s+gP84HSL/OB0i/zgdIv/edkf/OB0i/0s5EzgdIv84HSL/OB0i/zgdIv9rPoD/' +
      'az6A/+lwMf/pcDH/6XAx/+lwMf84HSL/OB0i/zgdIv84HSL/OB0i/+RuNf/CgZD/a0F+/zgdIv9MPQ84HSL/OB0i/zgdIv84' +
      'HSL/OB0i/zgdIv9rQX7/a0F+/2tBfv/kbjX/5G41/+RuNf/CgZD/a0F+/zgdIv9NQgs4HSL/a0F+/2tBfv9rQX7/a0F+/+Ru' +
      'Nf/kbjX/woGQ/2tBfv9rQX7/OB0i/05CCzgdIv9rQX7//ZtR/2tBfv9rQX7/5G41//2bUf/9m1H//ZtR/2tBfv84HSL/T0IL' +
      'OB0i/2tBfv9rQX7//ZtR//2bUf/9m1H/5G41/+RuNf/CgZD/a0F+/zgdIv9QQwo4HSL/a0F+/2tBfv9rQX7/5G41/+RuNf/k' +
      'bjX/woGQ/2tBfv84HSL/UUMKOB0i/5xcoP9rQX7/a0F+/2tBfv/kbjX/nFyg/5xcoP+cXKD/OB0i/1JDCjgdIv9rQX7/nFyg' +
      '/5xcoP+cXKD/nFyg/+RuNf/CgZD/a0F+/zgdIv9TQwo4HSL/a0F+/zgdIv9rQX7/OB0i/+RuNf84HSL/woGQ/zgdIv84HSL/' +
      'VEMKOB0i/zgdIv/BfKr/a0F+/8F8qv9rQX7/wXyq/2tBfv/BfKr/OB0i/1VECDgdIv/BfKr/a0F+/8F8qv9rQX7/wXyq/2tB' +
      'fv/BfKr/VkQIOB0i/8F8qv84HSL/wXyq/zgdIv/BfKr/OB0i/8F8qv9XRQE4HSL/V0cBOB0i/1dJATgdIv9XSwE4HSL/' },
    "CO-shoes": { label: "高筒帆布鞋", slot: "shoes", pixels:
      'ZDMJOB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/ZEQJOB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgd' +
      'Iv84HSL/ZTIKOB0i/2pFO/9qRTv/akU7/2pFO/9qRTv/akU7/2pFO/9qRTv/OB0i/2VECjgdIv9qRTv/akU7/2pFO/9qRTv/' +
      'akU7/2pFO/9qRTv/akU7/zgdIv9mMgs4HSL/mGlX//nu5//57uf/TzMu/08zLv/57uf/+e7n/2pFO/9qRTv/OB0i/2ZDCzgd' +
      'Iv9qRTv/akU7//nu5//57uf/TzMu/08zLv/57uf/+e7n/5hpV/84HSL/ZzILOB0i/5hpV/9qRTv/TzMu//nu5//57uf/TzMu' +
      '/08zLv9qRTv/akU7/zgdIv9nQws4HSL/akU7/2pFO/9PMy7/TzMu//nu5//57uf/TzMu/2pFO/+YaVf/OB0i/2gyCzgdIv+Y' +
      'aVf/+e7n//nu5/9PMy7/TzMu//nu5//57uf/akU7/2pFO/84HSL/aEMLOB0i/2pFO/9qRTv/+e7n//nu5/9PMy7/TzMu//nu' +
      '5//57uf/mGlX/zgdIv9pMgs4HSL/mGlX/08zLv9PMy7/+e7n//nu5/9PMy7/TzMu/08zLv9qRTv/OB0i/2lDCzgdIv9qRTv/' +
      'TzMu/08zLv9PMy7/+e7n//nu5/9PMy7/TzMu/5hpV/84HSL/ajILmGlX/2pFO//57uf/+e7n/08zLv9PMy7/+e7n//nu5/9P' +
      'My7/akU7/zgdIv9qQws4HSL/akU7/08zLv/57uf/+e7n/08zLv9PMy7/+e7n//nu5/9qRTv/mGlX/2sxDDgdIv+YaVf/akU7' +
      '/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/2pFO/9qRTv/OB0i/2tDDDgdIv9qRTv/akU7/08zLv9PMy7/TzMu/08zLv9PMy7/' +
      'TzMu/2pFO/+YaVf/OB0i/2wwDjgdIv9qRTv/akU7/2pFO//37fH/9+3x//ft8f/37fH/9+3x//ft8f9qRTv/akU7/2pFO/84' +
      'HSL/bEIOOB0i/2pFO/9qRTv/akU7//ft8f/37fH/9+3x//ft8f/37fH/9+3x/2pFO/9qRTv/akU7/zgdIv9tMA44HSL/akU7' +
      '//ft8f/37fH/9+3x//ft8f/37fH/9+3x//ft8f/37fH/9+3x//ft8f9qRTv/OB0i/21CDjgdIv9qRTv/9+3x//ft8f/37fH/' +
      '9+3x//ft8f/37fH/9+3x//ft8f/37fH/9+3x/2pFO/84HSL/bjAOOB0i/2pFO//37fH/9+3x//ft8f/37fH/9+3x//ft8f/3' +
      '7fH/9+3x//ft8f/37fH/akU7/zgdIv9uQg44HSL/akU7//ft8f/37fH/9+3x//ft8f/37fH/9+3x//ft8f/37fH/9+3x//ft' +
      '8f9qRTv/OB0i/28wDjgdIv/37PP/9+zz//fs8//37PP/9+zz//fs8//37PP/9+zz//fs8//37PP/9+zz//fs8/84HSL/b0IO' +
      'OB0i//fs8//37PP/9+zz//fs8//37PP/9+zz//fs8//37PP/9+zz//fs8//37PP/9+zz/zgdIv9wMA44HSL/akU7/7qtu/+6' +
      'rbv/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/9qRTv/OB0i/3BCDjgdIv9qRTv/uq27/7qtu/+6rbv/uq27/7qt' +
      'u/+6rbv/uq27/7qtu/+6rbv/uq27/2pFO/84HSL/cTANOB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i' +
      '/zgdIv84HSL/OB0i/3FDDTgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv84HSL/OB0i/zgdIv8=' },
    "SP-skin": { label: "專家膚色", slot: "skin", pixels:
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
      '/w0FCP/6xq7/+8y1//vLtf/8zrf/+dHA/xwJEf8NAwf/TjEeEwYM//fOuP/8y7T/+8u1//zMtv/6zLP/FgUN/wwBBP/k19v/' +
      '8ePm//Di5f/z5Of/8eTm//Lk5v/z5Of/8uTn//Lk5//z5ef/8+Xo//Lk5//y5Of/kIKJ/xkIEP/dlYH/+8qz//vLtP/7y7T/' +
      '+8y1//rHrP8XBw7/TzAgFAgM/xYHDv/7ybL/+8y1//zNtf/8zLT/+8ix/xcGDf8BAQH/18fO/9nL0f/x4+b/8uTm//Hk5f/x' +
      '4+b/8uTm//Hk5v/y5eb/8uTm//Hj5f/n2d3/2MjQ/5qKk/8TBgz/EwoM//zMtP/7zbX/+8y0//vLtP/6y7T/GAgP/wAAAP9Q' +
      'MCAcChL/+tG+//zNtv/7y7X/+8y1//zOuP/dm4f/GAcN/wsBA//p2d7/2MfO/9fJ0P/u4OP/8uPm//Hj5f/y4+b/8ePl//Lk' +
      '5v/z5ej/4tHV/9jGzv/YyM//6dre/x8ZHP8cChP/87mh//vLs//9zLT//Mu0//vNtv/6yLP/GAgP/1EvIgwECP8TDQz//Mmz' +
      '//vMtf/8zbX/+sqz//vIsv8VCQz/EwYM/wIBAv/t3+T/8ufp/9zN0//h0tf/39LX//Dj5f/x4uT/8uPm//Hj5f/cztP/39LX' +
      '/+7i4v/v4OL/69rg/yIcHv8WBw7/wn9r//zLsv/8y7T/+820//rKs//6yrX/DwwK/wsDB/9SLiQTCA7/BwIF//zIsP/8zLX/' +
      '/Mu0//3KtP/7y7T/67mm/xoJEf8bCRD/z73E/9nM0f/m1Nj/6dzf//Di5f/w4uX/8OLk//Lk5f/x4+b/8eTl//Hj5f/x4+X/' +
      '5tjd/+jc3//Yys//Hxgc/xgHDv8UBw3/88Ks//vKs//7y7P//Mu0//vLtP/6yLH/FAUM/xMIDv9TLSYTCA7/FxAQ//zLs//7' +
      'zLP//M21//zLtP/7zbb/3ZqF/wsCCP8VBw7/CwoK//Hi5f/z5+r/8ODj//Ll6P/bzNP/2MjQ/9jJ0P/YyM//2MjP/9jJz//Z' +
      'ydD/2szR/+7e4f/w4uT/8+fq//Hk5/8UCA3/FAcN/zIhHv/emYX//My0//zMtP/7y7X//Mu1//vKtP8VDw7/EwgO/1QtJhMI' +
      'Dv/8zLP//My2//3Mtf/7zLT//Mu0//vLtP+6a13/GwgQ/xYGDf8YCQ7/4NTa//Dg5P/x5Ob/8+fp//Hj5v/x4+b/8+Xn//Lk' +
      '5//y5Of/8ePm//Lk5v/x4+X/8eXn//Ll5//x4uX/49vf/xMHDP8UBg3/HAwU/8l7a//8yrP/+8u0//vMtP/8zbX/+8u0//3L' +
      'tP8ZBw//VS0mFggO//zLtP/7y7T//M21//rLsv/8zbb/+824//vLtf8OBgn/EwYM/x0JEf9pWGH/alti/+bb3v/l1Nn/793g' +
      '//Dh5P/x5Ob/8OLl//Di5f/w4eT/8eLl/+/f4v/i1tr/5NTX/2tdZP9kVVz/HAoS/xYHDv8mHhv/+sy2//zNtv/8zbX//M21' +
      '//vMtf/8y7T/+8y1/xcHDv9WLSYTCA7/+8qy//zNtf/8zLP//My1//vOuP/7zrf//My0/w8FCf8UBw3/ppKb/8W2vf/HuMD/' +
      'a15m/2JTW/9kVV3/Z1lf/2NUXP9lV17/Zlhf/2ZXX/9jVFr/ZVZd/19RWP9bTlT/xLW8/8CwuP+ik5v/GQkP/yUdGv/8y7T/' +
      '+9C6//vPuP/8zbb/+8y0//zMtv/7y7X/EgUL/1ctJhkJEf/8zbX/+8u0//zLs//7ybH/wXRp//7Yw//7x63/FQkO/xkJD/+e' +
      'i5X/o5Oc/8e5wP/Ftbz/xre+/8a2vv/Ftb3/xra9/8W1vP/Ftr3/xra+/8a2vf/FtLz/xLO7/8W2vf/Csrr/nIyX/52PmP8U' +
      'Bg3/JR4b//vJsf/8zbj/wnpu//zLtP/8zLT/+8u0//rKtP8bBxH/WC0mGgoS//fLtf/7zLX//Muz//zLtP/7zLj/u2hc/2NT' +
      'Tf8PBgr/FQgO/8i6wf/HuL7/w7K5/8a2vv/Ht77/xri+/8e3vv/Gtr3/x7e+/8e3vf/Gtr3/xbS8/8W2vf/Gtr3/xbW9/8S0' +
      'vP/HusD/wrK6/xAFC/8XDhH/YE5G/75uYf/8y7T/+8uz//vLtP/8y7T/9dHA/xEGC/9ZLSYTBQz/FwsP//fUw//8zLP//c22' +
      '//vIsf/6ybP/GwcQ/xgID/+cjpb/xLa9/8a0u//Ht77/xra9/8a1vf/Ht77/x7i//8a2vf/HuL7/yLnA/8a2vv/HuMD/x7a+' +
      '/8e1vf/Gtr3/xbS8/8S1vf/Ftr7/xLW8/xcIDv8bCRH//My3//zKsv/8zbb/+smy//TTwv8MBwf/HAoR/1ouJBIGC/8QAgn/' +
      '99LA//bKtf/3zrv/7ruj/xUHDf8VBw3/w7K5/8S1vP/Gtr3/xrW8/8a2vf/Ftr3/x7e9/8O0u//JusD/yLi9/8e3vf/Ku8H/' +
      'wK+2/8e4wP/Gtbz/xrW8/8W1vP/FtLz/xrW9/8e4wP8UBwz/GgkQ//fNtv/30L7/9su2//fNuv8iChP/EAQK/1svIhsIEf8S' +
      'BQv/FQcN/xUHDf8UBg3/EwYM/xYHDv/Ds7z/w7O6/8W1vP/Gtbz/xbS8/8a0vf/Ftb3/vay0/xsOEv8WCA7/FAYM/xMHC//I' +
      'uL7/xbS7/8W1vf/FtLv/xbS8/8W0vP/Gtr3/yLjA/xYHDf8VBw7/FAcN/xYHDf8UBQz/FAcN/xsIEP9cNRYZCBD/xba8/8Ky' +
      'uv/Ds7r/xbW8/8W0vP/FtLz/xba9/8Ozu/8QBQr/GQgP/xsJEf8WCA7/wa+3/8S1vP/Ftbv/xbS8/8W0vP/Es7v/xbW9/8W2' +
      'vv8XBw7/XTULFQcN/76wtv+5qbD/vK2z/76wtv+9rbX/vK20/7uss//Asrb/FQcO/xMFC/9dQQoWCA7/vK20/7qrsf+7rLP/' +
      'wLC2/76utf+9rbT/wLC3/7yttP8RBQv/XjUKCwMG/5B4ef+Se3r/kXp5/5J7ev+XfHv/kXl4/5J4eP+gh4j/FQcN/15BChMH' +
      'DP+XgID/jXV2/5B5d/+Senj/kHh3/5B5ef+Rd3f/kXp7/xUGDf9fNQoJBAf//Mmx//vMtP/9zLX/+8qz//zLtf/8y7X//My2' +
      '//7Tvf8UBw3/X0EKFQYN//XPuP/9zLX//Mu0//zMtf/7y7P/+8y0//zLtf/7ybL/FQYM/2A0CxUHDv8aBRD/+8y0//vMtP/7' +
      'zLP/+8y1//vLtP/6y7X/+8u1//3WwP8UBgz/YEELEwcM//jbxf/8y7P/+sqz//zLtP/7y7P/+8uz//zMtf/8zLf/GwYP/xYH' +
      'Df9hMwwSBgv/DwQK/wYEBP/7y7X//Mu0//vLtP/8zLT/+8u1//zMtv/8y7T//9jE/xYHDf9hQQwWCA//9M65//vLs//7zLT/' +
      '+8uy//vLs//7zLT//My1//vLtP8KAwb/GQgR/xYID/9iMwwXCA3/GQ0O//vMtP/7y7T/+sux//vMtP/7zLT/+su1//zMtf/0' +
      'x7L/45aD/xQGDP9iQQwTBg3/356K//fGsP/6yrL//Mu0//zMtP/7yrL/+8uz//vMt//7yrL/GgsR/xYHDv9jMwwUBgz/HhIS' +
      '//vJsf/7y7H/+8u0//vNtP/6y7P/+8y1//3Puf+1kIL/GggQ/xoJEf9jQQwbCBL/FwgO/72ekP/6y7X/+8uz//vLtP/7zLP/' +
      '/c21//zMtP/7y7T/HQsT/xUGDf9kMwsVBw3/Gg4P//vLs//8zLP/+8y0//vLs//8zbX//M23//vNtf+3k4b/FQYN/2RCCxUG' +
      'Df+4m4z//Mu0//zKs//8y7P//My0//vMtP/7zLb//My1/xsJEP8VBw3/ZTMLFAYM/xkODv/8zLT/+sq0//vMtf/7zLT/+820' +
      '//zNtv/7zbX/t5GD/xUGDf9lQgsVBw3/waSW//vKsv/7y7T//My1//zMtP/8zLT//My1//vMtP8bCxH/FQcO/2YzCxUHDf8b' +
      'DhD/+8qz//rLs//7zbX//M22//vNtf/7zbX//My2/7aRhP8UBg3/ZkILFgYN/8Kklf/8y7P/+8u0//zLtP/8zLX/+8y1//vM' +
      's//7y7X/HQwT/xUHDv9nMwsVBw3/Gg0P//vMtf/8zbb/+822//zNtf/8zbX//M22//vLtP+5lIb/FQYN/2dCCxYHDv/Eppf/' +
      '+8u0//zMtf/8zLT//My0//zMtf/7zbf/+822/xgKEf8VBw3/aDMLEwYM/x0PEv/GeGr/+8my//zNtv/7zbX/+822//vMtv/5' +
      'z7j/h2VY/xMFDP9oQgsUBgz/b09A//zTvf/7yrP/+8uz//vNtf/8zbb/+8u1/8JvYP8gDBT/EgYM/2kyCxoIEv8AAAD//ti+' +
      '//7axf/7zLf/+8u1//vMs//7zLX/+823/4drYv8WBw3/aUMLFwcO/4BlXv/7zLX/+8u0//zLs//8zbb//M64///bx//+1bv/' +
      'AAAA/xsJEv9qMQ0OBQr/AAAA//rOuf/7ybL//My0//zLtf/7y7X//My3//vMtv/7y7X/+cq2/xoLEf8VCA7/akINFAcM/xQL' +
      'Dv/70rj//Mu0//vLs//8y7T/+8u1//3Mtf/8y7T//Muz//XOvf8AAAD/EQUL/2swDhcHDv8AAAD/99G9//zNtv/8y7X//My0' +
      '//rLtP/8zLX/+8y1//vMtf/8zLb//Mu1/xwMEv8WBw3/a0IOFgcO/x0LEv/8yrL//Mu0//zLs//7y7T/+8u0//zMtf/7zLX/' +
      '/cu1//zMtf/1z73/EAcL/xUHDv9sMA4WBw7/AAAA//zLtP/8zLb//Mu1//vMtf/7zLT//M21//zNtP/7zLb/+8y1//vOuf8f' +
      'DBX/FwgO/2xCDhYHDv8hDBT/+822//vLtP/7y7P/+8q0//zMtP/7zLX/+8u0//zLtf/8zLX/+8mx/w0FCf8VCA3/bTAOFAcN' +
      '/wAAAP/8zrf/+8y2//zNt//7zLb/+8y1//vMtf/7zbj//M64//zNt//7yLD/GAoQ/xYIDv9tQg4XCA7/Gw0S//vMtv/8zbf/' +
      '+821//vLtP/7zLT/+8y1//zMtv/8zLX//My2//vLtP8VCQ7/FQcN/24xDAAAAP8VCA7/FQcO/xUGDv8UBw3/FQYO/xQGDf8V' +
      'Bg3/FAYM/xgID/8RBQr/GAcP/25DDBgID/8SBQv/FQcO/xQGDf8UBg3/FQYO/xUGDP8UBg3/FAYN/xUGDv8VBw3/EgUL/28x' +
      'DAAAAP8aDA//GQoP/xkLDv8ZCw3/GQoO/xsJD/8ZCg7/GQoP/xYJDv8cChD/GQoO/29DDBcID/8aCw7/GQgO/xkLD/8ZDBD/' +
      'GQwO/xkKEP8XCw//GAsR/xgKDv8YCw3/GQsQ/w==' },
    "SP-hair": { label: "低馬尾", slot: "hair", pixels:
      'FT4IMCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8WOxAwISH/MCEh/zAhIf8wISH/pXVY/6V1WP+ldVj/pXVY/6V1' +
      'WP+ldVj/pXVY/zAhIf8wISH/MCEh/zAhIf8wISH/FzcWMCEh/zAhIf8wISH/MCEh/zAhIf+ldVj/pXVY/6V1WP+ldVj/pXVY' +
      '/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/MCEh/xg2GTAhIf8wISH/pXVY/6V1WP+ldVj/' +
      'pXVY/6V1WP+ldVj/pXVY/6V1WP+2hGb/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/' +
      'MCEh/zAhIf8ZNBwwISH/MCEh/zAhIf+ldVj/pXVY/6V1WP+ldVj/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2' +
      'hGb/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/GjMfMCEh/zAhIf+ldVj/pXVY/6V1' +
      'WP+ldVj/toRm/7aEZv+2hGb/kGJL/5BiS/+QYkv/kGJL/5BiS/+QYkv/toRm/7aEZv+2hGb/pXVY/6V1WP+ldVj/pXVY/7mH' +
      'af+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/MCEh/xsxIjAhIf8wISH/MCEh/6V1WP+ldVj/pXVY/7aEZv+2hGb/toRm' +
      '/5BiS/+QYkv/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/kGJL/5BiS/+2hGb/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/uYdp' +
      '/6V1WP+ldVj/pXVY/6V1WP+ldVj/MCEh/zAhIf8cMCQwISH/MCEh/6V1WP+ldVj/pXVY/6V1WP+2hGb/toRm/5BiS/+QYkv/' +
      'toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/5BiS/+5h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/' +
      'uYdp/7mHaf+ldVj/pXVY/6V1WP+ldVj/MCEh/zAhIf8dLyUwISH/MCEh/6V1WP+ldVj/pXVY/7aEZv+2hGb/kGJL/5BiS/+2' +
      'hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+QYkv/uYdp/7mHaf+5h2n/uYdp/7mHaf+5' +
      'h2n/uYdp/7mHaf+5h2n/uYdp/6V1WP+ldVj/pXVY/6V1WP8wISH/Hi8mMCEh/6V1WP+ldVj/pXVY/7aEZv+QYkv/kGJL/7aE' +
      'Zv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+QYUn/kGFJ/5BhSf+QYUn/kGJL/7mHaf+5h2n/uYdp/7mH' +
      'af+5h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/pXVY/6V1WP+ldVj/MCEh/zAhIf8fLigwISH/pXVY/6V1WP+ldVj/toRm' +
      '/5BiS/+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/kGFJ/5BhSf+2hGb/toRm/6V1WP+TY0r/kGJL' +
      '/5NjSv+5h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/uYdp/6V1WP+ldVj/pXVY/zAhIf8wISH/IC0p' +
      'MCEh/6V1WP+ldVj/pXVY/7aEZv/Xp4r/16eK/9eniv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/5BhSf+2hGb/' +
      'toRm/6V1WP+ldVj/pXVY/5NjSv+TY0r/kGJL/5NjSv+TY0r/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/' +
      'uYdp/6V1WP+ldVj/pXVY/zAhIf8hLSowISH/pXVY/6V1WP+2hGb/16eK/9eniv/Xp4r/16eK/7aEZv+2hGb/toRm/7aEZv+2' +
      'hGb/toRm/7aEZv+QYUn/toRm/7aEZv+ldVj/pXVY/6V1WP+TY0r/k2NK/5NjSv+TY0r/kGJL/5NjSv+TY0r/k2NK/7mHaf+5' +
      'h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+5h2n/pXVY/6V1WP+ldVj/MCEh/zAhIf8iLCswISH/pXVY/6V1WP+2hGb/16eK/9en' +
      'iv/Xp4r/16eK/9eniv+2hGb/toRm/9upiv/bqYr/toRm/7aEZv+QYUn/toRm/7aEZv+ldVj/pXVY/6V1WP+ldVj/k2NK/5Nj' +
      'Sv+TY0r/k2NK/5NjSv+QYkv/kGJL/5NjSv+TY0r/k2NK/7mHaf+5h2n/uYdp/7mHaf+5h2n/uYdp/7mHaf+ldVj/pXVY/6V1' +
      'WP8wISH/IywrMCEh/6V1WP+ldVj/toRm/9eniv/Xp4r/16eK/9eniv+2hGb/toRm/9upiv/bqYr/26mK/9upiv/bqYr/toRm' +
      '/7aEZv/grpD/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/5NjSv+TY0r/k2NK/5NjSv+QYkv/kGJL/5NjSv+TY0r/uYdp' +
      '/7mHaf/grpD/uYdp/7mHaf+5h2n/pXVY/6V1WP+ldVj/MCEh/yQrLTAhIf+ldVj/pXVY/7aEZv+QYkv/16eK/9eniv/Xp4r/' +
      '16eK/7aEZv+2hGb/26mK/9upiv/bqYr/26mK/9upiv+2hGb/4K6Q/+CukP+ldVj/pXVY/6V1WP+ldVj/pXVY/zAhIf8wISH/' +
      'MCEh/5NjSv+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+FWUL/4K6Q/+CukP/grpD/uYdp/7mHaf+5h2n/pXVY/6V1WP+ldVj/' +
      'MCEh/yUrGDAhIf+ldVj/pXVY/7aEZv+2hGb/toRm/7aEZv+2hGb/jF1F/7aEZv+2hGb/toRm/9upiv/bqYr/toRm/7aEZv+l' +
      'dVj/4K6Q/6V1WP+ldVj/pXVY/6V1WP+ldVj/MCEh/yVGEjAhIf+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+FWUL/uYdp/+Cu' +
      'kP+5h2n/uYdp/7mHaf+5h2n/pXVY/6V1WP+ldVj/MCEh/yYrFzAhIf+ldVj/toRm/7aEZv+2hGb/toRm/7aEZv+MXUX/toRm' +
      '/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/JkcRMCEh/5NjSv+TY0r/' +
      'k2NK/5NjSv+TY0r/k2NK/4VZQv+5h2n/uYdp/7mHaf+5h2n/uYdp/5NjSv+ldVj/pXVY/zAhIf8nKhgwISH/pXVY/6V1WP+2' +
      'hGb/toRm/7aEZv+2hGb/jF1F/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/i15H/6V1WP+ldVj/pXVY/6V1WP+l' +
      'dVj/pXVY/zAhIf8nRxEwISH/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/hVlC/5NjSv+5h2n/uYdp/7mHaf+5h2n/uYdp/6V1' +
      'WP+ldVj/MCEh/ygqFzAhIf+ldVj/pXVY/7aEZv+2hGb/toRm/4xdRf+2hGb/toRm/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm' +
      '/4teR/+LXkf/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/KEgRMCEh/5NjSv+TY0r/k2NK/5NjSv+TY0r/hVlC/5NjSv+TY0r/' +
      'uYdp/7mHaf+5h2n/uYdp/5NjSv+ldVj/pXVY/zAhIf8pKhYwISH/pXVY/6V1WP+2hGb/toRm/7aEZv+MXUX/toRm/7aEZv+2' +
      'hGb/toRm/7aEZv+2hGb/i15H/4teR/+LXkf/i15H/4teR/+ldVj/pXVY/6V1WP+ldVj/KUgRMCEh/5NjSv+TY0r/k2NK/5Nj' +
      'Sv+TY0r/k2NK/4VZQv+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/pXVY/zAhIf8qKhYwISH/pXVY/7aEZv+2hGb/toRm' +
      '/4xdRf+2hGb/toRm/7aEZv+2hGb/toRm/4teR/+LXkf/i15H/4teR/+LXkf/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/KkgR' +
      'MCEh/6V1WP+TY0r/k2NK/5NjSv+TY0r/k2NK/4VZQv+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/pXVY/zAhIf8rKRYw' +
      'ISH/pXVY/6V1WP+2hGb/toRm/7aEZv+MXUX/toRm/7aEZv+2hGb/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/MCEh/6V1WP+l' +
      'dVj/pXVY/6V1WP+ldVj/K0kQMCEh/5NjSv+TY0r/k2NK/5NjSv+TY0r/k2NK/4VZQv+TY0r/k2NK/5NjSv+TY0r/k2NK/5Nj' +
      'Sv+TY0r/MCEh/ywpEDAhIf+ldVj/pXVY/7aEZv+2hGb/toRm/7aEZv+2hGb/toRm/4teR/+LXkf/i15H/4teR/+LXkf/i15H' +
      '/zAhIf8sOgUwISH/pXVY/6V1WP+ldVj/MCEh/yxJEDAhIf+ldVj/k2NK/5NjSv+TY0r/k2NK/5NjSv+FWUL/k2NK/5NjSv+T' +
      'Y0r/k2NK/5NjSv+TY0r/k2NK/zAhIf8tKQ8wISH/pXVY/6V1WP+2hGb/toRm/7aEZv+2hGb/pXVY/4teR/+LXkf/i15H/4te' +
      'R/+LXkf/i15H/zAhIf8tOgUwISH/pXVY/6V1WP+ldVj/MCEh/y1KDzAhIf+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+FWUL/' +
      'k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/MCEh/y4pDjAhIf+ldVj/toRm/7aEZv+2hGb/toRm/4teR/+LXkf/i15H/4teR/+L' +
      'Xkf/i15H/4teR/8wISH/LjoEMCEh/6V1WP+ldVj/MCEh/y5KDzAhIf+ldVj/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/hVlC' +
      '/5NjSv+TY0r/k2NK/5NjSv+TY0r/MCEh/y8pDTAhIf+ldVj/toRm/7aEZv+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/' +
      'i15H/zAhIf8vOwOldVj/pXVY/zAhIf8vSw4wISH/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/hVlC/5NjSv+TY0r/k2NK/5Nj' +
      'Sv+TY0r/MCEh/zApDDAhIf+ldVj/toRm/4teR/+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/MCEh/zA7A6V1WP8wISH/' +
      'MCEh/zBLDjAhIf+ldVj/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/hVlC/5NjSv+TY0r/k2NK/5NjSv8wISH/MSkLMCEh/4te' +
      'R/+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/zAhIf8xOwEwISH/MUwNMCEh/5NjSv+TY0r/k2NK/5NjSv+TY0r/' +
      'k2NK/5NjSv+FWUL/k2NK/5NjSv8wISH/MCEh/zIpCjAhIf+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/zAhIf8y' +
      'TQswISH/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/k2NK/4VZQv+TY0r/MCEh/zMpCjAhIf+LXkf/i15H/4teR/+LXkf/i15H' +
      '/4teR/+LXkf/i15H/zAhIf8zTQswISH/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv8wISH/MCEh/zQpCYteR/+L' +
      'Xkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/MCEh/zROCTAhIf+TY0r/k2NK/5NjSv+TY0r/k2NK/5NjSv+TY0r/MCEh/zUo' +
      'CjAhIf+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/zAhIf81TgkwISH/k2NK/5NjSv+TY0r/k2NK/5NjSv8wISH/' +
      'MCEh/zAhIf82KAowISH/MCEh/4teR/8wISH/MCEh/zAhIf+LXkf/wo9x/4teR/8wISH/Nk4HMCEh/5NjSv+TY0r/uYdr/5Nj' +
      'Sv+TY0r/MCEh/zcqATAhIf83LQUwISH/i15H/8KPcf+LXkf/MCEh/zdOBjAhIf+TY0r/k2NK/7mHa/+TY0r/MCEh/zgtBTAh' +
      'If+LXkf/wo9x/4teR/8wISH/OE0HMCEh/6V1WP+TY0r/k2NK/7mHa/+TY0r/MCEh/zktBTAhIf+LXkf/wo9x/4teR/8wISH/' +
      'OU0GMCEh/6V1WP+TY0r/uYdr/5NjSv8wISH/Oi0FMCEh/4teR//Cj3H/i15H/zAhIf86TQYwISH/pXVY/5NjSv+5h2v/k2NK' +
      '/zAhIf87LQUwISH/i15H/8KPcf+LXkf/MCEh/ztNBjAhIf+ldVj/k2NK/7mHa/+TY0r/MCEh/zwtBTAhIf+LXkf/wo9x/4te' +
      'R/8wISH/PE0FMCEh/6V1WP+TY0r/uYdr/zAhIf89LQYwISH/i15H/8KPcf+LXkf/i15H/zAhIf89TQUwISH/pXVY/7mHa/+T' +
      'Y0r/MCEh/z4tBjAhIf+LXkf/i15H/8KPcf+LXkf/MCEh/z5NBTAhIf+TY0r/uYdr/5NjSv8wISH/Py4FMCEh/4teR//Cj3H/' +
      'i15H/zAhIf8/TQWldVj/k2NK/7mHa/+TY0r/MCEh/0AuBTAhIf+LXkf/wo9x/4teR/8wISH/QEwFMCEh/6V1WP+TY0r/k2NK' +
      '/zAhIf9BLgYwISH/i15H/4teR/+LXkf/i15H/zAhIf9BTAUwISH/MCEh/5NjSv+TY0r/MCEh/0IvBTAhIf+LXkf/i15H/4te' +
      'R/8wISH/Qk0EMCEh/5NjSv+ldVj/MCEh/0MwATAhIf9DTgEwISH/',
      back:
      'JzgOMCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8oNhIwISH/MCEh/3dQ' +
      'Pf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/MCEh/zAhIf8pNBYwISH/MCEh' +
      '/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9' +
      '/zAhIf8wISH/KjIZMCEh/zAhIf8wISH/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/' +
      'd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/MCEh/yswHTAhIf8wISH/MCEh/3dQPf93UD3/d1A9/3dQPf93' +
      'UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93' +
      'UD3/d1A9/zAhIf8wISH/LDAfMCEh/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQ' +
      'Pf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf8wISH/MCEh/y0v' +
      'ITAhIf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9' +
      '/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/MCEh/y4vIjAhIf93UD3/' +
      'd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/' +
      'd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/zAhIf8vLiUwISH/d1A9/3dQPf93' +
      'UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93' +
      'UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/zAhIf8wISH/MC4mMCEh/3dQ' +
      'Pf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQ' +
      'Pf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/MCEh/zAh' +
      'If8xLScwISH/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9' +
      '/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9' +
      '/3dQPf93UD3/d1A9/zAhIf8yLSgwISH/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/' +
      'd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/' +
      'd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/zAhIf8wISH/My0oMCEh/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93' +
      'UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93' +
      'UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/MCEh/zQtKDAhIf93UD3/d1A9/3dQ' +
      'Pf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQ' +
      'Pf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/zAh' +
      'If81LCowISH/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9' +
      '/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9' +
      '/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/zAhIf82LCowISH/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/' +
      'd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/' +
      'd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/zAhIf83LCowISH/d1A9/3dQPf93' +
      'UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93' +
      'UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93' +
      'UD3/d1A9/zAhIf84LCowISH/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQ' +
      'Pf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQ' +
      'Pf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/zAhIf85LCkwISH/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9' +
      '/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9' +
      '/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/MCEh/zosKTAhIf93UD3/' +
      'd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/' +
      'd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/' +
      'd1A9/3dQPf8wISH/Oy0oMCEh/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93' +
      'UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93' +
      'UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/MCEh/zwtKDAhIf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQ' +
      'Pf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQ' +
      'Pf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/MCEh/zAhIf89LScwISH/d1A9/3dQPf93UD3/d1A9' +
      '/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9' +
      '/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/zAhIf8+LScwISH/' +
      'd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/' +
      'd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/' +
      'MCEh/zAhIf8/LiUwISH/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93' +
      'UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93' +
      'UD3/d1A9/3dQPf8wISH/QC8pMCEh/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/zAhIf8wISH/MCEh/zAh' +
      'If8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf93UD3/d1A9/3dQ' +
      'Pf93UD3/d1A9/3dQPf93UD3/MCEh/zAhIf8wISH/MCEh/zAhIf9BMAkwISH/d1A9/3dQPf93UD3/d1A9/3dQPf93UD3/MCEh' +
      '/zAhIf9BTA0wISH/d1A9/3dQPf93UD3/d1A9/6NyVv+jclb/o3JW/6NyVv+jclb/d1A9/3dQPf8wISH/QjIFMCEh/zAhIf93' +
      'UD3/MCEh/zAhIf9CTQ4wISH/d1A9/3dQPf93UD3/o3JW/6NyVv+7imn/u4pp/7uKaf+7imn/o3JW/6NyVv8wISH/MCEh/0M0' +
      'ATAhIf9DTg0wISH/d1A9/6NyVv+jclb/o3JW/7uKaf+7imn/u4pp/7uKaf+7imn/o3JW/3dQPf8wISH/RE4OMCEh/3dQPf+j' +
      'clb/o3JW/2NCMv+7imn/u4pp/7uKaf+7imn/u4pp/7uKaf+jclb/MCEh/zAhIf9FTg4wISH/d1A9/3dQPf+jclb/o3JW/2NC' +
      'Mv+jclb/u4pp/7uKaf+7imn/u4pp/6NyVv93UD3/MCEh/0ZODjAhIf93UD3/d1A9/6NyVv+jclb/Y0Iy/6NyVv+jclb/u4pp' +
      '/7uKaf+7imn/o3JW/3dQPf8wISH/R08MMCEh/3dQPf93UD3/o3JW/6NyVv9jQjL/o3JW/7uKaf+jclb/o3JW/6NyVv8wISH/' +
      'SE8MMCEh/zAhIf93UD3/o3JW/6NyVv+jclb/Y0Iy/6NyVv+jclb/o3JW/3dQPf8wISH/SVALMCEh/zAhIf8wISH/o3JW/6Ny' +
      'Vv9jQjL/o3JW/6NyVv+jclb/d1A9/zAhIf9KUwcwISH/d1A9/2NCMv+jclb/d1A9/3dQPf8wISH/S1MGMCEh/6NyVv+jclb/' +
      'd1A9/3dQPf8wISH/TFIGMCEh/zAhIf+jclb/o3JW/3dQPf8wISH/TVIGMCEh/3dQPf8wISH/MCEh/zAhIf8wISH/TlIBMCEh' +
      '/w==' },
    "SP-face": { label: "專家五官", slot: "face", pixels:
      'LjQGd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/LkYHd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/d1A9/y86A3dQPf93UD3/d1A9' +
      '/y9EAndQPf93UD3/MTkBNiIj/zFHATYiI/8yMwk2IiP/NiIj/zYiI/82IiP/NiIj/zYiI/82IiP/NiIj/zYiI/8yRQk2IiP/' +
      'NiIj/zYiI/82IiP/NiIj/zYiI/82IiP/NiIj/zYiI/8zMwk2IiP/NiIj/zYiI/82IiP/NiIj///6+v//+vr/NiIj/zYiI/8z' +
      'RQk2IiP/NiIj///6+v//+vr/NiIj/zYiI/82IiP/NiIj/zYiI/80Mwo2IiP/NiIj/zYiI/82IiP/NiIj///6+v95Szf/NiIj' +
      '/zYiI/82IiP/NEQKNiIj/zYiI/82IiP/eUs3///6+v82IiP/NiIj/zYiI/82IiP/NiIj/zUzCv/38P//9/D/NiIj/3lLN/95' +
      'Szf/eUs3/3lLN/95Szf/NiIj///38P81RAr/9/D/NiIj/3lLN/95Szf/eUs3/3lLN/95Szf/NiIj///38P//9/D/NjMJ//fw' +
      '///38P82IiP/eUs3/3lLN/+eZ0r/eUs3/3lLN/82IiP/NkUJNiIj/3lLN/95Szf/nmdK/3lLN/95Szf/NiIj///38P//9/D/' +
      'NzQI//fw/zYiI/+eZ0r/nmdK/55nSv+eZ0r/nmdK/zYiI/83RQg2IiP/nmdK/55nSv+eZ0r/nmdK/55nSv82IiP///fw/zg0' +
      'B//38P//9/D/NiIj/9qwlf/asJX/2rCV/3lLN/84Rgd5Szf/2rCV/9qwlf/asJX/NiIj///38P//9/D/OTUF//fw///38P+e' +
      'Z0r/nmdK/55nSv85RwWeZ0r/nmdK/55nSv//9/D///fw/zw1Af+puv88NwH/qbr/PDkB/6m6/zxHAf+puv88SQH/qbr/PEsB' +
      '/6m6/z01Af+puv89NwH/qbr/PTkB/6m6/z1HAf+puv89SQH/qbr/PUsB/6m6/z4/A6RdTf+kXU3/pF1N/w==' },
    "SP-shoes": { label: "鞋子", slot: "shoes", pixels:
      'aDwBMCEh/2hDATAhIf9pNAkwISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/2RCNf9pQwlkQjX/MCEh/zAhIf8wISH/' +
      'MCEh/zAhIf8wISH/MCEh/zAhIf9qMQ0wISH/MCEh/zAhIf9kQjX/ZEI1/2RCNf9kQjX/ZEI1/2RCNf9kQjX/ZEI1/2RCNf8w' +
      'ISH/akINMCEh/2RCNf9kQjX/ZEI1/2RCNf9kQjX/ZEI1/2RCNf9kQjX/ZEI1/zAhIf8wISH/MCEh/2sxDTAhIf9kQjX/ZEI1' +
      '/2RCNf94U0b/eFNG/3hTRv94U0b/eFNG/2RCNf9kQjX/ZEI1/zAhIf9rQg0wISH/ZEI1/2RCNf9kQjX/eFNG/3hTRv94U0b/' +
      'eFNG/3hTRv9kQjX/ZEI1/2RCNf8wISH/bDAOMCEh/2RCNf94U0b/o3hk/6N4ZP+jeGT/o3hk/3hTRv94U0b/eFNG/3hTRv94' +
      'U0b/ZEI1/zAhIf9sQg4wISH/ZEI1/3hTRv94U0b/eFNG/3hTRv94U0b/o3hk/6N4ZP+jeGT/o3hk/3hTRv9kQjX/MCEh/20w' +
      'DjAhIf9kQjX/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/ZEI1/2RCNf8wISH/bUIOMCEh/2RCNf9kQjX/' +
      'eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/ZEI1/zAhIf9uMA4wISH/ZEI1/3hTRv94U0b/eFNG/3hTRv94' +
      'U0b/eFNG/3hTRv94U0b/eFNG/2RCNf9kQjX/MCEh/25CDjAhIf9kQjX/ZEI1/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hT' +
      'Rv94U0b/eFNG/2RCNf8wISH/bzAOMCEh/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr' +
      '/zAhIf9vQg4wISH/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/MCEh/3AwDTAhIf8w' +
      'ISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf9wQw0wISH/MCEh/zAhIf8wISH/MCEh/zAh' +
      'If8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/' },
    "SP-bottom": { label: "長褲", slot: "bottom", pixels:
      'VTUWMCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8w' +
      'ISH/MCEh/zAhIf8wISH/MCEh/1Y1FjAhIf+tj2v/rY9r/62Pa/+tj2v/rY9r/62Pa/+tj2v/rY9r/62Pa/+tj2v/rY9r/62P' +
      'a/+tj2v/rY9r/62Pa/+tj2v/rY9r/62Pa/+tj2v/rY9r/zAhIf9XNRcwISH/rY9r/62Pa/+tj2v/rY9r/62Pa/+tj2v/rY9r' +
      '/62Pa/+tj2v/rY9r/62Pa/+tj2v/rY9r/62Pa/+tj2v/rY9r/62Pa/+tj2v/rY9r/62Pa/+tj2v/MCEh/1g0GDAhIf+tj2v/' +
      'vKB9/7ygff+8oH3/vKB9/7ygff+8oH3/vKB9/7ygff+tj2v/rY9r/62Pa/+tj2v/vaF8/72hfP+9oXz/vaF8/72hfP+9oXz/' +
      'vaF8/72hfP+tj2v/MCEh/1k0GTAhIf+tj2v/vKB9/7ygff+8oH3/vKB9/7ygff+8oH3/vKB9/7ygff+tj2v/rY9r/62Pa/+t' +
      'j2v/vaF8/72hfP+9oXz/vaF8/72hfP+9oXz/vaF8/72hfP+tj2v/rY9r/zAhIf9aNBkwISH/rY9r/7ygff+8oH3/vKB9/7yg' +
      'ff+8oH3/vKB9/7ygff+8oH3/vKB9/62Pa/+tj2v/rY9r/62Pa/+9oXz/vaF8/72hfP+9oXz/vaF8/72hfP+9oXz/rY9r/62P' +
      'a/8wISH/WzQZMCEh/62Pa/+8oH3/vKB9/7ygff+8oH3/vKB9/7ygff+8oH3/vKB9/7ygff+tj2v/rY9r/62Pa/+tj2v/vaF8' +
      '/72hfP+9oXz/vaF8/72hfP+9oXz/vaF8/72hfP+tj2v/MCEh/1wzGzAhIf+tj2v/rY9r/7ygff+8oH3/vKB9/4puUf+8oH3/' +
      'vKB9/45sTv+ObE7/jmxO/45sTv+ObE7/jmxO/45sTv+9oXz/vaF8/72hfP+9oXz/mHhT/72hfP+9oXz/vaF8/62Pa/+tj2v/' +
      'MCEh/10zGzAhIf+tj2v/vKB9/7ygff+8oH3/vKB9/4puUf+8oH3/vKB9/7ygff+tj2v/rY9r/zAhIf8wISH/rY9r/62Pa/+9' +
      'oXz/vaF8/72hfP+9oXz/mHhT/72hfP+9oXz/vaF8/62Pa/+tj2v/MCEh/14zDTAhIf+tj2v/vKB9/7ygff+8oH3/vKB9/4pu' +
      'Uf+8oH3/vKB9/62Pa/+tj2v/rY9r/zAhIf9eQQ0wISH/rY9r/62Pa/+9oXz/vaF8/72hfP+YeFP/vaF8/72hfP+9oXz/rY9r' +
      '/62Pa/8wISH/XzMMMCEh/62Pa/+8oH3/vKB9/7ygff+KblH/vKB9/7ygff+8oH3/rY9r/62Pa/+tj2v/X0ENMCEh/62Pa/+t' +
      'j2v/vaF8/72hfP+9oXz/vaF8/5h4U/+9oXz/vaF8/62Pa/+tj2v/MCEh/2AzDDAhIf+tj2v/vKB9/7ygff+8oH3/im5R/7yg' +
      'ff+8oH3/vKB9/62Pa/+tj2v/MCEh/2BBDTAhIf+tj2v/rY9r/72hfP+9oXz/vaF8/72hfP+YeFP/vaF8/72hfP+tj2v/rY9r' +
      '/zAhIf9hMwwwISH/rY9r/7ygff+8oH3/vKB9/4puUf+8oH3/vKB9/7ygff+tj2v/rY9r/zAhIf9hQQwwISH/rY9r/62Pa/+9' +
      'oXz/vaF8/72hfP+9oXz/mHhT/72hfP+9oXz/rY9r/zAhIf9iMwwwISH/rY9r/7ygff+8oH3/vKB9/4puUf+8oH3/vKB9/62P' +
      'a/+tj2v/rY9r/zAhIf9iQgswISH/rY9r/72hfP+9oXz/vaF8/72hfP+YeFP/vaF8/72hfP+tj2v/MCEh/2MzDDAhIf+tj2v/' +
      'vKB9/7ygff+KblH/vKB9/7ygff+8oH3/rY9r/62Pa/+tj2v/MCEh/2NCCzAhIf+tj2v/rY9r/72hfP+9oXz/vaF8/5h4U/+9' +
      'oXz/vaF8/72hfP8wISH/ZDMMMCEh/62Pa/+8oH3/vKB9/4puUf+8oH3/vKB9/7ygff+tj2v/rY9r/62Pa/8wISH/ZEILMCEh' +
      '/62Pa/+tj2v/vaF8/72hfP+9oXz/mHhT/72hfP+9oXz/vaF8/zAhIf9lMg0wISH/rY9r/62Pa/+8oH3/vKB9/4puUf+8oH3/' +
      'vKB9/7ygff+tj2v/rY9r/62Pa/8wISH/ZUIMMCEh/62Pa/+tj2v/vaF8/72hfP+9oXz/vaF8/5h4U/+9oXz/vaF8/62Pa/8w' +
      'ISH/ZjINMCEh/62Pa/+tj2v/vKB9/7ygff+KblH/vKB9/7ygff+8oH3/rY9r/62Pa/+tj2v/MCEh/2ZCDDAhIf+tj2v/rY9r' +
      '/72hfP+9oXz/vaF8/72hfP+YeFP/vaF8/72hfP+tj2v/MCEh/2cyDTAhIf+tj2v/rY9r/7ygff+8oH3/im5R/7ygff+8oH3/' +
      'vKB9/62Pa/+tj2v/rY9r/zAhIf9nQgwwISH/rY9r/62Pa/+tj2v/vaF8/72hfP+9oXz/mHhT/72hfP+9oXz/rY9r/zAhIf9o' +
      'MgwwISH/rY9r/5R2U/+UdlP/lHZT/5R2U/+UdlP/lHZT/7ygff+tj2v/rY9r/zAhIf9oQgwwISH/MCEh/62Pa/+tj2v/rY9r' +
      '/72hfP+tj2v/mHhT/62Pa/+tj2v/rY9r/zAhIf9pMgwwISH/rY9r/62Pa/+tj2v/rY9r/62Pa/+tj2v/rY9r/62Pa/+tj2v/' +
      'rY9r/zAhIf9pQwswISH/rY9r/62Pa/+tj2v/rY9r/62Pa/+tj2v/rY9r/62Pa/+tj2v/MCEh/2oyCzAhIf8wISH/MCEh/zAh' +
      'If8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/akQKMCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh' +
      '/w==' },
    "SP-top": { label: "襯衫", slot: "top", pixels:
      'QzoBjWpO/0NEAY1qTv9ENgYwISH/MCEh/zAhIf+Nak7/9uO9/41qTv9EQweNak7/9uO9/41qTv+Nak7/MCEh/zAhIf8wISH/' +
      'RTUIMCEh/+LGnf/ixp3/jWpO//bjvf/2473/9uO9/41qTv9FQgmNak7/9uO9//bjvf/2473/9uO9/41qTv/ixp3/4sad/zAh' +
      'If9GNAowISH/4sad/+LGnf/ixp3/jWpO//bjvf/2473/9uO9//bjvf+Nak7/RkELjWpO//bjvf/2473/9uO9//bjvf/2473/' +
      'jWpO/+LGnf/ixp3/4sad/zAhIf9HMwwwISH/4sad/+LGnf/ixp3/4sad/41qTv/2473/9uO9//bjvf/2473/9uO9/41qTv9H' +
      'QA2Nak7/9uO9//bjvf/2473/9uO9//bjvf/2473/jWpO/+LGnf/ixp3/4sad/+LGnf8wISH/SDIcMCEh/+LGnf/ixp3/4sad' +
      '/+LGnf/ixp3/jWpO//bjvf/2473/9uO9//bjvf/2473/9uO9/41qTv/2473/9uO9//bjvf/2473/9uO9//bjvf/2473/jWpO' +
      '/8iqgf/IqoH/4sad/+LGnf/ixp3/MCEh/0kyHDAhIf/ixp3/4sad/8Giev/Bonr/4sad/41qTv/2473/9uO9//bjvf/2473/' +
      'jWpO/41qTv+Nak7/jWpO/41qTv/2473/9uO9//bjvf/2473/9uO9/41qTv/IqoH/yKqB/+LGnf/ixp3/4sad/zAhIf9KMR4w' +
      'ISH/4sad/+LGnf/Bonr/waJ6/8Giev/Bonr/waJ6/41qTv+Nak7/9uO9/41qTv/ixp3/jWpO/41qTv+Nak7/4sad/+LGnf+N' +
      'ak7/9uO9/41qTv+Nak7/yKqB/8iqgf/IqoH/yKqB/+LGnf/ixp3/4sad/zAhIf9LMR4wISH/4sad/8Giev/Bonr/waJ6/8Gi' +
      'ev/Bonr/waJ6/+LGnf+Nak7/jWpO/+LGnf/ixp3/jWpO/41qTv+Nak7/4sad/+LGnf/ixp3/jWpO/41qTv/IqoH/yKqB/8iq' +
      'gf/IqoH/yKqB/+LGnf/IqoH/4sad/zAhIf9MMCAwISH/4sad/+LGnf/Bonr/waJ6/8Giev/Bonr/waJ6/8Giev/ixp3/4sad' +
      '/+LGnf/ixp3/4sad/7WVbf/y2a//4sad/+LGnf/ixp3/4sad/+LGnf/ixp3/yKqB/8iqgf/IqoH/yKqB/8iqgf/IqoH/yKqB' +
      '/+LGnf/ixp3/MCEh/00wIDAhIf/ixp3/4sad/8Giev/Bonr/waJ6/8Giev/Bonr/waJ6/+LGnf/ixp3/4sad/+LGnf/ixp3/' +
      'tZVt//LZr/+FZUj/4sad/+LGnf/ixp3/4sad/+LGnf/IqoH/yKqB/8iqgf/IqoH/yKqB/8iqgf/IqoH/4sad/+LGnf8wISH/' +
      'TjAgMCEh/+LGnf/ixp3/waJ6/8Giev/Bonr/waJ6/8Giev/Bonr/waJ6/+LGnf/ixp3/4sad/+LGnf+1lW3/8tmv/+LGnf/i' +
      'xp3/4sad/+LGnf/ixp3/4sad/8iqgf/IqoH/yKqB/8iqgf/IqoH/yKqB/8iqgf/ixp3/4sad/zAhIf9PMCAwISH/4sad/8Gi' +
      'ev/Bonr/waJ6/8Giev+Nak7/waJ6/8Giev/Bonr/4sad/+LGnf/ixp3/4sad/7WVbf/y2a//4sad/+LGnf/ixp3/4sad/+LG' +
      'nf/ixp3/yKqB/8iqgf/IqoH/jWpO/8iqgf/IqoH/yKqB/8iqgf/ixp3/MCEh/1AvIjAhIf/ixp3/4sad/8Giev/Bonr/waJ6' +
      '/8Giev+Nak7/waJ6/8Giev/Bonr/4sad/+LGnf/ixp3/4sad/7WVbf/y2a//4sad/+LGnf/ixp3/4sad/+LGnf/ixp3/yKqB' +
      '/8iqgf/IqoH/jWpO/8iqgf/IqoH/yKqB/8iqgf/ixp3/4sad/zAhIf9RLyIwISH/4sad/+LGnf/Bonr/waJ6/8Giev+Nak7/' +
      'waJ6/8Giev/Bonr/waJ6/+LGnf/ixp3/4sad/+LGnf+1lW3/8tmv/4VlSP/ixp3/4sad/+LGnf/ixp3/4sad/8iqgf/IqoH/' +
      'yKqB/8iqgf+Nak7/yKqB/8iqgf/IqoH/4sad/+LGnf8wISH/UjAgMCEh/+LGnf/Bonr/waJ6/8Giev+Nak7/waJ6/8Giev/B' +
      'onr/waJ6/+LGnf/ixp3/4sad/+LGnf+1lW3/8tmv/+LGnf/ixp3/4sad/+LGnf/ixp3/4sad/8iqgf/IqoH/yKqB/8iqgf+N' +
      'ak7/waJ6/8iqgf/IqoH/4sad/zAhIf9TMR4wISH/MCEh/zAhIf8wISH/MCEh/8Giev/Bonr/waJ6/8Giev/ixp3/4sad/+LG' +
      'nf/ixp3/tZVt//LZr//ixp3/4sad/+LGnf/ixp3/4sad/+LGnf/IqoH/yKqB/8iqgf/IqoH/MCEh/zAhIf8wISH/MCEh/zAh' +
      'If9UNBgwISH/MCEh/8Giev/Bonr/waJ6/8Giev/ixp3/4sad/+LGnf/ixp3/tZVt//LZr//ixp3/4sad/+LGnf/ixp3/4sad' +
      '/+LGnf/IqoH/yKqB/8iqgf/IqoH/MCEh/zAhIf9VNRYwISH/waJ6/8Giev/Bonr/waJ6/+LGnf/ixp3/4sad/+LGnf+1lW3/' +
      '8tmv/4VlSP/ixp3/4sad/+LGnf/ixp3/4sad/8iqgf/IqoH/yKqB/8iqgf8wISH/VjUWMCEh/8Giev/Bonr/waJ6/8Giev/i' +
      'xp3/4sad/+LGnf/ixp3/tZVt//LZr//ixp3/4sad/+LGnf/ixp3/4sad/8iqgf/IqoH/yKqB/8iqgf/IqoH/MCEh/1c1FjAh' +
      'If/Bonr/waJ6/8Giev/Bonr/4sad/+LGnf/ixp3/4sad/7WVbf/y2a//hWVI/+LGnf/ixp3/4sad/+LGnf/IqoH/yKqB/8iq' +
      'gf/IqoH/yKqB/zAhIf9YNRYwISH/waJ6/+LGnf/ixp3/4sad/+LGnf/ixp3/4sad/+LGnf+1lW3/8tmv/+LGnf/ixp3/4sad' +
      '/+LGnf/ixp3/yKqB/8iqgf/IqoH/yKqB/8iqgf8wISH/WTUWMCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/' +
      'MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/zAhIf8wISH/MCEh/w==' },
    "SP-outer": { label: "實驗袍", slot: "outer", pixels:
      'QjoBMCEh/0JGATAhIf9DNgUwISH/MCEh/zAhIf8wISH/7unv/0NGBe7p7/8wISH/MCEh/zAhIf8wISH/RDUGMCEh/+7p7/98' +
      'cH3/7unv/+7p7//u6e//REYG7unv/+7p7//u6e//fHB9/+7p7/8wISH/RTMJMCEh/zAhIf/u6e//7unv/3xwff/u6e//7unv' +
      '/+7p7/8wISH/RUUJMCEh/+7p7//u6e//7unv/3xwff/u6e//7unv/zAhIf8wISH/RjIKMCEh/zAhIf/u6e//7unv/3xwff//' +
      '+fv///n7/+7p7//u6e//MCEh/0ZFCjAhIf/u6e//7unv///5+///+fv/fHB9/+7p7//u6e//MCEh/zAhIf9HMgowISH/7unv' +
      '/9TL1//u6e//fHB9///5+///+fv/7unv/+7p7/8wISH/R0UKMCEh/+7p7//u6e////n7///5+/98cH3/7unv/9TL1//u6e//' +
      'MCEh/0gxCjAhIf/u6e//7unv/9TL1//u6e//fHB9///5+///+fv/7unv/zAhIf9IRgowISH/7unv///5+///+fv/fHB9/+7p' +
      '7//Uy9f/7unv/+7p7/8wISH/STALMCEh//v2+v/u6e//1MvX/9TL1//Uy9f///n7/3xwff98cH3/7unv/zAhIf9JRgswISH/' +
      '7unv/3xwff98cH3///n7/9TL1//Uy9f/1MvX/+7p7//79vr/MCEh/0owCzAhIf/79vr/7unv/9TL1//Uy9f///n7///5+/98' +
      'cH3/7unv/+7p7/8wISH/SkYLMCEh/+7p7//u6e//fHB9///5+///+fv/1MvX/9TL1//u6e//+/b6/zAhIf9LLwwwISH/+/b6' +
      '/+7p7//u6e//1MvX/9TL1///+fv/fHB9///5+//u6e//7unv/zAhIf9LRgwwISH/7unv/+7p7///+fv/fHB9///5+//Uy9f/' +
      '1MvX/+7p7//u6e//+/b6/zAhIf9MLw0wISH/+/b6/+7p7//u6e//1MvX/9TL1///+fv///n7/3xwff/u6e//7unv/+7p7/8w' +
      'ISH/TEUNMCEh/+7p7//u6e//7unv/3xwff//+fv///n7/9TL1//Uy9f/7unv/+7p7//79vr/MCEh/00uDjAhIf/79vr/7unv' +
      '/+7p7//Uy9f/1MvX/9TL1///+fv///n7/3xwff/u6e//7unv/+7p7/8wISH/TUUOMCEh/+7p7//u6e//7unv/3xwff//+fv/' +
      '//n7/9TL1//Uy9f/1MvX/+7p7//u6e//+/b6/zAhIf9OLg4wISH/+/b6/+7p7//u6e//1MvX/9TL1//Uy9f///n7///5+///' +
      '+fv/fHB9/+7p7//u6e//MCEh/05FDjAhIf/u6e//7unv/3xwff//+fv///n7///5+//Uy9f/1MvX/9TL1//u6e//7unv//v2' +
      '+v8wISH/Ty4OMCEh/+7p7//u6e//7unv/9TL1//Uy9f/7unv/+7p7///+fv///n7/3xwff/u6e//7unv/zAhIf9PRQ4wISH/' +
      '7unv/+7p7/98cH3///n7///5+//u6e//7unv/9TL1//Uy9f/7unv/+7p7//u6e//MCEh/1AtDzAhIf/u6e//7unv/+7p7//U' +
      'y9f/1MvX/9TL1//u6e//7unv///5+///+fv/fHB9/+7p7//u6e//MCEh/1BFDzAhIf/u6e//7unv/3xwff//+fv///n7/+7p' +
      '7//u6e//1MvX/9TL1//Uy9f/7unv/+7p7//u6e//MCEh/1EtDzAhIf/FvMv/7unv/+7p7//Uy9f/1MvX/9TL1//u6e//7unv' +
      '///5+///+fv/7unv/3xwff/u6e//MCEh/1FFDzAhIf/u6e//fHB9/+7p7///+fv///n7/+7p7//u6e//1MvX/9TL1//Uy9f/' +
      '7unv/+7p7//FvMv/MCEh/1IsEDAhIf/u6e//7unv/8W8y//FvMv/xbzL/8W8y/8wISH/7unv/+7p7///+fv///n7///5+/98' +
      'cH3/7unv/zAhIf9SRRAwISH/7unv/3xwff//+fv///n7///5+//u6e//7unv/zAhIf/FvMv/xbzL/8W8y//FvMv/7unv/+7p' +
      '7/8wISH/Uy0PMCEh/9TL1//Uy9f/1MvX/9TL1//Uy9f/MCEh/+7p7//Wztj///n7///5+///+fv/7unv/+7p7/8wISH/U0UP' +
      'MCEh/+7p7//u6e////n7///5+///+fv/1s7Y/+7p7/8wISH/1MvX/9TL1//Uy9f/1MvX/9TL1/8wISH/VC0PMCEh/zAhIf8w' +
      'ISH/1MvX/zAhIf8wISH/MCEh/+7p7//Wztj/7unv///5+///+fv/7unv/+7p7/8wISH/VEUPMCEh/+7p7//u6e////n7///5' +
      '+//u6e//1s7Y/+7p7/8wISH/MCEh/zAhIf/Uy9f/MCEh/zAhIf8wISH/VTABMCEh/1UzCTAhIf/u6e//1s7Y/9bO2P//+fv/' +
      '//n7/+7p7//u6e//MCEh/1VFCTAhIf/u6e//7unv///5+///+fv/1s7Y/9bO2P/u6e//MCEh/1VQATAhIf9WMwkwISH/7unv' +
      '/9bO2P/Wztj///n7///5+//u6e//7unv/zAhIf9WRQkwISH/7unv/+7p7///+fv///n7/9bO2P/Wztj/7unv/zAhIf9XMwkw' +
      'ISH/nZCe/52Qnv+dkJ7/nZCe/52Qnv/u6e//7unv/zAhIf9XRQkwISH/7unv/+7p7/+dkJ7/nZCe/52Qnv+dkJ7/nZCe/zAh' +
      'If9YMwkwISH/+vX4//r1+P/69fj/+vX4/52Qnv/u6e//7unv/zAhIf9YRQkwISH/7unv/+7p7/+dkJ7/+vX4//r1+P/69fj/' +
      '+vX4/zAhIf9ZMwkwISH/1s7Y/9bO2P/u6e//+vX4/52Qnv/u6e//7unv/zAhIf9ZRQkwISH/7unv/+7p7/+dkJ7/+vX4/+7p' +
      '7//Wztj/1s7Y/zAhIf9aMgowISH/MCEh/9bO2P/Wztj///n7//r1+P+dkJ7/7unv/+7p7/8wISH/WkUKMCEh/+7p7//u6e//' +
      'nZCe//r1+P//+fv/1s7Y/9bO2P8wISH/MCEh/1syCjAhIf/Wztj/1s7Y/9bO2P/69fj/+vX4/52Qnv/u6e//7unv/zAhIf9b' +
      'RQowISH/7unv/+7p7/+dkJ7/+vX4//r1+P/Wztj/1s7Y/9bO2P8wISH/XDIKMCEh/9bO2P/69fj/+vX4///5+///+fv/nZCe' +
      '/+7p7//u6e//MCEh/1xFCjAhIf/u6e//7unv/52Qnv//+fv///n7//r1+P/69fj/1s7Y/zAhIf9dMQswISH/1s7Y/52Qnv+d' +
      'kJ7/nZCe/52Qnv+dkJ7///n7/+7p7//u6e//MCEh/11FCzAhIf/u6e//7unv///5+/+dkJ7/nZCe/52Qnv+dkJ7/nZCe/9bO' +
      '2P8wISH/XjELMCEh/9bO2P/Wztj/1s7Y/9bO2P//+fv///n7///5+//u6e//7unv/zAhIf9eRQswISH/7unv/+7p7///+fv/' +
      '//n7///5+//Wztj/1s7Y/9bO2P/Wztj/MCEh/18xCzAhIf8wISH/1s7Y/9bO2P/Wztj///n7///5+///+fv/7unv/+7p7/8w' +
      'ISH/X0ULMCEh/+7p7//u6e////n7///5+///+fv/1s7Y/9bO2P/Wztj/MCEh/zAhIf9gMgowISH/1s7Y/9bO2P/Wztj///n7' +
      '///5+///+fv/7unv/+7p7/8wISH/YEUKMCEh/+7p7//u6e////n7///5+///+fv/1s7Y/9bO2P/Wztj/MCEh/2EyCTAhIf8w' +
      'ISH/MCEh/+7p7//u6e//7unv/+7p7//u6e//7unv/2FGCe7p7//u6e//7unv/+7p7//u6e//7unv/zAhIf8wISH/MCEh/2I1' +
      'BjAhIf8wISH/MCEh/zAhIf8wISH/MCEh/2JGBjAhIf8wISH/MCEh/zAhIf8wISH/MCEh/w==' },
    "SP-eyewear": { label: "有框眼鏡", slot: "eyewear", pixels:
      'NTMIonZk/0ErKf9BKyn/QSsp/0ErKf9BKyn/QSsp/0ErKf81RghBKyn/QSsp/0ErKf9BKyn/QSsp/0ErKf9BKyn/onZk/zYv' +
      'Ak01Mv9NNTL/NjIBQSsp/zY7AkErKf9BKyn/NkQCQSsp/0ErKf82TgFBKyn/NlACTTUy/001Mv83MQJNNTL/TTUy/zc9BUEr' +
      'Kf9BKyn/QSsp/0ErKf9BKyn/N0MBQSsp/zdOAk01Mv9NNTL/ODIBQSsp/zg9AUErKf84QgJBKyn/QSsp/zhOAUErKf85MgFB' +
      'Kyn/OT0BQSsp/zlDAUErKf85TgFBKyn/OjIBQSsp/zo9AUErKf86QwFBKyn/Ok4BQSsp/zsyAUErKf87PAFBKyn/O0QBQSsp' +
      '/ztOAUErKf88MwF9V0z/PDwBQSsp/zxEAUErKf88TQF9V0z/PTQIfVdM/31XTP99V0z/fVdM/31XTP99V0z/QSsp/0ErKf89' +
      'RQhBKyn/QSsp/31XTP99V0z/fVdM/31XTP99V0z/fVdM/w==' },
    "ME-skin": { label: "監察者膚色", slot: "skin", pixels:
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
      'LCgdHiz/AAAA/wAAAP/8zbb//Muz//zLtP/7zLP/+8y0//vNtf/8zLT//My1//vLtP/8zLX//My0//vLs//7y7P//Myz//zM' +
      'tP/8zLT//My0//zMtv/8zLT/+8u0//zMtP/8zLT//My0//vMtf/8zLT/+8u0//zLtP/8zbX//M21//vNtf/8zLT//My1//zM' +
      'tv/8zLb/AAAA/xMFDP8dHiz/KywoHR4s/xUGDf/9zrb/+8y0//vLs//7y7T//My0//zNtf/8zLT/+8y0//zMtP/8y7P//My1' +
      '//zNtf/8zLX//My0//vMtP/8y7T/+8uz//zMtP/8zLT/+8uz//vLs//8zLT//My0//vMtP/8zLT/+8y0//vMtP/8zLX/+8y0' +
      '//zMtP/7zbT/+8y0//vMtf/7zbT//M21//jJtP8WBw7/HR4s/ywsKB0eLP8VBgz/+8yz//zMtP/6yrL//Myz//vLs//8zLP/' +
      '/My0//zNtf/8y7P/+8u0//vMtf/8zLT//My0//zNtP/8y7P//Myz//vLs//8y7T//My0//zMtP/8y7P/+8y0//vLs//7zLT/' +
      '/M21//zMtP/8zLT//My0//vMtP/8zLX//M20//zNtf/7zLT//My0//vMs//5zLf/FgcO/x0eLP8tLCgdHiz/HR4s//vNtf/7' +
      'zLP//Myz//vMs//8zLT/+821//vLtP/8zLT//My0//zLs//7y7T/+8y1//vMtP/8zLT//My1//zMtf/7zLP/+8uz//vMs//7' +
      'y7P/+suy//zMs//7zLT//Muz//vLtP/8zLT//My0//vMs//7zLT/+8u0//rLs//8zLP/+8u0//vLs//7zLT/+My2/x0eLP8d' +
      'Hiz/LiwoHR4s/x0eLP/7y7P//Myz//vMs//8zLT//My0//zMtP/8zLT/+8y0//zLs//8zLP/+8u0//zMtf/8zLT//My1//zM' +
      'tf/8y7T/+8uz//zMtP/7y7P/+8yz//zMs//7zLX/+8uz//vLtP/8zLT//My0//zLtP/7y7T//Mu0//vJs//7y7T/+8u0//zM' +
      'tP/8zbX//M20//nMtf8dHiz/HR4s/y8sKB0eLP8dHiz//Muz//zLs//8zLP/+8uz//zLs//8zLP/+8y0//vLs//7y7P//Mu0' +
      '//zMtf/7zLT/+8y0//vMtP/7zLP//My0//vLs//7y7L//My0//vMtP/7zLT//M21//zMtf/8zLT/+8yz//zMtP/7zLP//Myz' +
      '//vMtP/8zLT/+8y1//3MtP/8zbX/+8y0//zMtP/4zbf/HR4s/x0eLP8wLCgdHiz/HR4s//zNtP/8yrP//My0//zLtP/8y7P/' +
      '+8uz//zMtP/9zbX//My0//vLs//7y7T//My1//zMtf/8y7T/+8y0//vKsv/8y7L/+8uz//vLs//7y7P/+8u0//zMtP/8zbT/' +
      '/My0//zMtP/8zLX//My0//vLtP/8zbX//M21//vNtf/7zLX//M21//zNtf/8zbb/+My3/x0eLP8dHiz/MSwoHR4s/x0eLP/6' +
      'ybD/+8y0//zLsv/8y7P//My0//zMs//8zbX/+8y0//vLs//7y7T/+8y0//vMtP/8zLT/+8yz//vLs//7y7T//Muz//zMtP/8' +
      'y7P//Myz//zMtP/8zLT//c20//zNtf/8zLX/+8y0//vLtP/8zLT//My0//zNtv/7zLT//M21//zMtP/8zbX//M62//jIs/8d' +
      'Hiz/HR4s/zIsKB0eLP8dHiz/HR4s//vLs//7y7P//My1//zMtP/8zLT//M21//vLs//8zLT/+8y0//zNtP/8zLT/+8u0//vL' +
      'tf/7y7T//Muz//vMs//8zLP/+8uz//zMtP/7y7T//My0//vMtP/8y7T//My1//zMtf/8zLT/+8y0//3Ntv/8zbX//M21//zN' +
      'tf/8zLb//M21//zMtP8dHiz/HR4s/x0eLP8zLCgdHiz/HR4s/x0eLP/WsZ///My1//vLtP/8zLX//My1//zNtf/7zLT//Mu0' +
      '//vMtP/8zLT//My0//vMtf/6zLP/+8u0//vLtP/8y7T/+8y0//zMs//8y7P//My0//vLs//8zLT//My1//vLtP/8zLT/+8y1' +
      '//zNtf/8zLX/+8y0//zNtf/7zLX/+8y1//vMtP/2zrn/HR4s/x0eLP8dHiz/NC0mHR4s/x0eLP/dvq3/+8qy//zLtP/8zLX/' +
      '/M21//zNtP/7y7P/+8uz//vLtP/7zLP/+8uz//vLs//8zLX//Myz//zMs//8y7P/+8u0//vMs//8zLT//My0//3Ntf/7zLT/' +
      '/c21//zMtf/7zLT//My0//zMtf/9zbX//M21//vLtP/8zbb/+8u1//vMtf/1zrn/HR4s/x0eLP81KiwdHiz/HR4s/x0eLP8d' +
      'Hiz/HR4s/9Wzof/7y7P//My1//zMtf/8zLX//M22//rKs//7y7P//Myz//zMtP/8zLT/+8u0//vNtP/7y7P/+8uz//vLsv/8' +
      'zLP//Muz//vMtP/8zLT//c20//3Ntf/8zLX/+8y0//zMtP/7y7T/+8y0//vMtP/7zLX/+8u0//vMtv/7y7X//M22//PFsP8d' +
      'Hiz/HR4s/x0eLP8dHiz/HR4s/zYrKh0eLP8dHiz/HR4s/x0eLP8dHiz/p3dq//vMtf/8y7X//M22//vMtf/7y7T/+8uz//vL' +
      'tP/8zLT/+8y0//zMtf/8zLX//My0//vMtf/8y7P//My0//3MtP/8zbX//My0//zNtf/8zbX/+8y0//zMtP/8zLT//My1//zL' +
      's//8zLT/+8y0//vMtf/7y7X//M23/6mCdP8dHiz/HR4s/x0eLP8dHiz/HR4s/zcqLB0eLP8dHiz/bVZL//zMtv/7ybL/36SQ' +
      '/8ByZv/7yrP/+8qz//vMtP/7zLT//My1//vNtf/8zLT//M20//zNtf/8zLX/+821//zMtf/8y7T//c20//zNtv/8zLX//M21' +
      '//vMtP/7zbT/+820//zMtP/7zLX//My0//vMtP/8zbX/+8y0//vMtP/7zLb/+8y1//vMt/++cGX/1pOB//zKsf/8zrj/Zk5I' +
      '/x0eLP8dHiz/OCosHR4s/x0eLP/8y7P//Mu1/8FxZP/AcmX/vW9j//vKsf/8zbb//Mu0//zMtf/8zLX//M22//zLtP/7zbX/' +
      '/M21//vNtP/8zLX//M21//zNtf/7zLT//My0//zNtv/7zLX//cy2//zMtP/8zLT//Muz//zLtP/8zLT//My0//zNtf/7zLX/' +
      '/M22//vNtf/8zrf//M21/75uY/++c2j/wHJp//zKs//6ybH/HR4s/x0eLP85KiwdHiz/HR4s//zMtf/7y7X/3JeE/9GGc/++' +
      'bWD/vGtg//vMtf/8y7P//Mu1//zMtf/7y7P/+8y0//vMtf/8zbX//My2//zNtP/8zLT//Mu0//zNtf/7zbX//My1//vNtf/7' +
      'zLT//Mu0//zLtP/7zLT//M20//vMtf/8zbT//My1//zNtf/9zrX//864//vPuf+9b2T/vGtf/82Ccf/foY3//c22//vLtP8d' +
      'Hiz/HR4s/zoqLB0eLP8dHiz//My1//zKs//8yLH/1op0/9OPe/+9bmH//M63//vKsf/7y7T/+8y0//vLtP/8zLT//M21//zN' +
      'tf/8zbX/+8u0//zMtP/8zLT/+821//zMtP/7zLT/+8y0//vMtP/8zLT//Myz//zMtf/8zbT/+8y0//zMtP/8zLT//M22//3O' +
      'tv/8zLX//M64/7xuYv/UkXz/2I56//zIr//8y7P/+smy/x0eLP8dHiz/OysqHR4s//fKsv/7y7P/+8uz//S8pP/prpr/vGpf' +
      '//zKsv/8zLT//My1//zMtf/7y7T//Muz//zMtP/7zLT/+8y0//vMtP/8zLX/+8y0//vLs//7zLT//Mu0//zMtf/8zLT/+8y0' +
      '//zMtP/7zLX//c21//zMtf/8zLT//My0//zNtf/8zbX//M22//zOt/+9b2P/66yY//G6pP/7ybL//My0//bDqv8dHiz/PCsq' +
      'HR4s/x0eLP/5y7P/+8u0//vMtv/8yLH/9sSr/x0eLP/5zbb/+8y2//zMtP/8zLT/+8y1//vMs//8zLT/+8y1//vMs//7y7P/' +
      '+8y0//vMtP/8zLT/+8yz//zMtf/8zLT//My1//3Ntf/8zbT/+8y0//zMtP/8zLT//M22//zNtf/6zLX//9bA/x0eLP/3waf/' +
      '+824//vLtP/6yrL/+cu1/x0eLP8dHiz/PSwoHR4s/x0eLP/5zLb/+cy2//rGrv/0yrj/HR4s//nTwP/7yrH//Muz//vLtf/7' +
      'zLT//M2z//vMs//8zLT//Mu0//vMs//8zLP//My0//vLs//7zLP/+8uz//zMtf/7zLP//My0//zMtf/8zbT/+8y0//3Ntv/8' +
      'zbX//My0//vLsv//2sf/HR4s//LPvv/5xav/+cu1//rHsP8dHiz/HR4s/z4tJh0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0e' +
      'LP/8y7b//My2//zLs//7zLX//My0//zMtP/8zLT/+8yz//vMtP/7zLT/+8u0//zMtP/7zLT/+8y1//3Ntf/8zLT//My0//zN' +
      'tv/8zbX//M21//3Ntv/8y7b//c23//zNt/8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/Py4kHR4s/x0eLP8dHiz/HR4s' +
      '/x0eLP8dHiz/HR4s//vRu//7y7P//My2//vMtP/9zbT//My0//zNtf/7zLT//M21//vLs//7zLT/+8y0//zMtP/7zLT//My0' +
      '//zMtP/8zLX/+8uz//zMtf/8zbb/+8uz//vQvP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/QDQYHR4s/x0eLP8dHiz/' +
      '/My1//vLtP/8zbT//M21//zNtv/8zbX//M22//zMtf/8zLX//M20//vMtP/8y7T//My1//zNtf/8zLX//Mu0//zOuP/7y7P/' +
      'HR4s/x0eLP8dHiz/QTUWHR4s/x0eLP8dHiz/HR4s//vPuf/8y7T//Mmx//zNtf/7zLP//M23//vLtP/6yrT/+8y1//vLs//8' +
      'zrj//Mqx//vMtP/7zrj/HR4s/x0eLP8dHiz/HR4s/0I3Eh0eLP8dHiz/HR4s/x0eLP8dHiz/JBMS/8BwZf+8aWD/vm1i/71u' +
      'ZP+9bWL/wXRp/xIIDP8dHiz/HR4s/x0eLP8dHiz/HR4s/0M7ChQFDP8nFRf/u21h/71uZP+6bGH/vG5j/75uYv+9cWX/EAQL' +
      '/xYHDv9EOwoSBQv/NSEg/82EcP/Pi3f/zoh0/9CJdf/Sjnr/zoZy/xoKEf8QBQr/RTcSAAAA/w8ECf8aCBD/EQUL/xwKE/8/' +
      'MC//67Wf/+mrkv/rr5j/6rCZ/+qtk//rtJ//Ixkd/xkIEP8ZCRD/GAcP/wAAAP8AAAD/RjYUAAAA/wAAAP/xwq7/YlVa//bu' +
      '7//y4ub/al9k//nKsv/8zbf/+8y1//vMtv/6zbb/+c20/29jav/x4uX/4dPX/2JRW//sw67/AAAA/wAAAP9HNRYAAAD/AAAA' +
      '//zUwP/6yrP/Zlde//Pk5//z5uj/9+zu/2lbYf/2zbv/9s+7//bIs//208D/ZVVc//Tp6//y5ej/4tTZ/2VTXf/7yrP/+9LA' +
      '/wAAAP8AAAD/SDQYAAAA/wAAAP/6yK///Mu0//vNtv9lVl7/9Obo//Ll5//y5Of/8eXn/2VVXf9rWmL/bVxl/2dWYP/z6On/' +
      '8eLl//Lk5v/i1Nn/altj//zMtv/7y7X/+8Or/wAAAP8AAAD/STQYAAAA//bIsP/7ybH//Mu1//rKs/9qXWP/9+zt//Hl5v/x' +
      '4+b/8ePm//Lk5//x4+b/8eTn//Lk5//x4+b/8eTm//Hi5f/m297/a11l//vJsv/7ybP//Mq0//bKtP8AAAD/SjMaGggQ/wQB' +
      'Av/7zLb/+8u1//zLtP/7yrL/cGFo//Ll5//y4+X/8uTm//Lk5v/y5eb/8ePm//Hk5v/y5Of/8ePm//Hj5v/y5Ob/5dnd/2RV' +
      'Xv/7yrL/+8y2//vNtv/6y7X/EQgL/wAAAP9LMxoPBgb/9s66//vLtP/7y7X/+8y1//vMuP9nV1//8uLl//Hk5v/y5ef/8uTm' +
      '//Hj5//y5Of/8uTm//Lk5//y5ef/8+Xo//Ll5//g0df/aFhg//vPuv/7zLX/+8qz//zLtP/1zLr/EggM/0wyHBMGDP8XCgr/' +
      '/Mq0//vKtP/8zbb//Mqz/2dCPv9pXWP/9evt//Hl5//y5Of/8ePm//Ll5v/y5Ob/8uTm//Pk5//z5ef/8uXn//Lk5v/m297/' +
      'cmZr/49gWv/6yLD/+8u0//zKtP/7ybL/HQoT/xQGDP9NMR4QBQr/GAkQ//rNuP/7zLX//My1//vNt//qs6D/EAUK/0E1Of/x' +
      '5ej/8eTn//Hk5f/y5Ob/8uTm//Lk5v/x4+b/8uTm//Pl5//y5Of/8uXn//Ll5/+NgYb/DQUI//rGrv/7zLX/+8u1//zOt//5' +
      '0cD/HAkR/w0DB/9OMB8bDRH/EwYM//fOuP/8y7T/+8u1//zMtv/6zLP/FgUN/wwBBP/k19v/8ePm//Di5f/z5Of/8eTm//Lk' +
      '5v/z5Of/8uTn//Lk5//z5ef/8+Xo//Lk5//y5Of/kIKJ/xkIEP/dlYH/+8qz//vLtP/7y7T/+8y1//rHrP8XBw7/TzAgFAgM' +
      '/xYHDv/7ybL/+8y1//zNtf/8zLT/+8ix/xcGDf8BAQH/18fO/9nL0f/x4+b/8uTm//Hk5f/x4+b/8uTm//Hk5v/y5eb/8uTm' +
      '//Hj5f/n2d3/2MjQ/5qKk/8TBgz/EwoM//zMtP/7zbX/+8y0//vLtP/6y7T/GAgP/wAAAP9QLyIYCBD/HAoS//rRvv/8zbb/' +
      '+8u1//vMtf/8zrj/3ZuH/xgHDf8LAQP/6dne/9jHzv/XydD/7uDj//Lj5v/x4+X/8uPm//Hj5f/y5Ob/8+Xo/+LR1f/Yxs7/' +
      '2MjP/+na3v8fGRz/HAoT//O5of/7y7P//cy0//zLtP/7zbb/+siz/xgID/8aCg//US4kHAoT/wwECP8TDQz//Mmz//vMtf/8' +
      'zbX/+sqz//vIsv8VCQz/EwYM/wIBAv/t3+T/8ufp/9zN0//h0tf/39LX//Dj5f/x4uT/8uPm//Hj5f/cztP/39LX/+7i4v/v' +
      '4OL/69rg/yIcHv8WBw7/wn9r//zLsv/8y7T/+820//rKs//6yrX/DwwK/wsDB/8TBAz/Ui0mEgUN/xAGC/8HAgX//Miw//zM' +
      'tf/8y7T//cq0//vLtP/ruab/GgkR/xsJEP/PvcT/2czR/+bU2P/p3N//8OLl//Di5f/w4uT/8uTl//Hj5v/x5OX/8ePl//Hj' +
      '5f/m2N3/6Nzf/9jKz/8fGBz/GAcO/xQHDf/zwqz/+8qz//vLs//8y7T/+8u0//rIsf8UBQz/DgUI/x4NFf9TLSYcCRH/FxAQ' +
      '//zLs//7zLP//M21//zLtP/7zbb/3ZqF/wsCCP8VBw7/CwoK//Hi5f/z5+r/8ODj//Ll6P/bzNP/2MjQ/9jJ0P/YyM//2MjP' +
      '/9jJz//ZydD/2szR/+7e4f/w4uT/8+fq//Hk5/8UCA3/FAcN/zIhHv/emYX//My0//zMtP/7y7X//Mu1//vKtP8VDw7/EgYK' +
      '/1QtJhYHDv/8zLP//My2//3Mtf/7zLT//Mu0//vLtP+6a13/GwgQ/xYGDf8YCQ7/4NTa//Dg5P/x5Ob/8+fp//Hj5v/x4+b/' +
      '8+Xn//Lk5//y5Of/8ePm//Lk5v/x4+X/8eXn//Ll5//x4uX/49vf/xMHDP8UBg3/HAwU/8l7a//8yrP/+8u0//vMtP/8zbX/' +
      '+8u0//3LtP8ZBw//VSwoFwcN/xYIDv/8y7T/+8u0//zNtf/6y7L//M22//vNuP/7y7X/DgYJ/xMGDP8dCRH/aVhh/2pbYv/m' +
      '297/5dTZ/+/d4P/w4eT/8eTm//Di5f/w4uX/8OHk//Hi5f/v3+L/4tba/+TU1/9rXWT/ZFVc/xwKEv8WBw7/Jh4b//rMtv/8' +
      'zbb//M21//zNtf/7zLX//Mu0//vMtf8XBw7/AAAA/1YsKBYGDf8TCA7/+8qy//zNtf/8zLP//My1//vOuP/7zrf//My0/w8F' +
      'Cf8UBw3/ppKb/8W2vf/HuMD/a15m/2JTW/9kVV3/Z1lf/2NUXP9lV17/Zlhf/2ZXX/9jVFr/ZVZd/19RWP9bTlT/xLW8/8Cw' +
      'uP+ik5v/GQkP/yUdGv/8y7T/+9C6//vPuP/8zbb/+8y0//zMtv/7y7X/EgUL/xgID/9XLCgSBQv/GQkR//zNtf/7y7T//Muz' +
      '//vJsf/BdGn//tjD//vHrf8VCQ7/GQkP/56Llf+jk5z/x7nA/8W1vP/Gt77/xra+/8W1vf/Gtr3/xbW8/8W2vf/Gtr7/xra9' +
      '/8W0vP/Es7v/xba9/8Kyuv+cjJf/nY+Y/xQGDf8lHhv/+8mx//zNuP/Cem7//Mu0//zMtP/7y7T/+sq0/xsHEf8TBgz/WC0m' +
      'GgoS//fLtf/7zLX//Muz//zLtP/7zLj/u2hc/2NTTf8PBgr/FQgO/8i6wf/HuL7/w7K5/8a2vv/Ht77/xri+/8e3vv/Gtr3/' +
      'x7e+/8e3vf/Gtr3/xbS8/8W2vf/Gtr3/xbW9/8S0vP/HusD/wrK6/xAFC/8XDhH/YE5G/75uYf/8y7T/+8uz//vLtP/8y7T/' +
      '9dHA/xEGC/9ZLSYTBQz/FwsP//fUw//8zLP//c22//vIsf/6ybP/GwcQ/xgID/+cjpb/xLa9/8a0u//Ht77/xra9/8a1vf/H' +
      't77/x7i//8a2vf/HuL7/yLnA/8a2vv/HuMD/x7a+/8e1vf/Gtr3/xbS8/8S1vf/Ftr7/xLW8/xcIDv8bCRH//My3//zKsv/8' +
      'zbb/+smy//TTwv8MBwf/HAoR/1ouJBIGC/8QAgn/99LA//bKtf/3zrv/7ruj/xUHDf8VBw3/w7K5/8S1vP/Gtr3/xrW8/8a2' +
      'vf/Ftr3/x7e9/8O0u//JusD/yLi9/8e3vf/Ku8H/wK+2/8e4wP/Gtbz/xrW8/8W1vP/FtLz/xrW9/8e4wP8UBwz/GgkQ//fN' +
      'tv/30L7/9su2//fNuv8iChP/EAQK/1svIhsIEf8SBQv/FQcN/xUHDf8UBg3/EwYM/xYHDv/Ds7z/w7O6/8W1vP/Gtbz/xbS8' +
      '/8a0vf/Ftb3/vay0/xsOEv8WCA7/FAYM/xMHC//IuL7/xbS7/8W1vf/FtLv/xbS8/8W0vP/Gtr3/yLjA/xYHDf8VBw7/FAcN' +
      '/xYHDf8UBQz/FAcN/xsIEP9cNRYZCBD/xba8/8Kyuv/Ds7r/xbW8/8W0vP/FtLz/xba9/8Ozu/8QBQr/GQgP/xsJEf8WCA7/' +
      'wa+3/8S1vP/Ftbv/xbS8/8W0vP/Es7v/xbW9/8W2vv8XBw7/XTULFQcN/76wtv+5qbD/vK2z/76wtv+9rbX/vK20/7uss//A' +
      'srb/FQcO/xMFC/9dQQoWCA7/vK20/7qrsf+7rLP/wLC2/76utf+9rbT/wLC3/7yttP8RBQv/XjUKCwMG/5B4ef+Se3r/kXp5' +
      '/5J7ev+XfHv/kXl4/5J4eP+gh4j/FQcN/15BChMHDP+XgID/jXV2/5B5d/+Senj/kHh3/5B5ef+Rd3f/kXp7/xUGDf9fNQoJ' +
      'BAf//Mmx//vMtP/9zLX/+8qz//zLtf/8y7X//My2//7Tvf8UBw3/X0EKFQYN//XPuP/9zLX//Mu0//zMtf/7y7P/+8y0//zL' +
      'tf/7ybL/FQYM/2A0CxUHDv8aBRD/+8y0//vMtP/7zLP/+8y1//vLtP/6y7X/+8u1//3WwP8UBgz/YEELEwcM//jbxf/8y7P/' +
      '+sqz//zLtP/7y7P/+8uz//zMtf/8zLf/GwYP/xYHDf9hMwwSBgv/DwQK/wYEBP/7y7X//Mu0//vLtP/8zLT/+8u1//zMtv/8' +
      'y7T//9jE/xYHDf9hQQwWCA//9M65//vLs//7zLT/+8uy//vLs//7zLT//My1//vLtP8KAwb/GQgR/xYID/9iMwwXCA3/GQ0O' +
      '//vMtP/7y7T/+sux//vMtP/7zLT/+su1//zMtf/0x7L/45aD/xQGDP9iQQwTBg3/356K//fGsP/6yrL//Mu0//zMtP/7yrL/' +
      '+8uz//vMt//7yrL/GgsR/xYHDv9jMwwUBgz/HhIS//vJsf/7y7H/+8u0//vNtP/6y7P/+8y1//3Puf+1kIL/GggQ/xoJEf9j' +
      'QQwbCBL/FwgO/72ekP/6y7X/+8uz//vLtP/7zLP//c21//zMtP/7y7T/HQsT/xUGDf9kMwsVBw3/Gg4P//vLs//8zLP/+8y0' +
      '//vLs//8zbX//M23//vNtf+3k4b/FQYN/2RCCxUGDf+4m4z//Mu0//zKs//8y7P//My0//vMtP/7zLb//My1/xsJEP8VBw3/' +
      'ZTMLFAYM/xkODv/8zLT/+sq0//vMtf/7zLT/+820//zNtv/7zbX/t5GD/xUGDf9lQgsVBw3/waSW//vKsv/7y7T//My1//zM' +
      'tP/8zLT//My1//vMtP8bCxH/FQcO/2YzCxUHDf8bDhD/+8qz//rLs//7zbX//M22//vNtf/7zbX//My2/7aRhP8UBg3/ZkIL' +
      'FgYN/8Kklf/8y7P/+8u0//zLtP/8zLX/+8y1//vMs//7y7X/HQwT/xUHDv9nMwsVBw3/Gg0P//vMtf/8zbb/+822//zNtf/8' +
      'zbX//M22//vLtP+5lIb/FQYN/2dCCxYHDv/Eppf/+8u0//zMtf/8zLT//My0//zMtf/7zbf/+822/xgKEf8VBw3/aDMLEwYM' +
      '/x0PEv/GeGr/+8my//zNtv/7zbX/+822//vMtv/5z7j/h2VY/xMFDP9oQgsUBgz/b09A//zTvf/7yrP/+8uz//vNtf/8zbb/' +
      '+8u1/8JvYP8gDBT/EgYM/2kyCxoIEv8AAAD//ti+//7axf/7zLf/+8u1//vMs//7zLX/+823/4drYv8WBw3/aUMLFwcO/4Bl' +
      'Xv/7zLX/+8u0//zLs//8zbb//M64///bx//+1bv/AAAA/xsJEv9qMQ0OBQr/AAAA//rOuf/7ybL//My0//zLtf/7y7X//My3' +
      '//vMtv/7y7X/+cq2/xoLEf8VCA7/akINFAcM/xQLDv/70rj//Mu0//vLs//8y7T/+8u1//3Mtf/8y7T//Muz//XOvf8AAAD/' +
      'EQUL/2swDhcHDv8AAAD/99G9//zNtv/8y7X//My0//rLtP/8zLX/+8y1//vMtf/8zLb//Mu1/xwMEv8WBw3/a0IOFgcO/x0L' +
      'Ev/8yrL//Mu0//zLs//7y7T/+8u0//zMtf/7zLX//cu1//zMtf/1z73/EAcL/xUHDv9sMA4WBw7/AAAA//zLtP/8zLb//Mu1' +
      '//vMtf/7zLT//M21//zNtP/7zLb/+8y1//vOuf8fDBX/FwgO/2xCDhYHDv8hDBT/+822//vLtP/7y7P/+8q0//zMtP/7zLX/' +
      '+8u0//zLtf/8zLX/+8mx/w0FCf8VCA3/bTAOFAcN/wAAAP/8zrf/+8y2//zNt//7zLb/+8y1//vMtf/7zbj//M64//zNt//7' +
      'yLD/GAoQ/xYIDv9tQg4XCA7/Gw0S//vMtv/8zbf/+821//vLtP/7zLT/+8y1//zMtv/8zLX//My2//vLtP8VCQ7/FQcN/24x' +
      'DAAAAP8VCA7/FQcO/xUGDv8UBw3/FQYO/xQGDf8VBg3/FAYM/xgID/8RBQr/GAcP/25DDBgID/8SBQv/FQcO/xQGDf8UBg3/' +
      'FQYO/xUGDP8UBg3/FAYN/xUGDv8VBw3/EgUL/28xDAAAAP8aDA//GQoP/xkLDv8ZCw3/GQoO/xsJD/8ZCg7/GQoP/xYJDv8c' +
      'ChD/GQoO/29DDBcID/8aCw7/GQgO/xkLD/8ZDBD/GQwO/xkKEP8XCw//GAsR/xgKDv8YCw3/GQsQ/w==' },
    "ME-hair": { label: "及下巴短髮", slot: "hair", pixels:
      'GEIBFxgn/xk4EB0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0e' +
      'LP8aNhQdHiz/HR4s/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S' +
      '/yktUv8dHiz/HR4s/xszGh0eLP8dHiz/HR4s/x0eLP8pLVL/KS1S/yktUv8pLVL/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/' +
      'Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/yktUv8dHiz/HR4s/x0eLP8dHiz/HDMbHR4s/yktUv8pLVL/Nz1r/zc9a/83' +
      'PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8p' +
      'LVL/KS1S/x0eLP8XGCf/HTAgHR4s/x0eLP8dHiz/HR4s/yktUv83PWv/Nz1r/zc9a/9GTHz/Rkx8/zc9a/83PWv/Nz1r/zc9' +
      'a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/KS1S/x0eLP8dHiz/HR4s/x0e' +
      'LP8eMCAdHiz/KS1S/yktUv83PWv/Nz1r/zc9a/83PWv/Rkx8/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r' +
      '/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/HR4s/x8uJB0eLP8dHiz/' +
      'HR4s/yktUv83PWv/Nz1r/zc9a/83PWv/Rkx8/0ZMfP9GTHz/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/' +
      'Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/x0eLP8dHiz/HR4s/yAtJh0eLP8d' +
      'Hiz/KS1S/yktUv83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/9GTHz/Rkx8/0ZMfP9GTHz/Nz1r/zc9a/83PWv/Nz1r/zc9a/83' +
      'PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/KS1S/x0eLP8d' +
      'Hiz/IS0mHR4s/yktUv83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/0ZMfP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9' +
      'a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/yktUv83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/ykt' +
      'Uv8pLVL/KS1S/x0eLP8iLCgdHiz/HR4s/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8pLVL/KS1S' +
      '/yktUv8pLVL/KS1S/yktUv8pLVL/Nz1r/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv83PWv/Nz1r' +
      '/zc9a/83PWv/Nz1r/yktUv8pLVL/Fxgn/x0eLP8dHiz/IywoHR4s/yktUv83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/' +
      'KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/' +
      'KS1S/yktUv8pLVL/KS1S/yktUv83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/HR4s/yQsKB0eLP8pLVL/KS1S/0ZMfP9G' +
      'THz/Rkx8/zc9a/8pLVL/KS1S/yktUv8pLVL/HR4s/x0eLP8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8p' +
      'LVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/0hOgP83PWv/Nz1r/yktUv8pLVL/KS1S/x0eLP8l' +
      'KwwdHiz/HR4s/yktUv9GTHz/Rkx8/0ZMfP9GTHz/KS1S/yktUv8pLVL/KS1S/x0eLP8lOB0dHiz/HR4s/yktUv9FS3//KS1S' +
      '/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/HR4s/x0eLP8dHiz/KS1S/yktUv8pLVL/KS1S/yktUv9IToD/SE6A' +
      '/0hOgP83PWv/KS1S/yktUv8dHiz/HR4s/yYrCx0eLP8pLVL/KS1S/0ZMfP9GTHz/Rkx8/0ZMfP8pLVL/KS1S/yktUv8dHiz/' +
      'JjkNHR4s/yktUv9FS3//KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8dHiz/HR4s/yZHDh0eLP8dHiz/KS1S/ykt' +
      'Uv8pLVL/KS1S/0hOgP9IToD/SE6A/0hOgP8pLVL/KS1S/yktUv8dHiz/JysLHR4s/yktUv9GTHz/Rkx8/0ZMfP9GTHz/KS1S' +
      '/yktUv8pLVL/KS1S/x0eLP8nOQwdHiz/KS1S/yktUv9FS3//KS1S/yktUv8gI0T/KS1S/yktUv8pLVL/KS1S/x0eLP8nSA0d' +
      'Hiz/HR4s/yktUv8pLVL/KS1S/yktUv9IToD/SE6A/0hOgP8pLVL/KS1S/xcYJ/8dHiz/KCsLHR4s/yktUv9GTHz/Rkx8/0ZM' +
      'fP9GTHz/KS1S/yktUv8pLVL/HR4s/x0eLP8oOQwdHiz/HR4s/yktUv9FS3//KS1S/yktUv8pLVL/ICNE/yktUv8pLVL/HR4s' +
      '/x0eLP8oSQwdHiz/HR4s/x0eLP8pLVL/KS1S/0hOgP9IToD/SE6A/0hOgP8pLVL/Fxgn/x0eLP8pKwodHiz/KS1S/0ZMfP9G' +
      'THz/Rkx8/0ZMfP8pLVL/KS1S/yktUv8dHiz/KToKHR4s/yktUv8pLVL/RUt//yktUv8pLVL/ICNE/yktUv8pLVL/HR4s/ylL' +
      'Ch0eLP8dHiz/KS1S/0hOgP9IToD/SE6A/0hOgP8pLVL/KS1S/x0eLP8qKwodHiz/KS1S/0ZMfP9GTHz/Rkx8/yktUv8pLVL/' +
      'HR4s/x0eLP8dHiz/KjoKHR4s/yktUv8pLVL/RUt//yktUv8pLVL/ICNE/yktUv8pLVL/HR4s/ypMCR0eLP8dHiz/KS1S/0hO' +
      'gP9IToD/SE6A/yktUv8pLVL/HR4s/ysrCB0eLP8pLVL/KS1S/0ZMfP9GTHz/KS1S/x0eLP8dHiz/KzoKHR4s/x0eLP8pLVL/' +
      'KS1S/0VLf/8gI0T/KS1S/yktUv8dHiz/HR4s/ytNCB0eLP8pLVL/SE6A/0hOgP9IToD/KS1S/yktUv9GTHz/LCsHHR4s/ykt' +
      'Uv8pLVL/KS1S/yktUv8pLVL/HR4s/yw7CB0eLP8pLVL/KS1S/0VLf/8gI0T/KS1S/yktUv8dHiz/LE4HHR4s/yktUv8pLVL/' +
      'KS1S/yktUv8pLVL/Rkx8/y0rBx0eLP8pLVL/KS1S/yktUv8pLVL/KS1S/x0eLP8tOwgdHiz/HR4s/yktUv8pLVL/KS1S/x0e' +
      'LP8dHiz/HR4s/y1OBx0eLP8pLVL/KS1S/yktUv8pLVL/KS1S/0ZMfP8uKwcdHiz/KS1S/yktUv8pLVL/KS1S/yktUv8dHiz/' +
      'LjwGHR4s/x0eLP8pLVL/KS1S/x0eLP8XGCf/Lk4HHR4s/yktUv8pLVL/KS1S/yktUv8pLVL/Rkx8/y8sBkZMfP8pLVL/KS1S' +
      '/zc9a/8dHiz/HR4s/y89BB0eLP8dHiz/HR4s/x0eLP8vTgYdHiz/KS1S/yktUv8pLVL/KS1S/0ZMfP8wLAVGTHz/KS1S/ykt' +
      'Uv83PWv/HR4s/zA+Ax0eLP8dHiz/HR4s/zBOBh0eLP8pLVL/KS1S/yktUv8pLVL/Rkx8/zEsBUZMfP8pLVL/KS1S/yktUv8d' +
      'Hiz/MU4GHR4s/yktUv8pLVL/KS1S/yktUv9GTHz/MiwFRkx8/yktUv8pLVL/KS1S/x0eLP8yTQcdHiz/HR4s/0ZMfP8pLVL/' +
      'KS1S/yktUv9GTHz/MysGRkx8/0ZMfP9GTHz/Rkx8/yktUv8dHiz/M00HHR4s/zc9a/9GTHz/Rkx8/yktUv8dHiz/Rkx8/zQt' +
      'BEZMfP9GTHz/Rkx8/x0eLP80TQYdHiz/Nz1r/0ZMfP9GTHz/Nz1r/x0eLP81LQVGTHz/Rkx8/0ZMfP8dHiz/HR4s/zVNBh0e' +
      'LP83PWv/Rkx8/0ZMfP83PWv/HR4s/zYtBUZMfP83PWv/Rkx8/yktUv8dHiz/NkwHHR4s/x0eLP8pLVL/KS1S/0ZMfP8pLVL/' +
      'HR4s/zctBUZMfP8dHiz/Nz1r/zc9a/8dHiz/N0wHHR4s/zc9a/8pLVL/KS1S/zc9a/8dHiz/HR4s/zguBR0eLP8dHiz/Nz1r' +
      '/x0eLP8pLVL/OEwGHR4s/yktUv8pLVL/Nz1r/yktUv8dHiz/OS8DHR4s/zc9a/8dHiz/OUwFHR4s/yktUv8pLVL/Nz1r/x0e' +
      'LP86LwQdHiz/Nz1r/x0eLP8dHiz/OksGHR4s/x0eLP8pLVL/Nz1r/yktUv8dHiz/Oy8FHR4s/zc9a/83PWv/HR4s/x0eLP87' +
      'SwYdHiz/KS1S/yktUv83PWv/HR4s/x0eLP88MAUdHiz/HR4s/yktUv8dHiz/HR4s/zxKBh0eLP8dHiz/KS1S/yktUv8dHiz/' +
      'HR4s/z0xBR0eLP8dHiz/HR4s/x0eLP8dHiz/PUkGHR4s/x0eLP8pLVL/HR4s/x0eLP8dHiz/PjMDHR4s/x0eLP8dHiz/PkkE' +
      'HR4s/x0eLP8dHiz/HR4s/w==',
      back:
      'IUcBFxgn/yI2FBcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcY' +
      'J/8XGCf/ICNE/xcYJ/8XGCf/IzUXFxgn/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/Fxgn/xcYJ/8kNBoXGCf/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8XGCf/' +
      'Fxgn/yUzHBcYJ/8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/xcYJ/8mMh4XGCf/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/xcYJ/8nMSEXGCf/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/Fxgn/xcYJ/8oMCMXGCf/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/Fxgn/ykvJTc9a/8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/xcYJ/8qLiY3PWv/Nz1r/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/zc9a/8gI0T/Fxgn/yssKRcYJ/8gI0T/Nz1r/zc9a/83PWv/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP83PWv/Nz1r/yAjRP8XGCf/LCsqHR4s/yAjRP83PWv/' +
      'Nz1r/zc9a/83PWv/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP83PWv/' +
      'Nz1r/yAjRP8dHiz/LSsqHR4s/yAjRP83PWv/Nz1r/zc9a/83PWv/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/Nz1r/zc9a/8dHiz/LiosHR4s/xcYJ/83PWv/Nz1r/zc9a/83PWv/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/zc9a/83PWv/ICNE/x0e' +
      'LP8vKS4dHiz/Fxgn/yAjRP83PWv/Nz1r/zc9a/83PWv/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/zc9a/83PWv/Nz1r/yAjRP8dHiz/MCkuHR4s/xcYJ/8gI0T/Nz1r/zc9a/83PWv/' +
      'Nz1r/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP83PWv/' +
      'Nz1r/zc9a/8gI0T/HR4s/zEpLh0eLP8XGCf/Nz1r/zc9a/83PWv/Nz1r/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/Nz1r/zc9a/83PWv/ICNE/x0eLP8yKS4dHiz/Fxgn/zc9' +
      'a/83PWv/Nz1r/zc9a/8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/zc9a/83PWv/Nz1r/zc9a/8dHiz/MykuHR4s/yAjRP83PWv/Nz1r/zc9a/8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/Nz1r/zc9a/83PWv/HR4s' +
      '/zQpLh0eLP8dHiz/Nz1r/zc9a/83PWv/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/zc9a/83PWv/HR4s/x0eLP81KS4dHiz/HR4s/zc9a/83PWv/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP83' +
      'PWv/Nz1r/x0eLP8dHiz/NikuHR4s/x0eLP83PWv/Nz1r/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/Nz1r/zc9a/8dHiz/HR4s/zcpLh0eLP83PWv/Nz1r' +
      '/zc9a/8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/zc9a/83PWv/Nz1r/x0eLP84KS4dHiz/Nz1r/0FHeP83PWv/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/Nz1r/0FHeP8dHiz/' +
      'OSkuHR4s/zc9a/9BR3j/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/zc9a/9BR3j/HR4s/zopLh0eLP83PWv/QUd4/yAjRP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP83PWv/QUd4/x0eLP87KS4dHiz/QUd4/zc9a/8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/Nz1r/zc9a/8dHiz/PCkuHR4s/0FHeP83PWv/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/zc9a/83PWv/HR4s/z0pLh0eLP9BR3j/Nz1r/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP83PWv/Nz1r/x0eLP8+' +
      'KS4dHiz/QUd4/zc9a/8gI0T/HR4s/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/x0eLP8gI0T/Nz1r/0FHeP8dHiz/PykuHR4s/zc9a/9BR3j/ICNE/x0eLP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8dHiz/ICNE' +
      '/zc9a/9BR3j/HR4s/0ApLh0eLP83PWv/QUd4/yAjRP8dHiz/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/HR4s/yAjRP9BR3j/Nz1r/x0eLP9BKS4dHiz/Nz1r/zc9a/9B' +
      'R3j/HR4s/yAjRP8gI0T/ICNE/yAjRP8XGCf/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/x0eLP8gI0T/QUd4/zc9a/8dHiz/QikuHR4s/yAjRP8gI0T/QUd4/x0eLP8gI0T/ICNE/x0eLP8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcY' +
      'J/8XGCf/Fxgn/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8dHiz/ICNE/yAjRP8dHiz/Nz1r/zc9a/8gI0T/HR4s/0Mp' +
      'Dx0eLP8dHiz/ICNE/yAjRP8dHiz/ICNE/yAjRP8dHiz/ICNE/yAjRP8gI0T/ICNE/yAjRP8XGCf/Fxgn/0NIDxcYJ/8XGCf/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8dHiz/ICNE/yAjRP8dHiz/Nz1r/xcYJ/8dHiz/HR4s/0QqDR0eLP8dHiz/ICNE/x0eLP8g' +
      'I0T/ICNE/x0eLP8gI0T/ICNE/yAjRP8gI0T/Fxgn/xcYJ/9ESQ0XGCf/Fxgn/xcYJ/8gI0T/ICNE/yAjRP8dHiz/ICNE/yAj' +
      'RP8dHiz/Fxgn/x0eLP8dHiz/RSsLHR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP9FSgsdHiz/' +
      'HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/0YtBB0eLP8dHiz/HR4s/xcYJ/9GTgQXGCf/HR4s/x0e' +
      'LP8dHiz/' },
    "ME-face": { label: "監察者五官", slot: "face", pixels:
      'LDMDHjWH/x41h/84VqH/LEoDOFah/x41h/8eNYf/LTUDHjWH/x41h/8eNYf/LUgDHjWH/x41h/8eNYf/LjgCHjWH/zhWof8u' +
      'RgI4VqH/HjWH/y86Ah41h/8eNYf/L0QCHjWH/x41h/8wMgcgITv/ICE7/yAhO/8gITv/ICE7/yAhO/8gITv/MEcHICE7/yAh' +
      'O/8gITv/ICE7/yAhO/8gITv/ICE7/zEyCiAhO/8gITv/ICE7/yAhO/8gITv/ICE7/yAhO/8gITv/ICE7/yAhO/8xRAogITv/' +
      'ICE7/yAhO/8gITv/ICE7/yAhO/8gITv/ICE7/yAhO/8gITv/MjIKICE7/yAhO/8gITv/GkKr/xpCq//8+////Pv//yAhO/8g' +
      'ITv/ICE7/zJECiAhO/8gITv/ICE7//z7///8+///GkKr/xpCq/8gITv/ICE7/yAhO/8zMgv/9O3///Tt/yAhO/8aQqv/GkKr' +
      '//z7///8+///GkKr/xpCq/8gITv/ICE7/zNDCyAhO/8gITv/GkKr/xpCq//8+////Pv//xpCq/8aQqv/ICE7///07f//9O3/' +
      'NDIK//Tt///07f8gITv/GkKr/xpCq/8nmef/GkKr/xpCq/8aQqv///Tt/zRECv/07f8aQqv/GkKr/xpCq/8nmef/GkKr/xpC' +
      'q/8gITv///Tt///07f81Mwj/9O3/ICE7/xpCq/8nmef/J5nn/yeZ5/8nmef/GkKr/zVFCBpCq/8nmef/J5nn/yeZ5/8nmef/' +
      'GkKr/yAhO///9O3/NjMI//Tt///07f8aQqv/acf1/yeZ5/9px/X/J5nn///07f82RQj/9O3/J5nn/2nH9f8nmef/acf1/xpC' +
      'q///9O3///Tt/zc1Bv/07f8aQqv/GkKr/yeZ5/8aQqv///Tt/zdFBv/07f8aQqv/J5nn/xpCq/8aQqv///Tt/zkzBP+puv//' +
      'qbr//6m6//+puv85SQT/qbr//6m6//+puv//qbr/OjME/6m6//+puv//qbr//6m6/zpJBP+puv//qbr//6m6//+puv89PgOa' +
      'WlP/mlpT/5paU/8=' },
    "ME-bottom": { label: "短裙", slot: "bottom", pixels:
      'VzYUFxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8X' +
      'GCf/Fxgn/xcYJ/9YNRYXGCf/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/ykt' +
      'Uv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8XGCf/WTQYFxgn/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S' +
      '/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8XGCf/WjMaFxgn/yktUv8pLVL/' +
      'KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/' +
      'KS1S/yktUv8pLVL/KS1S/xcYJ/9bMxoXGCf/KS1S/zc9a/83PWv/Nz1r/zc9a/8gI0T/KS1S/ztAbv8pLVL/KS1S/yktUv8p' +
      'LVL/KS1S/yktUv83PGn/Nzxp/zc8af83PGn/KS1S/yktUv83PWv/Nz1r/zc9a/8pLVL/Fxgn/1wyHBcYJ/8pLVL/KS1S/zc9' +
      'a/83PWv/Nz1r/zc9a/8gI0T/KS1S/ztAbv87QG7/O0Bu/ztAbv8pLVL/ICNE/yktUv83PGn/Nzxp/zc8af83PGn/ICNE/ykt' +
      'Uv83PWv/Nz1r/zc9a/8pLVL/KS1S/xcYJ/9dMhwXGCf/KS1S/zc9a/83PWv/Nz1r/zc9a/8gI0T/KS1S/ztAbv87QG7/O0Bu' +
      '/ztAbv87QG7/KS1S/yAjRP8pLVL/Nzxp/zc8af83PGn/Nzxp/zc8af8gI0T/KS1S/zc9a/83PWv/Nz1r/yktUv8XGCf/XjEe' +
      'Fxgn/yktUv8pLVL/Nz1r/zc9a/83PWv/Nz1r/yAjRP8pLVL/O0Bu/ztAbv87QG7/O0Bu/ztAbv8pLVL/ICNE/yktUv83PGn/' +
      'Nzxp/zc8af83PGn/Nzxp/yAjRP8pLVL/Nz1r/zc9a/83PWv/KS1S/yktUv8XGCf/XzEeFxgn/yktUv83PWv/Nz1r/zc9a/83' +
      'PWv/Nz1r/yAjRP8pLVL/O0Bu/ztAbv87QG7/O0Bu/ztAbv8pLVL/ICNE/yktUv8pLVL/Nzxp/zc8af83PGn/Nzxp/zc8af8g' +
      'I0T/Nz1r/zc9a/83PWv/Nz1r/yktUv8XGCf/YDAgFxgn/yktUv8pLVL/Nz1r/zc9a/83PWv/Nz1r/yAjRP8pLVL/O0Bu/ztA' +
      'bv87QG7/O0Bu/ztAbv87QG7/KS1S/yAjRP8pLVL/KS1S/zc8af83PGn/Nzxp/zc8af83PGn/ICNE/yktUv83PWv/Nz1r/zc9' +
      'a/8pLVL/KS1S/xcYJ/9hLyIXGCf/KS1S/yktUv83PWv/Nz1r/zc9a/83PWv/Nz1r/yAjRP8pLVL/O0Bu/ztAbv87QG7/O0Bu' +
      '/ztAbv87QG7/KS1S/yAjRP8pLVL/KS1S/zc8af83PGn/Nzxp/zc8af83PGn/ICNE/yktUv83PWv/Nz1r/zc9a/83PWv/KS1S' +
      '/yktUv8XGCf/YjAgKS1S/yktUv83PWv/Nz1r/zc9a/83PWv/Nz1r/yAjRP8pLVL/O0Bu/ztAbv87QG7/O0Bu/ztAbv87QG7/' +
      'KS1S/yAjRP8pLVL/KS1S/zc8af83PGn/Nzxp/zc8af83PGn/Nzxp/yAjRP8pLVL/KS1S/zc9a/8pLVL/KS1S/xcYJ/9jMCAX' +
      'GCf/Fxgn/yQnRv8kJ0b/JCdG/yQnRv8kJ0b/JCdG/yQnRv8kJ0b/O0Bu/ztAbv87QG7/O0Bu/ztAbv8pLVL/ICNE/yktUv8p' +
      'LVL/Nzxp/zc8af83PGn/Nzxp/zc8af8kJ0b/JCdG/yQnRv8kJ0b/JCdG/xcYJ/8XGCf/Fxgn/2QzGRcYJ/8XGCf/Fxgn/xcY' +
      'J/8XGCf/Fxgn/xcYJ/8kJ0b/JCdG/yQnRv8kJ0b/JCdG/yQnRv8kJ0b/JCdG/yQnRv8kJ0b/JCdG/yQnRv8kJ0b/JCdG/xcY' +
      'J/8XGCf/Fxgn/xcYJ/9lPAkXGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8=' },
    "ME-top": { label: "警察制服", slot: "top", pixels:
      'RDoDTFR+/0xUfv9MVH7/REQDTFR+/0xUfv9MVH7/RTkFHR4s/0xUfv/GzvD/TFR+/0xUfv9FQwVMVH7/TFR+/8bO8P/GzvD/' +
      'TFR+/0Y2CR0eLP8dHiz/HR4s/0xUfv/GzvD/xs7w/8bO8P9MVH7/TFR+/0ZCCExUfv9MVH7/xs7w/8bO8P/GzvD/TFR+/0xU' +
      'fv8XGCf/RzULHR4s/x0eLP+ttdv/rbXb/0xUfv/GzvD/xs7w/8bO8P/GzvD/TFR+/0xUfv9HQQpMVH7/TFR+/8bO8P/GzvD/' +
      'xs7w/8bO8P/GzvD/TFR+/6212/8XGCf/SDQZHR4s/x0eLP+ttdv/rbXb/6212/9MVH7/xs7w/8bO8P/GzvD/xs7w/8bO8P9M' +
      'VH7/TFR+/0xUfv/GzvD/xs7w/8bO8P/GzvD/xs7w/8bO8P+ttdv/rbXb/6212/8XGCf/Fxgn/0kyHBcYJ/8XGCf/HR4s/x0e' +
      'LP+ttdv/rbXb/6212/9MVH7/xs7w/8bO8P/GzvD/xs7w/0xUfv9MVH7/TFR+/0xUfv9MVH7/xs7w/8bO8P/GzvD/xs7w/0xU' +
      'fv+ttdv/rbXb/3iFtv+ttdv/Fxgn/xcYJ/9KMR4XGCf/Fxgn/32JvP/a4Pf/rbXb/6212/+ttdv/rbXb/0xUfv/GzvD/xs7w' +
      '/8bO8P9MVH7/TFR+/2Z1pv/G0O//rbXb/0xUfv9MVH7/xs7w/8bO8P/GzvD/TFR+/6212/+ttdv/eIW2/3iFtv/W3fX/Fxgn' +
      '/xcYJ/9LMR4XGCf/rbXb/9rg9/99ibz/fYm8/6212/+ttdv/rbXb/6212/9MVH7/xs7w/0xUfv+ttdv/rbXb/2Z1pv/G0O//' +
      'rbXb/6212/+ttdv/TFR+/8bO8P9MVH7/rbXb/6212/+ttdv/eIW2/3iFtv94hbb/1t31/xcYJ/9MMCAXGCf/rbXb/32JvP/a' +
      '4Pf/fYm8/32JvP+ttdv/rbXb/6212/+ttdv/rbXb/0xUfv+ttdv/rbXb/6212/9mdab/xtDv/yMsS/+ttdv/rbXb/6212/9M' +
      'VH7/rbXb/6212/+ttdv/rbXb/3iFtv94hbb/eIW2/9bd9f8XGCf/Fxgn/00vIhcYJ/+ttdv/rbXb/9rg9/99ibz/fYm8/32J' +
      'vP+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/9mdab/xtDv/6212/+ttdv/rbXb/6212/+ttdv/rbXb/621' +
      '2/+ttdv/rbXb/3iFtv94hbb/eIW2/3iFtv/W3fX/Fxgn/xcYJ/9OLyIXGCf/rbXb/9rg9/99ibz/fYm8/32JvP99ibz/rbXb' +
      '/1hmkP9YZpD/WGaQ/1hmkP9YZpD/WGaQ/6212/+ttdv/ZnWm/8bQ7/+ttdv/rbXb/6212/9YZpD/WGaQ/1hmkP9YZpD/WGaQ' +
      '/1hmkP94hbb/eIW2/3iFtv94hbb/eIW2/9bd9f8XGCf/Ty4kFxgn/6212/+ttdv/fYm8/32JvP99ibz/fYm8/32JvP+ttdv/' +
      'WGaQ/8HN7//Bze//wc3v/8HN7/9YZpD/rbXb/6212/9mdab/xtDv/6212/+ttdv/rbXb/1hmkP/Bze//wc3v/8HN7//Bze//' +
      'WGaQ/3iFtv94hbb/eIW2/3iFtv94hbb/eIW2/6212/8XGCf/UC0lFxgn/6212/+ttdv/rbXb/32JvP99ibz/fYm8/32JvP99' +
      'ibz/rbXb/1hmkP/Bze//wc3v/8HN7//Bze//WGaQ/6212/+ttdv/ZnWm/8bQ7/8jLEv/rbXb/6212/9YZpD/wc3v/8HN7//B' +
      'ze//wc3v/1hmkP94hbb/eIW2/3iFtv94hbb/eIW2/3iFtv94hbb/Fxgn/1EuJRcYJ/99ibz/fYm8/32JvP99ibz/Fxgn/32J' +
      'vP+ttdv/rbXb/3SBq/90gav/dIGr/3SBq/90gav/dIGr/6212/+ttdv/ZnWm/8bQ7/+ttdv/rbXb/6212/90gav/dIGr/3SB' +
      'q/90gav/dIGr/3SBq/94hbb/eIW2/xcYJ/94hbb/eIW2/3iFtv94hbb/rbXb/xcYJ/9SLiQXGCf/Fxgn/xcYJ/99ibz/fYm8' +
      '/xcYJ/99ibz/rbXb/6212/9YZpD/WGaQ/8HN7//Bze//WGaQ/1hmkP+ttdv/rbXb/2Z1pv/G0O//rbXb/6212/+ttdv/WGaQ' +
      '/1hmkP/Bze//wc3v/1hmkP9YZpD/eIW2/3iFtv8XGCf/fYm8/3iFtv+ttdv/rbXb/xcYJ/9TMSEXGCf/HR4s/xcYJ/+ttdv/' +
      'rbXb/6212/+ttdv/rbXb/1hmkP9YZpD/rbXb/6212/+ttdv/rbXb/2Z1pv/G0O//rbXb/6212/+ttdv/rbXb/6212/9YZpD/' +
      'WGaQ/6212/94hbb/eIW2/3iFtv8XGCf/fYm8/32JvP99ibz/Fxgn/x0eLP9UMx4XGCf/Fxgn/6212/+ttdv/rbXb/6212/+t' +
      'tdv/rbXb/6212/+ttdv/rbXb/6212/9mdab/xtDv/yMsS/+ttdv/rbXb/6212/+ttdv/rbXb/6212/94hbb/eIW2/3iFtv8X' +
      'GCf/Fxgn/32JvP99ibz/HR4s/x0eLP9VNBwXGCf/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/2Z1' +
      'pv/G0O//rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/3iFtv94hbb/eIW2/xcYJ/99ibz/HR4s/x0eLP8dHiz/VjQaFxgn' +
      '/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/9mdab/xtDv/6212/+ttdv/rbXb/6212/+ttdv/rbXb' +
      '/6212/94hbb/eIW2/3iFtv8dHiz/HR4s/x0eLP9XNBgXGCf/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/' +
      'rbXb/2Z1pv/G0O//IyxL/6212/+ttdv/rbXb/6212/+ttdv/eIW2/3iFtv94hbb/rbXb/xcYJ/9YNBgXGCf/Fxgn/6212/+t' +
      'tdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/2Z1pv/G0O//rbXb/6212/+ttdv/rbXb/3iFtv94hbb/eIW2/3iFtv+t' +
      'tdv/Fxgn/xcYJ/9ZNhQXGCf/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/621' +
      '2/+ttdv/rbXb/6212/+ttdv/Fxgn/1o3EhcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn' +
      '/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/w==' },
    "ME-belt": { label: "警察腰帶", slot: "belt", pixels:
      'VjUWFxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf//+CK///giv//4Ir//+CK/+yvSf8XGCf/Fxgn/xcYJ/8X' +
      'GCf/Fxgn/xcYJ/8XGCf/Fxgn/1c1FxcYJ/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Fxgn/+yvSf8qJjn/KiY5/yom' +
      'Of/sr0n/Fxgn/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yAjRP8XGCf/WDQZFxgn/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE' +
      '/yAjRP8gI0T/Fxgn/+yvSf8qJjn/KiY5/yomOf/sr0n/Fxgn/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/Fxgn' +
      '/1k1FyAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/Fxgn/+yvSf/sr0n/7K9J/+yvSf/sr0n/Fxgn/yAjRP8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8XGCf/WjUWFxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8X' +
      'GCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/w==' },
    "ME-shoes": { label: "包鞋", slot: "shoes", pixels:
      'aDsBFxgn/2hEARcYJ/9pMgsXGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8pLVL/Fxgn/2lDCxcYJ/8pLVL/' +
      'Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/ajENFxgn/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8p' +
      'LVL/KS1S/yktUv8XGCf/Fxgn/2pCDRcYJ/8XGCf/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/xcY' +
      'J/9rMA4XGCf/KS1S/yktUv93fan/d32p/3d9qf83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8pLVL/Fxgn/2tCDhcYJ/8pLVL/' +
      'KS1S/yktUv8pLVL/Nz1r/zc9a/83PWv/d32p/3d9qf93fan/KS1S/yktUv8XGCf/bDAOFxgn/yktUv83PWv/W2SV/zc9a/83' +
      'PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/xcYJ/9sQg4XGCf/KS1S/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9' +
      'a/83PWv/W2SV/zc9a/8pLVL/Fxgn/20wDhcYJ/8pLVL/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r' +
      '/yktUv8XGCf/bUIOFxgn/yktUv83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/xcYJ/9uMA4X' +
      'GCf/KS1S/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/Fxgn/25CDhcYJ/8pLVL/Nz1r/zc9' +
      'a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8XGCf/bzAOFxgn/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF' +
      '/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/xcYJ/9vQg4XGCf/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/' +
      'IydF/yMnRf8jJ0X/Fxgn/3AwDRcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/9w' +
      'Qw0XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/' },
    "ME-hat": { label: "警察帽", slot: "hat", pixels:
      'CzwJFxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/DDoNFxgn/xcYJ/8XGCf/KS1S/yktUv8pLVL/KS1S/ykt' +
      'Uv8pLVL/KS1S/xcYJ/8XGCf/Fxgn/w04ERcYJ/8XGCf/Fxgn/yktUv9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A' +
      '/0hNgP8pLVL/Fxgn/xcYJ/8XGCf/DjYVFxgn/xcYJ/8XGCf/SE2A/0hNgP9ITYD/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/' +
      'KS1S/yktUv8pLVL/SE2A/0hNgP8pLVL/KS1S/xcYJ/8XGCf/DzQaFxgn/xcYJ/8XGCf/SE2A/0hNgP8pLVL/KS1S/yktUv8p' +
      'LVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/0hNgP9ITYD/SE2A/yktUv8XGCf/Fxgn/xcYJ/8Q' +
      'Mh4XGCf/Fxgn/xcYJ/9ITYD/SE2A/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/ykt' +
      'Uv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv9ITYD/SE2A/yktUv8pLVL/Fxgn/xcYJ/8RMCIXGCf/Fxgn/xcYJ/9ITYD/SE2A' +
      '/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S' +
      '/yktUv8pLVL/KS1S/yktUv8pLVL/SE2A/0hNgP8pLVL/KS1S/xcYJ/8XGCf/Ei8kFxgn/xcYJ/8pLVL/SE2A/yktUv8pLVL/' +
      'KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/' +
      'KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/0hNgP9ITYD/KS1S/yktUv8XGCf/Ey4nFxgn/xcYJ/8pLVL/SE2A/yktUv8p' +
      'LVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/Fxgn/yktUv8pLVL/KS1S/yktUv8p' +
      'LVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/0hNgP9ITYD/KS1S/xcYJ/8XGCf/FC0pFxgn/xcY' +
      'J/8pLVL/SE2A/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/xcYJ/8XGCf/Fxgn/+yv' +
      'Sf8XGCf/Fxgn/xcYJ/8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/0hN' +
      'gP8pLVL/KS1S/xcYJ/8VKywXGCf/Fxgn/xcYJ/9ITYD/SE2A/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S' +
      '/yktUv8pLVL/KS1S/yktUv8XGCf//9R5///mk///1Hn/7K9J/+yvSf8XGCf/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S' +
      '/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/SE2A/0hNgP8pLVL/Fxgn/xYpMBcYJ/8XGCf/Fxgn/0hNgP9ITYD/' +
      'KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/Fxgn///Uef//5pP/' +
      '/9R5/+yvSf/sr0n/Fxgn/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/' +
      'KS1S/yktUv8pLVL/SE2A/yktUv8XGCf/Fxgn/xcoMhcYJ/8XGCf/SE2A/0hNgP8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8p' +
      'LVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/xcYJ///1Hn//9R5///Uef/sr0n/7K9J/xcYJ/8p' +
      'LVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv9I' +
      'TYD/SE2A/yktUv8XGCf/GCczFxgn/0hNgP9ITYD/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/ykt' +
      'Uv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/xcYJ//sr0n//9R5///Uef/sr0n/7K9J/xcYJ/8pLVL/KS1S/ykt' +
      'Uv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/0hN' +
      'gP8XGCf/GSc0Fxgn/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S' +
      '/yktUv8pLVL/ICNE/yAjRP8gI0T/ICNE/yAjRP8XGCf/7K9J///Uef/sr0n/Fxgn/yAjRP8gI0T/ICNE/yAjRP8gI0T/KS1S' +
      '/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/Fxgn' +
      '/xonNBcYJ/8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8gI0T/' +
      'ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/xcYJ//sr0n/Fxgn/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/' +
      'ICNE/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/xcYJ/8bJzQX' +
      'GCf/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/Fxgn/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8g' +
      'I0T/ICNE/yAjRP8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/ICNE/yktUv8XGCf/HCczFxgn/ykt' +
      'Uv8pLVL/ICNE/yktUv8pLVL/KS1S/yktUv8pLVL/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/xcYJ/8XGCf/Fxgn/xcY' +
      'J/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8gI0T/ICNE/yAj' +
      'RP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8XGCf/HSczFxgn/yktUv8pLVL/ICNE' +
      '/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf///Cg///woP//8KD///Cg///woP//8KD///Cg' +
      '///woP//8KD///Cg///woP//8KD///Cg///woP//8KD///Cg///woP//8KD//89o/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn' +
      '/xcYJ/8XGCf/ICNE/yAjRP8gI0T/ICNE/yAjRP8gI0T/ICNE/yAjRP8XGCf/HiczFxgn/xcYJ/8pLVL/KS1S/yAjRP8XGCf/' +
      'Fxgn/xcYJ/8gI0T/Fxgn/xcYJ///z2j//89o///woP//8KD//89o///PaP//z2j//89o///PaP//z2j//89o///PaP//z2j/' +
      '/89o///PaP//z2j//89o///PaP//z2j//89o///PaP//z2j//89o///PaP//z2j//89o///PaP//z2j//89o///PaP8XGCf/' +
      'Fxgn/xcYJ/8XGCf/Fxgn/yAjRP8gI0T/ICNE/yAjRP8XGCf/HygxFxgn/yktUv8pLVL/Fxgn/xcYJ///8KL/Fxgn/xcYJ///' +
      'z2j//89o///PaP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83' +
      'PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv//89o///PaP8XGCf/Fxgn///wov8X' +
      'GCf/Fxgn/yAjRP8gI0T/Fxgn/yAoMRcYJ/8XGCf/KS1S/xcYJ//sr0n/7K9J/+yvSf8XGCf/Nz1r/zc9a/83PWv/Nz1r/zc9' +
      'a/83PWv/Nz1r/zc9a/83PWv/RUl3/0VJd/9FSXf/RUl3/0VJd/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9' +
      'a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Fxgn/+yvSf/sr0n/7K9J/xcYJ/8gI0T/ICNE/xcY' +
      'J/8hKS8XGCf/Fxgn/xcYJ/8XGCf/7K9J/xcYJ/8XGCf/Nz1r/zc9a/83PWv/Nz1r/zc9a/9FSXf/RUl3/0VJd/9FSXf/RUl3' +
      '/4WJsf+FibH/RUl3/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r' +
      '/zc9a/83PWv/Nz1r/zc9a/83PWv/Fxgn/xcYJ//sr0n/Fxgn/xcYJ/8gI0T/Fxgn/yIrKxcYJ/8XGCf/Fxgn/xcYJ/83PWv/' +
      'Nz1r/zc9a/83PWv/RUl3/0VJd/9FSXf/RUl3/0VJd/9FSXf/hYmx/0VJd/9FSXf/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/' +
      'Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/xcYJ/8XGCf/' +
      'Fxgn/xcYJ/8jLCkXGCf/Fxgn/xcYJ/83PWv/Nz1r/0VJd/9FSXf/RUl3/0VJd/9FSXf/RUl3/0VJd/+FibH/RUl3/zc9a/83' +
      'PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83' +
      'PWv/Nz1r/zc9a/83PWv/Nz1r/xcYJ/8XGCf/Fxgn/yQuJBcYJ/8XGCf/Nz1r/zc9a/83PWv/RUl3/0VJd/9FSXf/RUl3/4WJ' +
      'sf9FSXf/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9' +
      'a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8XGCf/Fxgn/yUwIRcYJ/83PWv/Nz1r/zc9a/83PWv/RUl3/zc9a/83PWv/Nz1r' +
      '/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r' +
      '/1BWiv9QVor/UFaK/xcYJ/8XGCf/Fxgn/yYxHxcYJ/8XGCf/Fxgn/xcYJ/8XGCf/UFaK/1BWiv9QVor/UFaK/1BWiv9QVor/' +
      'UFaK/1BWiv9QVor/UFaK/1BWiv9QVor/UFaK/1BWiv9QVor/UFaK/1BWiv9QVor/UFaK/1BWiv9QVor/Fxgn/xcYJ/8XGCf/' +
      'Fxgn/xcYJ/8nNBkXGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8X' +
      'GCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/KDYVFxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcY' +
      'J/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/' },
    "IMP-skin": { label: "白皙", slot: "skin", pixels:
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
      'tv8AAAD/EwUM/ystJhUGDf/9zrb/+8y0//vLs//7y7T//My0//zNtf/8zLT/+8y0//zMtP/8y7P//My1//zNtf/8zLX//My0' +
      '//vMtP/8y7T/+8uz//zMtP/8zLT/+8uz//vLs//8zLT//My0//vMtP/8zLT/+8y0//vMtP/8zLX/+8y0//zMtP/7zbT/+8y0' +
      '//vMtf/7zbT//M21//jJtP8WBw7/LC0mFQYM//vMs//8zLT/+sqy//zMs//7y7P//Myz//zMtP/8zbX//Muz//vLtP/7zLX/' +
      '/My0//zMtP/8zbT//Muz//zMs//7y7P//Mu0//zMtP/8zLT//Muz//vMtP/7y7P/+8y0//zNtf/8zLT//My0//zMtP/7zLT/' +
      '/My1//zNtP/8zbX/+8y0//zMtP/7zLP/+cy3/xYHDv8tLSYVBw3/+821//vMs//8zLP/+8yz//zMtP/7zbX/+8u0//zMtP/8' +
      'zLT//Muz//vLtP/7zLX/+8y0//zMtP/8zLX//My1//vMs//7y7P/+8yz//vLs//6y7L//Myz//vMtP/8y7P/+8u0//zMtP/8' +
      'zLT/+8yz//vMtP/7y7T/+suz//zMs//7y7T/+8uz//vMtP/4zLb/FQcO/y4tJgAAAP/7y7P//Myz//vMs//8zLT//My0//zM' +
      'tP/8zLT/+8y0//zLs//8zLP/+8u0//zMtf/8zLT//My1//zMtf/8y7T/+8uz//zMtP/7y7P/+8yz//zMs//7zLX/+8uz//vL' +
      'tP/8zLT//My0//zLtP/7y7T//Mu0//vJs//7y7T/+8u0//zMtP/8zbX//M20//nMtf8VBw3/Ly0mAAAA//zLs//8y7P//Myz' +
      '//vLs//8y7P//Myz//vMtP/7y7P/+8uz//zLtP/8zLX/+8y0//vMtP/7zLT/+8yz//zMtP/7y7P/+8uy//zMtP/7zLT/+8y0' +
      '//zNtf/8zLX//My0//vMs//8zLT/+8yz//zMs//7zLT//My0//vMtf/9zLT//M21//vMtP/8zLT/+M23/xUHDf8wLSYAAAD/' +
      '/M20//zKs//8zLT//Mu0//zLs//7y7P//My0//3Ntf/8zLT/+8uz//vLtP/8zLX//My1//zLtP/7zLT/+8qy//zLsv/7y7P/' +
      '+8uz//vLs//7y7T//My0//zNtP/8zLT//My0//zMtf/8zLT/+8u0//zNtf/8zbX/+821//vMtf/8zbX//M21//zNtv/4zLf/' +
      'FwgP/zEtJgAAAP/6ybD/+8y0//zLsv/8y7P//My0//zMs//8zbX/+8y0//vLs//7y7T/+8y0//vMtP/8zLT/+8yz//vLs//7' +
      'y7T//Muz//zMtP/8y7P//Myz//zMtP/8zLT//c20//zNtf/8zLX/+8y0//vLtP/8zLT//My0//zNtv/7zLT//M21//zMtP/8' +
      'zbX//M62//jIs/8YCA//Mi0mEwYM/wAAAP/7y7P/+8uz//zMtf/8zLT//My0//zNtf/7y7P//My0//vMtP/8zbT//My0//vL' +
      'tP/7y7X/+8u0//zLs//7zLP//Myz//vLs//8zLT/+8u0//zMtP/7zLT//Mu0//zMtf/8zLX//My0//vMtP/9zbb//M21//zN' +
      'tf/8zbX//My2//zNtf/8zLT/+M+8/xIGDP8zLiQWCRD/1rGf//zMtf/7y7T//My1//zMtf/8zbX/+8y0//zLtP/7zLT//My0' +
      '//zMtP/7zLX/+syz//vLtP/7y7T//Mu0//vMtP/8zLP//Muz//zMtP/7y7P//My0//zMtf/7y7T//My0//vMtf/8zbX//My1' +
      '//vMtP/8zbX/+8y1//vMtf/7zLT/9s65/xEEC/80LiQTBgz/3b6t//vKsv/8y7T//My1//zNtf/8zbT/+8uz//vLs//7y7T/' +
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
      'GAsN/xkLEP8=' },
    "IMP-hair": { label: "旁分油頭", slot: "hair", pixels:
      'GD8HGAEB/x0CAv8cAgL/GQEB/xkCAv8eAgL/GwIC/xk6DxUDA/8cAQH/GAEB/xYAAv8RAAH/Mh8h/048P/9OPD7/V0VH/089' +
      'P/9KOjz/Uz8//xgEBv8XBAX/JAgI/xo3EiUOD/8jDxD/JBYV/0k1Nv9FMzb/RDM2/0g1N/9DMTL/aFlc/459g/+QgYX/koOI' +
      '/5GBhv+Qg4b/i32A/yIHBv8VBQX/JwoK/xs3Ex4EA/8VAgP/EwEA/3tsb/9/cHb/gXJ2/4Jzdv95a27/e25x/3hqbf+ShYn/' +
      'kIKG/5GBhf+ShYj/kICE/5CChf+Rg4f/kICD/xcAAP8cNRciBAT/FgMC/5WIjP+Ke3//inyA/4x9gf+PgIT/kIGE/4V1d/9W' +
      'Skv/VkpM/1VKTf+Thon/i3x//5KEh/+PgIT/lYiK/5KChf+ShIf/kH6E/45/hP8bBAT/HQMC/x0zHB4DBP8bAQL/DgMC/4t5' +
      'fv+MfoH/jX+C/459gv+PfoP/kYGF/5KEh/+UhYj/lYeK/5SEiP+Vh4v/TEFE/01BRf9PREf/U0hL/6GRlf+/r7P/l4iL/5KD' +
      'h/+Sgob/kYSI/1hHSv8WAQL/IAQE/yYPEf8eMh0KBQX/DgAA/xAAAP9rXmD/kIKG/4x+gf+PgIP/koOH/5eHi/+ai47/mYqO' +
      '/5mKjv+Vhor/lIWI/5WHi/+Tg4f/mYqO/5KAhv+Uhon/QDY5/8zAwf/Ctbj/koOH/5KCh/+Of4T/TkFC/xcAAP8RAAD/LRwd' +
      '/x8wICEBAf8gAAH/EAEC/4h4fP+Ke3//jHyB/4p5fv90aGv/T0JH/1ZKTf9TSEv/VkpN/1VJTP9WSk7/gnV4/41/g/+Sg4f/' +
      'pZib/8G0t//AsrT/l4WJ/5SEh/9eU1X/ZFdZ/56Nk/+QgIT/koaI/1hLTv+Je4D/iXd9/xgAAv8VAgH/IDAhEQAA/yAFA/9S' +
      'Q0b/jX6C/4x6gP+Idnv/Sj1B/1JER/+Xio7/kYGF/5KFif+QgIT/j3+D/4x9gf9VSEv/U0dK/1FGSf+QhIf/vq6w/7+vsv/C' +
      's7b/lIaJ/5B+gv87MTT/kX+F/5GChv+PfoP/U0ZK/5CBhf+PfoP/int//46Bgf8eAQL/IS4jHgME/x8CAv9kV13/cGBk/418' +
      'g/+NfIH/koKH/2xeYP+Ke3//kYCF/5ODh/+UhIj/k4SH/5SDh/+Vhov/koGG/5KDh/+VhYn/koCF/zwyNP82LC7/sqKl/7+z' +
      't/+Sgof/kH2D/ykeIP9mWFz/jn+D/1ZJTP+Sgob/j4CE/46BhP+LfoD/inx+/xkCAv8iLCUWAgP/NiQk/xwBAv8UAQH/YlVZ' +
      '/4d2ev+GdXj/WUtQ/1JFSP9QQkX/k4WI/5KBhf+UhYf/k4CF/458gP+Zioz/wLO1/7+ws/+7ra//l4WJ/5OFif+Vhov/mIuP' +
      '/zEpKv+DdXf/oJCT/5CChv+Sg4f/Oy8y/417gP9USEv/kICE/4x8gP+Je37/X1JX/15RUv8bAwP/IysnFwEC/35xd/8dBAT/' +
      'FwEC/xUCAf9GOz7/QDU4/z41OP86LjD/i36A/7inqv+Tgob/k4WI/4x9gf94bG7/pZSX/8CxtP+/srT/Xk9S/1xPUf+Vh4n/' +
      'lISI/5SEh/+Ug4f/k4aJ/ykhI/99cHH/kIGE/49+g/86MTP/XlBU/4N0eP9VSU3/UENG/05ER/9HPT7/T0RE/xUCAv8VAgL/' +
      'JCspHAIC/4J1ef98bHD/Hg4P/yMSE/9GOz3/RDk7/0g8P/+KfoH/vq6x/76wsv+yoaT/e2pv/35ucv+YiYz/wLO1/7CipP8n' +
      'GR7/HBAT/yMXGP8jGhv/Rzo+/5OEiP+Ug4j/lYWJ/1lLT/9IPj//j36D/4+Chf81LS7/WEtQ/1BDR/9dUFL/ZVZY/5CBhf+P' +
      'gIT/kYOH/5CAhP8cCQn/HQkK/yQQEP8lKykaAQL/fGtx/4NyeP+Uhon/v7K0/7mprf/AsrX/wrK1/8G0t//CtLb/v7K0/4Ry' +
      'dv/Gubv/wrW3/8CxtP/CtLf/c2dr/yUbHf9ANjf/SDw+/0lAQv8rIiP/PjI0/5WHiv+Wh4v/mYuO/z41OP+QgoX/jn6D/y4l' +
      'KP9XSEz/kYGF/4t7fv+gkJT/lIWI/5OEiP+Sg4f/k4SI/4+BhP8JAAD/HQQE/yYrKhABAf8nEhT/gXN4/4Bydf+HeXz/lYWJ' +
      '/8K0tv+/rrD/xbm5/5iGiv9fU1b/gHN2/7usrv/AsrX/wbW2/7+vsv9VSUr/KB4g/1BER/9fUlX/dGdp/0o9QP8vJij/XE9S' +
      '/5SCh/+ShIf/PzY5/5GChv9cT1H/T0RH/5SDiP+0pKj/v7K0/72tsP+voaT/qpyf/5KEh/+RgIX/kYKH/1ZERf8TAgL/GgcH' +
      '/ycsKRkBAv8PAwP/TkJF/1tMT/+VhIj/lYaK/419gf+HeHv/VkhL/2BTV/+Xio3/loiM/5iGi/+3q67/qZyg/ysiI/8oHh//' +
      'LCIk/0Y7PP9/cHX/XExQ/1lMTv9HPD//koGF/5mNj/9EOz3/Zlhc/0xBQ/+Tg4b/kIGE/6qZnP+aj5H/inyA/5GFh/+Ie33/' +
      'fXJ1/5GChv+Qg4X/j4CD/w0AAP8WAgP/KCosIAYG/xMCA/9AJyn/empu/5KDh/+SgYX/lYeK/1NGSv9ZTE//Zlle/4d3ev9l' +
      'V1v/loiM/5aIjP+Xh4r/lYaK/4+FiP8kGhz/OC0v/xsEBP8bBAT/GwQE/xsEBP8bBAT/GwQE/xsEBP8bBAT/GwQE/xsEBP8b' +
      'BAT/GwQE/xsEBP8bBAT/VUdL/1tPUv9nWl7/Z1ld/1ZGSv9eUlb/kYKG/5B+g/9mV1r/Oysq/x4EBP8pKRUeBAT/IgUF/x4F' +
      'Bf+HeHv/iXt//5GChv+SgoX/XVBV/1RJS/+Rg4j/j4GF/11PVP+Ug4f/loaK/5qNj/+bjZH/lYWI/2RWW/8bBAT/GwQE/xsE' +
      'BP8pSQ0bBAT/GwQE/xsEBP+ShIf/k4KG/5OFiP+Uhon/iHp9/0g8Pv+QgYX/j4GE/1tJS/8YAgL/KikSGgEC/3ptcf+Fd3v/' +
      'i3t//4x+gf9SR0v/VUlL/1NHSv+Vh4z/k4KH/5OEiP9ZS07/l4iM/5eIi/9VSEz/mYuO/5WHiv8bBAT/KksLGwQE/xsEBP9P' +
      'REj/k4KF/5KBhf+SgYX/lomN/zQqK/9ANjj/VUVF/xkCAv8rKhEVBAT/DwYF/3JhZf+Le37/W05R/5CBhf+VhYn/lYeK/5OD' +
      'hv9VS03/W05R/5eIjf+Vhor/KSAi/5SFif+bj5L/GwQE/ytMChsEBP8bBAT/VEdL/3Rmaf+Uhon/kYKG/49+g/8xJin/MyQk' +
      '/x8DAf8sKhEfAwT/HgID/ykdH/8mGx3/k4WI/5CAhf+Tg4f/Z1hc/0xBRP8vJyj/XE5S/5WHiv+Uhon/Ihgb/5OFif+Yi47/' +
      'GwQE/yxNCRsEBP8bBAT/WUxP/01DRf+Hdnn/jn2A/35vc/9YSUn/FQIC/y0qDRcBA/8bBAT/cmJl/15RU/8qICL/JRse/ykf' +
      'If8pISP/JRwd/0c8Pv9eUFT/lIaK/y4jJv8tOAM4LCv/loeN/xsEBP8tTQlUSUv/GwQE/418gv+Le4H/Migq/0c7PP+AcHT/' +
      'VkdG/x4DAv8uKgkYAwP/FAME/3pscP98a3D/KyEj/yQbHP8lGx3/LSQl/0g/Qv8uNANVR0r/kICE/y8jJv8uOAMtIh7/loeO' +
      '/xsEBP8uTgcbBAT/j4CC/46AhP9yY2b/Oi8x/xcCA/8dAgL/LykPFAID/yADA/99b3L/eGht/0o+QP81KSz/SDs9/0s/Qv9o' +
      'WFz/GwQE/xsEBP8bBAT/koOH/zUrLv9PQkT/LzkDKyEm/xsEBP9JOjj/L04HGwQE/1dKTP9bTlD/hnZ6/1xOUv8YAwP/FwID' +
      '/zApChoEBP8dAwP/emxw/1dKTf9MPkH/b2Bk/3Zna/98bXH/GwQE/xsEBP8wNAgbBAT/GwQE/0E4PP8bBAT/UUdL/1hJS/8b' +
      'BAT/GwQE/zBOBxsEBP9vYGT/XlBT/1VITP9kWVz/EwEC/x4CAv8xKQkhBQX/FwMD/29gY/81Kiz/V0lN/4R1eP+BdHf/GwQE' +
      '/xsEBP8xNQcbBAT/GwQE/xsEBP8bBAT/GwQE/09ERv8bBAT/MU4HGwQE/xsEBP95a2//ST5B/2FTVv8ZBAT/GgIC/zIrBhkC' +
      'Av8eBAX/c2Rp/2FTVv9CNzr/GwQE/zI2AVhISv8yOQQbBAT/GwQE/xsEBP8bBAT/Mk8FGwQE/3xscP9vY2f/IgYG/xoCAv8z' +
      'KwYVAwP/FwME/25gZP9IPUD/b2Bl/xsEBP8zOwEbBAT/M00BEwAA/zNPBRsEBP98b3L/Xk9S/x0DA/8bAwP/NCwFIAMD/zMe' +
      'IP9DODr/a1tg/xsEBP80TwUbBAT/dmds/xsGB/8ZBAT/Iw0O/zUtBBsCA/83Ki3/alxi/xsEBP81TwMbBAT/cmRo/yADAv82' +
      'LQQbAgH/HgIB/xsEBP8bBAT/Nk8EGwQE/yUCAv8ZAQH/LBIR/zcsAiQDA/9kRDv/NzABTkND/zdPARsEBP83UgIlCAj/GgYF' +
      '/zgrAhUCA/9JLCb/OFIDWToy/w8BAP8LBwj/' },
    "IMP-face": { label: "執行者五官", slot: "face", pixels:
      'LjQFQjk7/0I5O/9COTv/Qjk7/0I5O/8uRwVCOTv/Qjk7/0I5O/9COTv/Qjk7/y84A0I5O/9COTv/Qjk7/y9FA0I5O/9COTv/' +
      'Qjk7/zA5A0I5O/9COTv/Qjk7/zBEA0I5O/9COTv/Qjk7/zE7AkI5O/9COTv/MUMCQjk7/0I5O/8yRwYUAAD/DAAA/wwAAP8K' +
      'AAD/CwAA/wwAAP8zMwgbAAD/HgAA/xoBAf8aAAH/HAEA/yACAf9BHhj/Nh8b/zNFCDQcGP81IRv/HQAA/x0BAf8bAAH/HQEB' +
      '/x4BAP8UBwb/NDIKFQ0L/xkBAP8gDQz/KxgZ/yUCAP8eBQX/FgIC/xkAAP8nBAL/HwYE/zREChMMC/8lAgD/FgEA/xcDAv8g' +
      'BQT/FAAA/yYUFf8mERP/HgEA/0MjHf81MgtFJSD/JQEA/8O5u//Atbj/FwgI/yQZGv8oGxz/8O/v//v5+v8hAgH/GgAA/zVD' +
      'CxQJCP8kAAD/+vv6//////8qHx//KB0f/xsICf+/srf/s6mt/yUBAf9pSD7/NjMJORkW/+fj5f/v6uv/Kw0O/yofIf8cCQn/' +
      'U0pO/0xISf8RAgL/NkQIDwMD/0dBQ/9qYWD/HRAR/zEjJf8kExL/7Ojq/9XNz/83MQFaTU7/NzQI/Pr4//37+/8uICL/Rjw9' +
      '/x8DBP8VAQP/KyAi/xoOD/83RAguHB7/LSQl/xcBAf82JSb/S0JE/zImJv/7+Pn//fTv/zg0CP38/P/8+Pj/MCYn/3Vnav90' +
      'Zmj/eGlr/3FjZP80Jyf/OEQIMCQm/2tcXv97bG//cWNn/4Jzdf8tIyT//f39//3y6v85NQf96d//UTs7/0E1OP98bnD/fW9x' +
      '/1FERf9CMCz/OUQHSTc1/1dKSv+CdHb/fXFy/z0zNP9JOz3//Pr4/zs0BP2HhP/7jIn/+4yJ//h8ff87SAT5h4n//IWF//yO' +
      'iv/7j4r/PDQE/Y2J//uPiv/8hIL/+4iD/zxIBPuAff/6h4T/+4aD//yNiP89MgEhAgL/PU0BIQgI/z4xAh8BAf8bAAD/Pj4E' +
      'NgoF/zUKBf8yCAX/MAkE/z5NASABAf8=' },
    "IMP-top": { label: "襯衫", slot: "top", pixels:
      'QzgDKRkb/ykZG/9COTv/Q0QDQjk7/ykZG/8pGRv/RDcFKRkb/3BeYv//9vP///bz/0I5O/9EQgZCOTv/Qjk7///28///9vP/' +
      'cF5i/ykZG/9FNQgpGRv/KRkb/+7l5v9wXmL/cF5i///28/9COTv/Qjk7/0VCCEI5O///9vP///bz///28/9wXmL/7uXm/ykZ' +
      'G/8pGRv/RjQLKRkb/ykZG//u5eb/7uXm/3BeYv//9vP///bz///28/9COTv/Qjk7/0I5O/9GQAtCOTv/Qjk7///28///9vP/' +
      '//bz///28/9wXmL/7uXm/+7l5v8pGRv/KRkb/0czGSkZG/8pGRv/7uXm/+7l5v/u5eb/7uXm/3BeYv//9vP///bz///28///' +
      '9vP/Qjk7/0I5O/9COTv///bz///28///9vP///bz///28/9wXmL/7uXm/7Wnqv/u5eb/KRkb/ykZG/9IMhspGRv/KRkb/+7l' +
      '5v+1p6r/7uXm/+7l5v/u5eb/cF5i///28///9vP///bz/3BeYv9wXmL/cF5i/3BeYv9wXmL///bz///28///9vP/cF5i/+7l' +
      '5v/u5eb/taeq/7Wnqv/u5eb/KRkb/ykZG/9JMhwpGRv/7uXm//ry7/+1p6r/taeq/7Wnqv/u5eb/cF5i/3BeYv//9vP/cF5i' +
      '/3BeYv/u5eb/sKGk/+7l5v9wXmL/cF5i///28/9wXmL/cF5i/+7l5v/u5eb/taeq/7Wnqv/u5eb/+vLv/ykZG/8pGRv/SjEe' +
      'KRkb/ykZG//68u//taeq/7Wnqv+1p6r/taeq/+7l5v/u5eb/cF5i/3BeYv9wXmL/7uXm/+7l5v+woaT/UkZK/+7l5v9wXmL/' +
      'cF5i/3BeYv/u5eb/7uXm/+7l5v+1p6r/taeq/7Wnqv/68u//7uXm/ykZG/8pGRv/SzAgKRkb/ykZG//68u//7uXm/7Wnqv+1' +
      'p6r/taeq/7Wnqv/u5eb/7uXm/+7l5v9wXmL/7uXm/+7l5v/u5eb/sKGk/+7l5v/u5eb/7uXm/3BeYv/u5eb/7uXm/+7l5v/u' +
      '5eb/taeq/7Wnqv+1p6r/7uXm//ry7//u5eb/KRkb/ykZG/9MLyEpGRv/KRkb/+7l5v/68u//7uXm/7Wnqv+1p6r/taeq/+7l' +
      '5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/sKGk/1JGSv/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/taeq/7Wn' +
      'qv+1p6r/7uXm//ry7//u5eb/7uXm/ykZG/9NLyIpGRv/7uXm//ry7//u5eb/7uXm/7Wnqv+1p6r/taeq/+7l5v/u5eb/7uXm' +
      '/+7l5v/u5eb/7uXm/+7l5v/u5eb/sKGk/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/taeq/7Wnqv+1p6r/taeq' +
      '/+7l5v/68u//7uXm/ykZG/8pGRv/Ti4kKRkb/+7l5v/u5eb/+vLv/+7l5v+1p6r/taeq/7Wnqv+1p6r/7uXm/+7l5v/u5eb/' +
      '7uXm/+7l5v/u5eb/7uXm/+7l5v+woaT/UkZK/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v+1p6r/taeq/7Wnqv+1p6r/' +
      '7uXm/+7l5v/68u//7uXm/ykZG/8pGRv/Ty0lKRkb/+7l5v/u5eb/+vLv/+7l5v/u5eb/taeq/7Wnqv+1p6r/taeq/+7l5v/u' +
      '5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/taeq/7Wnqv+1' +
      'p6r/taeq/+7l5v/u5eb/7uXm//ry7//u5eb/KRkb/1AtJikZG//u5eb/+vLv/+7l5v/u5eb/7uXm/7Wnqv+1p6r/taeq/7Wn' +
      'qv/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/7Wn' +
      'qv+1p6r/taeq/7Wnqv/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v8pGRv/USwnKRkb/2hYWv9oWFr/7uXm/+7l5v/u5eb/taeq' +
      '/7Wnqv+1p6r/taeq/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm' +
      '/+7l5v/u5eb/7uXm/+7l5v+1p6r/taeq/7Wnqv+1p6r/7uXm/+7l5v/o3+D/aFha/2hYWv8pGRv/UiwoKRkb/+jf4P/o3+D/' +
      'aFha/2hYWv/u5eb/taeq/7Wnqv+1p6r/taeq/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/' +
      '7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v+1p6r/taeq/7Wnqv+1p6r/7uXm/+jf4P9oWFr/6N/g/+jf4P/u5eb/' +
      'KRkb/1MrKSkZG//o3+D/6N/g/+jf4P/o3+D/6N/g/2hYWv9oWFr/taeq/7Wnqv/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u' +
      '5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v+1p6r/taeq/7Wnqv9o' +
      'WFr/aFha/+jf4P/o3+D/6N/g/+jf4P8pGRv/VCsoKRkb/+jf4P/o3+D/6N/g/+jf4P/o3+D/YlJY/+jf4P9oWFr/taeq/+7l' +
      '5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l' +
      '5v/u5eb/7uXm/7Wnqv+1p6r/aFha/2JSWP/o3+D/6N/g/+jf4P/o3+D/KRkb/1UsJykZG/9zYWX/6N/g/+jf4P/o3+D/6N/g' +
      '/+jf4P9zYWX/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm' +
      '/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/taeq/3NhZf/o3+D/6N/g/3NhZf9zYWX/KRkb/1YsJSkZG/8pGRv/' +
      'c2Fl/3NhZf/o3+D/6N/g/3NhZf/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/' +
      '7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/7Wnqv9zYWX/c2Fl/7Wnqv9XLiIp' +
      'GRv/KRkb/3NhZf9zYWX/KRkb/ykZG/8pGRv/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u' +
      '5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/WDABKRkb/1g0' +
      'FykZG/8pGRv/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v/u5eb/7uXm' +
      '/+7l5v/u5eb/7uXm/ykZG/8pGRv/WTUVKRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/' +
      'KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/' },
    "IMP-bottom": { label: "長褲", slot: "bottom", pixels:
      'VzUWKRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8p' +
      'GRv/KRkb/ykZG/8pGRv/KRkb/1g1FikZG/9ANjr/QDY6/0A2Ov9ANjr/QDY6/0A2Ov9ANjr/QDY6/0A2Ov9ANjr/QDY6/0A2' +
      'Ov9ANjr/QDY6/0A2Ov9ANjr/QDY6/0A2Ov9ANjr/QDY6/ykZG/9ZNBgpGRv/QDY6/0A2Ov9KPkT/Sj5E/0o+RP9KPkT/Sj5E' +
      '/0o+RP9KPkT/Sj5E/0A2Ov9ANjr/Sz9E/0s/RP9LP0T/Sz9E/0s/RP9LP0T/Sz9E/0s/RP9ANjr/QDY6/ykZG/9aNBgpGRv/' +
      'QDY6/0A2Ov9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0A2Ov9ANjr/Sz9E/0s/RP9LP0T/Sz9E/0s/RP9LP0T/' +
      'Sz9E/0s/RP9ANjr/QDY6/ykZG/9bMxopGRv/QDY6/0A2Ov9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0o+RP9A' +
      'Njr/QDY6/0A2Ov9LP0T/Sz9E/0s/RP9LP0T/Sz9E/0s/RP9LP0T/Sz9E/0A2Ov9ANjr/KRkb/1wzGikZG/9ANjr/QDY6/0o+' +
      'RP9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0A2Ov9ANjr/QDY6/0s/RP9LP0T/Sz9E/0s/RP9LP0T/Sz9E/zQq' +
      'Lv9LP0T/QDY6/0A2Ov8pGRv/XTMaKRkb/0A2Ov9ANjr/Sj5E/zAmKf9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0A2Ov9ANjr/QDY6' +
      '/0A2Ov9ANjr/QDY6/0s/RP9LP0T/Sz9E/0s/RP9LP0T/NCou/0s/RP9LP0T/QDY6/ykZG/9eMxopGRv/QDY6/0A2Ov8wJin/' +
      'Sj5E/0o+RP9KPkT/Sj5E/0o+RP9ANjr/QDY6/ykZG/8pGRv/KRkb/ykZG/9ANjr/Sz9E/0s/RP9LP0T/Sz9E/0s/RP80Ki7/' +
      'Sz9E/0s/RP9ANjr/KRkb/18zDCkZG/9ANjr/Sj5E/zAmKf9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0A2Ov9ANjr/KRkb/19BDCkZ' +
      'G/9ANjr/QDY6/0s/RP9LP0T/Sz9E/0s/RP80Ki7/Sz9E/0s/RP9ANjr/KRkb/2AzCykZG/9ANjr/Sj5E/zAmKf9KPkT/Sj5E' +
      '/0o+RP9KPkT/Sj5E/0A2Ov8pGRv/YEILKRkb/0A2Ov9LP0T/Sz9E/0s/RP9LP0T/NCou/0s/RP9LP0T/QDY6/ykZG/9hMwsp' +
      'GRv/QDY6/0o+RP8wJin/Sj5E/0o+RP9KPkT/Sj5E/0o+RP9ANjr/KRkb/2FCCykZG/9ANjr/Sz9E/0s/RP9LP0T/Sz9E/zQq' +
      'Lv9LP0T/Sz9E/0A2Ov8pGRv/YjMLKRkb/0A2Ov9KPkT/MCYp/0o+RP9KPkT/Sj5E/0o+RP9ANjr/QDY6/ykZG/9iQgspGRv/' +
      'QDY6/0A2Ov9LP0T/Sz9E/0s/RP80Ki7/Sz9E/0s/RP9ANjr/KRkb/2MzCykZG/9ANjr/Sj5E/zAmKf9KPkT/Sj5E/0o+RP9K' +
      'PkT/QDY6/0A2Ov8pGRv/Y0ILKRkb/0A2Ov9ANjr/Sz9E/0s/RP9LP0T/Sz9E/zQqLv9LP0T/Sz9E/ykZG/9kMwspGRv/QDY6' +
      '/0o+RP8wJin/Sj5E/0o+RP9KPkT/Sj5E/0A2Ov9ANjr/KRkb/2RCCykZG/9ANjr/QDY6/0s/RP9LP0T/Sz9E/0s/RP80Ki7/' +
      'Sz9E/0s/RP8pGRv/ZTMLKRkb/0A2Ov9KPkT/MCYp/0o+RP9KPkT/Sj5E/0o+RP9ANjr/QDY6/ykZG/9lQgspGRv/QDY6/0A2' +
      'Ov9LP0T/Sz9E/0s/RP9LP0T/NCou/0s/RP9LP0T/KRkb/2YyDCkZG/9ANjr/QDY6/0o+RP8wJin/Sj5E/0o+RP9KPkT/Sj5E' +
      '/0A2Ov9ANjr/KRkb/2ZCDCkZG/9ANjr/QDY6/0s/RP9LP0T/Sz9E/0s/RP80Ki7/Sz9E/0s/RP9ANjr/KRkb/2cyDCkZG/9A' +
      'Njr/NCou/zQqLv80Ki7/Sj5E/0o+RP9KPkT/Sj5E/0A2Ov9ANjr/KRkb/2dCDCkZG/9ANjr/QDY6/0A2Ov9LP0T/Sz9E/0s/' +
      'RP80Ki7/NCou/zQqLv9ANjr/KRkb/2gyCykZG/9ANjr/QDY6/0o+RP9KPkT/Sj5E/0o+RP9KPkT/Sj5E/0A2Ov8pGRv/aEML' +
      'KRkb/0A2Ov9ANjr/Sz9E/0s/RP9LP0T/Sz9E/0s/RP9LP0T/QDY6/ykZG/9pMgspGRv/KRkb/0A2Ov9ANjr/QDY6/0A2Ov9A' +
      'Njr/QDY6/0A2Ov9ANjr/KRkb/2lDCykZG/9ANjr/QDY6/0A2Ov9ANjr/QDY6/0A2Ov9ANjr/KRkb/ykZG/8pGRv/ajQIKRkb' +
      '/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/9qRAgpGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/w==' },
    "IMP-outer": { label: "西裝馬甲", slot: "outer", pixels:
      'QzcDKRkb/ykZG/8pGRv/Q0UDKRkb/ykZG/8pGRv/RDcDWEtQ/1hLUP8pGRv/REUDKRkb/1hLUP8pGRv/RTYEKRkb/1hLUP9Y' +
      'S1D/KRkb/0VFBCkZG/9YS1D/WEtQ/ykZG/9GNgUpGRv/WEtQ/1hLUP8pGRv/KRkb/0ZEBSkZG/8pGRv/Zllh/1hLUP8pGRv/' +
      'RzYFKRkb/1hLUP9YS1D/WEtQ/ykZG/9HRAUpGRv/WEtQ/2ZZYf9YS1D/KRkb/0g2BSkZG/9JQEX/WEtQ/1hLUP8pGRv/SEMG' +
      'KRkb/ykZG/9mWWH/Zllh/1hLUP8pGRv/STYGKRkb/0lARf9JQEX/WEtQ/1hLUP8pGRv/SUMGKRkb/1hLUP9mWWH/Zllh/2ZZ' +
      'Yf8pGRv/SjYHKRkb/0lARf9JQEX/SUBF/1hLUP8pGRv/KRkb/0pCBykZG/8pGRv/Zllh/2ZZYf9mWWH/Zllh/ykZG/9LNghJ' +
      'QEX/SUBF/0lARf9JQEX/SUBF/1hLUP8pGRv/KRkb/0tBCCkZG/8pGRv/WEtQ/2ZZYf9mWWH/Zllh/2ZZYf8pGRv/TDUKKRkb' +
      '/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/1hLUP8pGRv/KRkb/0xACSkZG/8pGRv/WEtQ/2ZZYf9mWWH/Zllh/2ZZYf9mWWH/' +
      'Zllh/001FSkZG/9JQEX/SUBF/0lARf9JQEX/SUBF/0lARf9JQEX/WEtQ/ykZG/8pGRv/KRkb/1hLUP9mWWH/Zllh/2ZZYf9m' +
      'WWH/Zllh/2ZZYf9mWWH/KRkb/041FSkZG/9JQEX/SUBF/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/1hLUP8pGRv/Nycq/2ZZ' +
      'Yf9mWWH/Zllh/2ZZYf9mWWH/Zllh/2ZZYf9mWWH/KRkb/081FVhLUP9JQEX/SUBF/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF' +
      '/0lARf8sICP/Zllh/2ZZYf9mWWH/Zllh/2ZZYf9mWWH/Zllh/2ZZYf9YS1D/KRkb/1A0FikZG/9JQEX/SUBF/0lARf9JQEX/' +
      'SUBF/0lARf9JQEX/SUBF/0lARf8sICP/iHd6/ywgI/9mWWH/Zllh/2ZZYf9mWWH/Zllh/2ZZYf9mWWH/WEtQ/1hLUP9RNBYp' +
      'GRv/SUBF/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/0lARf83Jyr/SUBF/ywgI/9mWWH/Zllh/2ZZYf9mWWH/Zllh/2ZZYf9Y' +
      'S1D/WEtQ/1hLUP9YS1D/UjQXKRkb/0lARf9JQEX/NSgs/3tqbv97am7/e2pu/zUoLP9JQEX/Nycq/1hLUP8sICP/Zllh/2ZZ' +
      'Yf9mWWH/Zllh/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/ykZG/9TNBdYS1D/SUBF/0lARf81KCz/NSgs/zUoLP81KCz/NSgs' +
      '/0lARf83Jyr/LCAj/4h3ev8sICP/Zllh/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/KRkb/1QzGCkZG/9YS1D/' +
      'SUBF/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/0lARf83Jyr/WEtQ/ywgI/9mWWH/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/' +
      'WEtQ/1hLUP9YS1D/KRkb/1UzGCkZG/9YS1D/SUBF/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/0lARf83Jyr/WEtQ/ywgI/9Y' +
      'S1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/KRkb/1Y0FykZG/9YS1D/WEtQ/0lARf9JQEX/SUBF/0lA' +
      'Rf9JQEX/SUBF/zcnKv8sICP/iHd6/ywgI/9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/ykZG/8pGRv/VzQWKRkb' +
      '/ykZG/8pGRv/WEtQ/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/zcnKv8sICP/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ' +
      '/1hLUP8pGRv/KRkb/1g2EikZG/8pGRv/WEtQ/1hLUP9JQEX/WEtQ/1hLUP9YS1D/KRkb/ykZG/8pGRv/WEtQ/1hLUP9YS1D/' +
      'WEtQ/1hLUP9YS1D/KRkb/1k3BykZG/8pGRv/WEtQ/1hLUP9YS1D/KRkb/ykZG/9ZQQYpGRv/KRkb/1hLUP9YS1D/WEtQ/ykZ' +
      'G/9aOQMpGRv/KRkb/ykZG/9aQwMpGRv/KRkb/ykZG/8=' },
    "IMP-shoes": { label: "皮鞋", slot: "shoes", pixels:
      'aTIMDwIC/xoOD/8NCAn/EQkL/9nV2f/HwcP/IBoc/yokKP8vKSn/JR0g/xECBP8fDQ//aUMLEgIE/yYgI/8nIiP/KCIk/yQd' +
      'IP/Lxcf/rair/xUNDv8VCw3/GAwP/w0BAv9qMQ0aBAT/MCot/zgxNf8yKy//OTI2/xQMD/8OCAn/Jh8i/yolKP8kHSD/IRod' +
      '/xcCA/8VCQr/akMMFAID/yMcH/8lHyL/Jh8h/xkRFP8RCAr/KyIn/zMsMP87Mjf/MCot/zYuM/8bBQX/azAOFgMF/yojJv9H' +
      'P0T/39vc/+He4P9SS07/Lykt/yUdIf8qJCj/KyQn/xUJDP8JAgP/FgIE/x8PD/9rQw0TAgP/CQID/ykeIP8mHyH/JR4g/zIs' +
      'Lv82LzL/XFVZ/97a2//X0dP/RT5B/ysjJf8UBAX/bDAOFgED/ycfIf8vKiz/Ny8y/zcvMv8uKSv/MSst/yUcHv8oHiD/CwID' +
      '/zMqLv9KQ0j/DQIE/ycTFf9sQw0TAgP/TUVM/y4mK/8NAwX/KyIj/yYcH/8vKSz/Ny8y/zQsLv81LjD/LCYo/ygdH/8UAwT/' +
      'bTAOFAME/y4pLP81MDP/Uk5S/01FSf9LRUj/SUNH/0xHTP9GQUb/QT1B/yITFv8vIyb/EAID/yESEv9tQw0YAgP/MSQm/xIL' +
      'Df9GP0P/SEJF/0dARP9HQUb/SkRI/0tESP9OR0v/My0w/ykkJv8TAgP/bjAOFwID/xcGCP8UBAb/EAQE/xIEBv8RBAX/EgYG' +
      '/xMGB/8TBgf/CQID/xABA/8SAQP/GQID/x8PEf9uQw0YAgL/DwEC/xEAAv8UBgj/EgUG/xIFBv8QBAX/DwMF/xAFB/8OAgX/' +
      'FgYI/w0CAv8VAwT/bzEKGgID/xUCA/8RAgP/EQEC/xMBAv8UAgP/EgEC/xQCA/8XAgP/DwID/29FChYCBP8XAwT/FAID/xMA' +
      'Av8UAgP/EwEC/xIBAv8SAQL/FAED/xUDBP8=' },
    "SH-skin": { label: "小麥色", slot: "skin", pixels:
      'HToMFgoM/xMFB/8XBwj/GAYI/xkEBv8ZBAb/GQQG/xcFBv8UBAX/EwUH/xQICv8SCQr/HjYUAgIC/wQCAP8TCgn/GAoI/ygZ' +
      'Ff8uGhX/LRcR/zAWEf8xFA7/MRQO/y8VDP8vFQz/KxUN/ykWD/8nGBT/Kh0b/xUKB/8RCAb/DAoI/wICAv8fNBgGAAD/CAAA' +
      '/woAAP8OAAD/FwIA/x8FAP+3fVP/t31T/7d9U/+3fVP/t31T/7d9U/+3fVP/t31T/7d9U/+3fVP/t31T/7d9U/8jCwP/GwgB' +
      '/xoLBf8JAAD/AwAA/wYBAP8gMxoJAAD/EAAA/yIIAf+3fVP/0KZ//9OngP/TpX3/0qR8/9SjfP/VpH3/1aV7/9eke//XpHv/' +
      '1aV7/9Wle//TpXv/06V9/9Kmff/Spn3/0qV//9Cmf//Pp33/t31T/yIKAP8IAAD/BgAA/yEyHAYAAP+3fVP/t31T/7d9U/+3' +
      'fVP/26V5/9midv/Zonb/16F1/9midv/ao3f/2qN3/9qjd//ao3f/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//V' +
      'pHT/t31T/7d9U/+3fVP/t31T/wQAAP8iMR4GAAD/DAAA/7d9U//UqYn/0aB8/9Wjev/Tn3L/16F1/9midv/ao3f/2qN3/9qj' +
      'd//ao3f/2qN3/9qjd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9OhdP/Xp33/16iF/8ykg/+3fVP/DwAA/wsA' +
      'Af8jMCAKAAP/DQAA/7d9U/+3fVP/1qV+/9ahef/bp33/2KN5/9qjd//ao3f/2qN3/9qjd//ao3f/2qN3/9qjd//ao3f/2KR3' +
      '/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//Zp3v/2aZ9/9mmf//Ron//t31T/7d9U/8bCQj/EAQI/yQvIhQNDf8aBwn/' +
      'IAUB/7d9U//Xp33/2aF4/9midv/Xo3b/16N2/9qjd//ao3f/2qN3/9qjd//ao3f/2qN3/9qjd//ao3f/2KR3/9ikd//YpHf/' +
      '2KR3/9ikd//YpHf/2KR3/9ikd//YpXr/2KV8/9mkfP/ZpH7/0qN+/7d9U/8aAAD/GgcL/xIIDP8lLyILAgP/FgAA/7d9U//T' +
      'p4D/16V3/9midP/aoXT/16N0/9ejdP/ao3f/2qN3/9qjd//ao3f/2qN3/9qjd//ao3f/2qN3/9ikd//YpHf/2KR3/9ikd//Y' +
      'pHf/2KR3/9ikd//YpHf/2KV6/9ilev/bpHr/26R6/9OgeP/Ro4L/t31T/xgBBP8PAwX/Ji4kEg4P/xcMC/8lCgX/t31T/9Ol' +
      'e//VpHT/2aJ0/9qkc//YpXP/2KVz/9qjdf/ao3f/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ik' +
      'd//YpHf/2KR3/9ikd//Ypnj/2KV6/9mlev/ZpXr/2qd//8+jf/+3fVP/HwME/xsND/8UDQ//Jy4kDgkI/xABAP+3fVP/t31T' +
      '/9SkeP/XpXX/2KR1/9qkc//YpXP/2KVz/9ikdf/ao3f/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3' +
      '/9ikd//YpHf/2KR3/9ikd//Ypnj/2KZ4/9ilev/XpHn/16R5/9anf/+3fVP/t31T/w4AAP8QBgf/KC4kBgAA/w4AAP+3fVP/' +
      '16J4/9ikd//YpHf/2qN3/9qjdf/YpHX/2KR1/9mleP/ZpXj/2aV4/9ikd//YpHf/16N2/9ejdv/Xo3b/2KR3/9ikd//YpHf/' +
      '2KR3/9ikd//YpHf/2KR3/9ikd//Ypnj/2KZ4/9imeP/Ypnj/2KZ4/9amev/Wpnz/t31T/w8AAP8UBQP/KS0mBAAA/wkAAP+3' +
      'fVP/t31T/9qjd//ao3f/2qN3/9qjd//ao3f/2KR3/9ikd//ZpXj/2aV4/9mleP/YpHf/2KR3/9ejdv/Xo3b/16N2/9ikd//Y' +
      'pHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KZ4/9imeP/Ypnj/2KZ4/9imeP/Ypnj/2KZ4/7d9U/+3fVP/EAAA/xgJDP8q' +
      'LSYHAAD/EwAA/7d9U//VpH3/2qN3/9qjd//ao3f/2qN3/9qjd//ZpXj/2aV4/9mleP/ZpXj/2KZ4/9eld//XpXf/1aN2/9Wj' +
      'dv/Vo3b/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//Ypnj/2KZ4/9imeP/Ypnj/2KZ4/9imeP/Ypnj/1Kd8/7d9' +
      'U/8PAAD/FgYG/yssKDsmFf8UBQP/t31T/9Gjgv/XpHv/2aJ2/9qjd//ao3f/2qN3/9qjd//YpHf/2KR3/9mleP/ZpXj/2KZ4' +
      '/9eld//XpXf/1aN2/9Wjdv/Vo3b/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//XpXf/16V3/9eld//XpXf/2KZ4' +
      '/9imeP/Ypnj/1Kd8/8ymgP+3fVP/FgYE/wQAAP8sLCg7JhX/HQsI/7d9U//ZpYH/2KN5/9qjd//ao3f/2qN3/9midv/Zonb/' +
      '2KR3/9ikd//YpHf/2KR3/9eld//XpXf/16V3/9eld//XpXf/16V3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/' +
      '16V3/9eld//XpXf/16V3/9eld//XpXf/16V3/9Wlef/SpX//t31T/zsmFf87JhX/LSwoOyYV/xcIBP+3fVP/2aR8/9qjef/a' +
      'o3f/2qN3/9qjd//Zonb/2aJ2/9ejdv/Xo3b/2KR3/9ikd//XpXf/16V3/9eld//XpXf/16V3/9eld//YpHf/2KR3/9ikd//Y' +
      'pHf/2KR3/9ikd//YpHf/2KR3/9Wjdv/Vo3b/1aN2/9Wjdv/XpXf/16V3/9eld//XpHn/1aV7/7d9U/87JhX/OyYV/y4sKDsm' +
      'Ff8NAQD/t31T/9ijef/ao3f/2qN3/9qjd//ao3f/2aJ2/9midv/Xo3b/16N2/9ikd//YpHf/16V3/9eld//XpXf/16V3/9el' +
      'd//XpXf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//Vo3b/1aN2/9Wjdv/Vo3b/16V3/9eld//XpXf/16V3/9ek' +
      'ef+3fVP/OyYV/zsmFf8vLCg7JhX/CAAA/7d9U//XpHn/2KR3/9qjd//ao3f/2qN3/9midv/Zonb/16N2/9ejdv/YpHf/2KR3' +
      '/9eld//XpXf/16V3/9eld//XpXf/16V3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/1aN2/9Wjdv/Vo3b/1aN2' +
      '/9eld//XpXf/16V3/9eld//YpHf/t31T/zsmFf87JhX/MCwoOyYV/zsmFf+3fVP/1aV5/9ikd//YpHf/2KR3/9ikd//YpHf/' +
      '2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/' +
      '2KR3/9ekef/XpHn/16R5/9ekef/XpHn/16R5/9ekef/XpXf/2KZ4/7d9U/87JhX/OyYV/zEsKDsmFf87JhX/t31T/9Sof//X' +
      'pHn/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//Y' +
      'pHf/2KR3/9ikd//YpHf/2KR3/9ikd//XpHn/16R5/9ekef/XpHn/16R5/9ekef/XpHn/16R5/9ioff+3fVP/OyYV/zsmFf8y' +
      'LCg7JhX/OyYV/7d9U//HoX3/1aV7/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ik' +
      'd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/16R5/9ekef/XpHn/16R5/9ekef/XpHn/16R5/9Wl' +
      'e//VqYP/t31T/zsmFf87JhX/My0mOyYV/zsmFf+wjm7/06V9/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3' +
      '/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/16R5/9ekef/XpHn/16R5' +
      '/9ekef/XpHn/16R5/9Wkff/PpIL/OyYV/zsmFf80LiQ7JhX/vJp7/9KkfP/WoXX/1aB0/9une//YpHf/2KR3/9ikd//YpHf/' +
      '2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ekef/XpHn/' +
      '16R5/9ekef/XpHn/26l+/9WjeP/Zq4P/0KeG/zsmFf81LCg7JhX/OyYV/zsmFf+riWv/0qR8/9ahdf/YpHf/2KR3/9ikd//Y' +
      'pHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//Y' +
      'pHf/16R5/9ekef/XpHn/1aN4/9WjeP/YpXr/2ad7/9Olff/Em3v/OyYV/zsmFf87JhX/NisqOyYV/zsmFf9EKSf/RCgg/zoY' +
      'Cv+KWjT/2aV4/9une//bp3v/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ik' +
      'd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//XpHn/16R5/9ekef/XpHn/2KV6/9mne//Zp3v/jF82/0AdC/9AIhb/Pykg/zsm' +
      'Ff87JhX/NyosOyYV/zsmFf9wVlH/zaaJ/86jg/+zgl//j1gy/9ifdP/XoXX/1aB2/9ijef/Yo3n/2KN5/9ijef/YpHf/2KR3' +
      '/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KN5/9ijef/Yo3n/16R5' +
      '/9Sid//apnv/26R6/4pSL/+icUr/zaB9/8unh/9oUEj/OyYV/zsmFf84Kiw7JhX/OyYV/7d9U//ToX//jFUz/5NSLv+UTyr/' +
      '25p0/9ujev/Yo3v/2KN7/9ije//Yo33/2KN7/9ekef/XpXf/16V3/9eld//XpXf/16V3/9eld//XpXf/2KR3/9ikd//YpHf/' +
      '2KR3/9ikd//YpHf/2KR3/9ikd//ao3n/2qN5/9qjd//YpHf/2qZ5/9unfP/bnnb/kUwo/5BNKf+TVC//1aGA/7d9U/87JhX/' +
      'OyYV/zkqLDsmFf87JhX/zqOD/9ujfP+ydE3/p2E9/5NGJf+SSCb/2Z12/9umf//Yo3v/2KN9/9ijff/Yo33/16R5/9eld//X' +
      'pXf/16V3/9eld//XpXf/16V3/9eld//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9qjef/bonn/2qN5/9qjd//Z' +
      'pXb/26N1/5NMJ/+XSib/pVs2/7hzTv/bpH//06OF/zsmFf87JhX/OiosOyYV/zsmFf/Wpob/2Z93/9ugeP+lZDz/sWVA/5dN' +
      'KP/bpHv/1p92/9qiff/aon3/2qJ9/9qie//Yo3n/16V3/9eld//XpXf/16V3/9eld//XpXf/16V3/9ikd//YpHf/2KR3/9ik' +
      'd//YpHf/2KR3/9ikd//YpHf/2qN5/9qjef/aonv/2KN5/9ikd//bqHv/j0wk/7RtRP+ubEL/2511/9uhef/ToYH/OyYV/zsm' +
      'Ff87Kyo7JhX/t31T/9ehfv/Wn3b/0ZZr/8eCW/+PSSf/1Jp0/9Ogev/Yo33/2qJ9/9qie//aonv/2KN5/9eld//XpXf/16V3' +
      '/9eld//XpXf/16V3/9eld//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KR3/9qjef/aonv/2KN7/9Wkff/Ro3v/16R7' +
      '/4xRK//CgVn/zZFl/9Wcc//ZpH7/t31T/zsmFf88Kyo7JhX/OyYV/86niv/TpX3/2qZ5/9ufd//YnXr/OyYV/86hgv/VpH3/' +
      '06F2/9qie//Wn3j/2KN5/9eld//XpXf/16V3/9eld//XpXf/16V3/9eld//YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/' +
      '16J4/9mhev/ZpHz/1aV7/9Klf//WsJH/OyYV/8ybdv/apnv/1aB0/9Gje//MpYj/OyYV/zsmFf89Kyo7JhX/OyYV/zsmFf/Q' +
      'rIr/0KiC/82gff/PpIT/OyYV/7d9U//SqIT/0qR6/9ilfP/Yo3v/16R5/9eld//XpXf/16V3/9eld//XpXf/16V3/9eld//Y' +
      'pHf/2KR3/9ikd//YpHf/2KR3/9ikd//YpHf/2KN5/9ungP/ZpH7/06V9/8iif/+QVj3/OyYV/82oiP/JpID/zKaA/8qmhP87' +
      'JhX/OyYV/zsmFf8+LSY7JhX/OyYV/zsmFf87JhX/OyYV/zsmFf87JhX/kFY9/7d9U//Wpnr/2KZ4/9imeP/XpXf/16V3/9el' +
      'd//XpXf/16V3/9eld//XpXf/2KR1/9ikdf/YpHf/2KR3/9ikd//YpHf/2KR3/9ikd//bq4H/1qB7/7d9U/+QVj3/OyYV/zsm' +
      'Ff87JhX/OyYV/zsmFf87JhX/OyYV/z8uAzsmFf87JhX/OyYV/z8yHDsmFf87JhX/OyYV/5BWPf+3fVP/z6B4/9Wlef/VpXf/' +
      '1aV3/9eld//XpXf/16V3/9eld//XpXf/16V3/9eldf/YpHX/2KR3/9ikd//YpHf/16V3/9Wle//ZpYH/kFY9/5BWPf87JhX/' +
      'OyYV/zsmFf8/TwM7JhX/OyYV/zsmFf9ANBg7JhX/OyYV/5BWPf+3fVP/0KZ//9KleP/Tpnf/1qd4/9SkeP/Xp3v/16d7/9Oj' +
      'd//SpXb/06Nz/9urfP/bpnf/2qZ5/9Wjdv/Wq37/z6eB/7d9U/+QVj3/OyYV/zsmFf9BNRY7JhX/OyYV/5BWPf+QVj3/kFY9' +
      '/5BWPf/PpX7/16iD/9ejff/aoHr/2J52/9mheP/bp37/26d+/9mkfP/Qonr/0KZ//5BWPf+QVj3/kFY9/zsmFf87JhX/QjcS' +
      'OyYV/zsmFf87JhX/OyYV/zsmFf87JhX/j1U5/5BWPf+QVj3/kFY9/5BWPf+PVzj/OyYV/zsmFf87JhX/OyYV/zsmFf87JhX/' +
      'QzsKOyYV/zsmFf+QVj3/kFY9/5BWPf+QVj3/kFY9/5BWPf87JhX/OyYV/0Q7CjsmFf87JhX/kFY9/6ZlQf+vZT3/rF87/7Bq' +
      'SP+QVj3/OyYV/zsmFf9FNxI7JhX/OyYV/zsmFf87JhX/OyYV/0UqKP+QVj3/v4dg/8iIXf/Ghlv/w4lj/5BWPf8zFBH/OyYV' +
      '/zsmFf87JhX/OyYV/zsmFf9GNhQ7JhX/OyYV/97Hyv9vWFv/++vu//Hk5P9rWVb/yKiL/9SmgP/Yo3n/2KZ4/9Onfv/Fo4P/' +
      'fGNe//Xg4//n1Nj/Z1BR/9vJyP87JhX/OyYV/0c1FjsmFf87JhX/kFY9/+zPzf9zVlT/8uLg//Hm5f/87uz/cV5Z/8+qjf/Q' +
      'p4b/zKaC/8mqhv9oU0r/8+Le//Li4P/n1NT/aVBP/+vQzf+QVj3/OyYV/zsmFf9INBg7JhX/OyYV/5BWPf+QVj3/zKWI/3JV' +
      'Uf/y4N3/8OXi/+3k4//y5Of/aFNY/3NaXv90XWD/bFdZ//zu7v/t5OP/7+Tg/+XW0v9tV1P/68zH/5BWPf+QVj3/OyYV/zsm' +
      'Ff9JNBg7JhX/kFY9/7d9U//SpXj/y6KE/3lcWP/75+L/7+Lf/+ng4f/v5un/7t/o//Xj8P/24e//8OHr/+ng4//r5OX/7+fj' +
      '/+fa1f9xWlf/787H/8qZdf+3fVP/kFY9/zsmFf9KMxo7JhX/kFY9/5BWPf/Rpnb/0qd5/8ukhf96XVn//Ojj//Dj4P/z6Of/' +
      '7+Ln//bn7v/25e//9uXv//Tl7P/w5+r/6uPj/+zj3//j1tL/bVdT/+rMxP/So37/1KZ+/5BWPf+QVj3/OyYV/0szGjsmFf+3' +
      'fVP/0ql//9SneP/Tp3z/yqaI/3BVU//04N3/8OPg//Dk5P/z6On/9OXq/+/e5v/15Oz/8uTp/+7l5v/06+z/8OTk/+bW1f9t' +
      'WVb/x6eK/9Sof//Up3r/y6J7/7d9U/87JhX/TDIcOyYV/zsmFf/NqYL/zaJ2/9SkeP/SpX//YUI8/3FaW//+6+3/8eDh//Lk' +
      '5//y5Of/9OTn//Tj6f/05er/9Obo//Lm6P/y5uj/9efn/+3d3P99aGn/fmFb/86kff/Tpnf/0KJ2/8mkfv87JhX/OyYV/00x' +
      'HjsmFf87JhX/t31T/8ylff/Ro3n/0aN7/7eMav87JhX/RjE0//fk6P/v3+L/9OTn//Tk5//05Of/9OTn//Tm6P/05uj/8ubo' +
      '//Tm6P/25uf/9uPl/5R/gv87JhX/yZ94/9Kldv/UpHb/1Kh//7d9U/87JhX/OyYV/04wIDsmFf87JhX/yqaG/9Gngv/WqoT/' +
      '0qV//82ifv87JhX/OyYV/+vY3P/z4ub/8eDj//bj5//24+f/9OTl//Tk5f/05ub/8ufm//Tm5v/05ub/8uLj//Li4/+WhIX/' +
      'OyYV/zsmFf/UpHj/0aF2/9SnfP/Qpn//xKSD/zsmFf87JhX/TzAgOyYV/zsmFf/KoH3/16d//9iogf/TpoL/z6mK/zsmFf87' +
      'JhX/18bK/93M0P/z4ub/9uPn//bj5//05Of/8uXl//Tm5v/y5+b/9Obm//Tm5v/r29z/3c3O/5qKjf87JhX/OyYV/9Cfe//b' +
      'qoH/1aV7/9Ole//Io33/OyYV/zsmFf9QLyI7JhX/OyYV/7d9U//TpX//1aN6/9ilfv/VqIf/t31T/zsmFf87JhX/5tfc/9bF' +
      'y//Xxsz/7t3j//Pi6P/y4ef/9Obo/+3f4f/v4eP/9Obo/+DS1P/Tw8b/2cnM/+bW2f87JhX/OyYV/7d9U//Snn3/2aR8/9Wj' +
      'ev/TpoL/t31T/zsmFf87JhX/US4kOyYV/zsmFf87JhX/z6SE/9ejff/bpn//0p94/8qff/+3fVP/OyYV/zsmFf/t3uX/+unv' +
      '/97N0//k09n/5dTa//Xm6//25+z/7+Hj//Lk5//dz9L/5NbZ//Pi5v/05Of/6dve/zsmFf87JhX/t31T/9Wjhf/XoXz/26Z/' +
      '/9ikd//YpHf/OyYV/zsmFf87JhX/Ui0mOyYV/zsmFf87JhX/xZ5//9Olf//SnXX/2KN7/9algP+6kXL/t31T/zsmFf/MvcT/' +
      '2crR/+XU2v/s2+H/7t/k//Tl6v/t3uP/8uTp//Hj6P/q3OH/7+Hj//bo6v/m2Nr/6tzf/9nLzf8tHCD/OyYV/7d9U/+9lHb/' +
      '0aB8/9mkfP/bpYH/2KSC/9ikd/87JhX/OyYV/zsmFf9TLSY7JhX/OyYV/7d9U//NoH3/2KV8/9qjef/bpn//q3tY/zsmFf87' +
      'JhX/OyYV//Lk6//v4Of/9OPp//Tj6f/cztP/2crP/9rM0P/Zys//2crP/9fIzf/Zy83/2MrM/+vd4P/r3eD/9Obo//fp7v87' +
      'JhX/OyYV/zsmFf+leVX/2KN7/9Scdf/VnXj/0aJ//7d9U/87JhX/OyYV/1QtCTsmFf+3fVP/zqGA/9WifP/bpHr/16B3/9Kf' +
      'eP+GWj7/OyYV/1Q3HDsmFf/k1t3/9OXs//Lk6//w4en/9OXq//Lk6f/25+z/9ufs//Tl6v/w4uf/8uTp//Lk6f/x4+b/8OLl' +
      '/+/h4//q3OH/OyYV/zsmFf87JhX/i2FC/9She//ZpXr/2KN5/9iogf/PpYD/t31T/zsmFf9VLAo7JhX/OyYV/9CniP/ap4H/' +
      '2aF4/9egd//bpn3/16N9/82igv87JhX/VTcSOyYV/2dYX/9rXWT/6Nng/+jZ4P/v4OX/7d7j//Hj6P/x4+j/8ePo/+/g5f/x' +
      '4+j/8OLn/+PV2P/n2dv/Z1lb/2NVWv87JhX/VUoKOyYV/8ykg//Uo37/26l//9ekef/XpHn/1KN8/9ikd/87JhX/OyYV/1Ys' +
      'HTsmFf87JhX/06aE/9eieP/apnv/26Z//9WfeP/WpYD/0KWF/zsmFf87JhX/pJGV/8W1uv/DtLv/bV5l/19QV/9jVVr/YVJX' +
      '/2ZXXP9mV1z/Zldc/2NVWv9mV1z/ZFZb/2JUVv9cTlH/wLK1/8C0tv+hmpr/VkoKOyYV/9Kpi//Yp4X/2aR+/9ahef/Xonj/' +
      '16J4/9Wphf87JhX/OyYV/1csKDsmFf87JhX/z6SC/9mmff/Vo3r/26aB/5BYN//bqov/t31T/zsmFf87JhX/n4mO/6STmf/M' +
      'vcT/xLW8/8a3v//Etbr/w7S5/8i3vf/It73/xbW6/8Kxuf/DtLv/wrO6/8Kzuv/DtLn/wrO2/5+Ulf+XkZH/OyYV/zsmFf+3' +
      'fVP/16aE/5FcOP/Xo33/0aF6/9Oie//Qp4b/OyYV/zsmFf9YLSY7JhX/t31T/82ifv/QoX7/2KKB/9uegP+jbWj/bEpK/zsm' +
      'Ff87JhX/zbi//8ezvP/FtLz/wra8/8K2vP/Ctrz/xba9/8y4v//NusD/yba//8Swu//Fs8D/xLTC/8a3w//FuMH/w7e7/8W5' +
      'u/++srT/OyYV/zsmFf9eQjb/i1g6/9efe//Yp4P/0aeE/9ikd/+3fVP/OyYV/1ktJjsmFf87JhX/t31T/9KrjP/Xp4n/t31T' +
      '/5BWPf87JhX/OyYV/6KNlP/Fr7f/ybO6/8W1uv/Etbr/wra6/8i8wP/LvMH/yba9/8y2vv/Js7z/zrrF/8m3xP/Jt8b/x7fG' +
      '/8O2wv/Ctrz/wra6/8a4vf/Kur3/OyYV/zsmFf+QVj3/t31T/9ikd//YpHf/t31T/zsmFf87JhX/Wi4kOyYV/zsmFf+3fVP/' +
      't31T/7d9U/+QVj3/OyYV/zsmFf/Fsbr/y7fA/8mzuP/HtLj/xbW4/8S2uP/Ft7n/xLa4/8q6vf/Lt77/yba9/825wv/Br7r/' +
      'ybfC/8a3w//FtcL/xba9/8O0u//It7//zLi//zsmFf87JhX/kFY9/7d9U/+3fVP/t31T/zsmFf87JhX/Wy8iOyYV/zsmFf87' +
      'JhX/OyYV/zsmFf87JhX/OyYV/8Wxuv/Gs7n/x7S4/8e1tv/Ftbb/xbW2/8Cytf+7rLH/OyYV/zsmFf87JhX/OyYV/8e5wP/C' +
      'srz/w7O9/8S1vv/Ftr//xLW8/8Kxt//LusD/OyYV/zsmFf87JhX/OyYV/zsmFf87JhX/OyYV/1w1CjsmFf/Lt77/xbK2/8m3' +
      'uf/Jt7f/yLi5/8i3u//Ft7v/v7K5/zsmFf9cQQo7JhX/vbO7/8O3v//As7z/wbS9/8S1vv/DtLv/w7O2/8S0t/87JhX/XTUK' +
      'OyYV/8Osr/+/pqX/wKqm/8Cqpv/Aqqb/vqqq/72qrP/GuL3/OyYV/11BCjsmFf+6rrT/uKqt/7urrP+8rK3/v6yu/7+qrf/G' +
      'srD/xbGx/zsmFf9eNQo7JhX/kHR1/5l6dP+AX0X/gF9D/4BfR/+ZenL/kXZy/6CKiP87JhX/XkEKOyYV/5mEh/+Qenb/fGJL' +
      '/31jSv9/Ykn/f2BK/5d2b/+UdnX/OyYV/181CjsmFf+QVj3/0qeK/9CogP/QqX7/0aeC/9GnhP/LpIX/kFY9/zsmFf9fQQo7' +
      'JhX/kFY9/8qriv/Kp4L/zah//86pgP/Pp4H/0aOC/5BWPf87JhX/YDQLOyYV/zsmFf/SpIX/2qeB/9Omef/Tpnf/06V7/9Wk' +
      'ff/TpX//kFY9/zsmFf9gQQs7JhX/kFY9/9Cpfv/Spnv/06Z5/9SneP/Tpnn/16d//9GjhP87JhX/OyYV/2EzDDsmFf87JhX/' +
      'OyYV/9Wjgf/XoHf/16V1/9Wmdf/XpXf/16R7/9Ged/+QVj3/OyYV/2FBDDsmFf+QVj3/06h6/9eld//YpHX/2KZ2/9Wmdf/Z' +
      'p3v/1KWC/zsmFf87JhX/OyYV/2IzDDsmFf87JhX/t31T/9algv/Yo3n/16V3/9Wmdf/XpXf/16R7/9Ohff+QVj3/OyYV/2JB' +
      'DDsmFf+QVj3/zaN6/9Wlef/YpHf/2KZ2/9Wld//XpHn/y5x5/7d9U/87JhX/OyYV/2MzDDsmFf87JhX/t31T/9Okgf/Tnnb/' +
      '16V3/9eld//Yo3n/16N9/5VoR/87JhX/OyYV/2NBDDsmFf87JhX/m3NO/9Wle//XpXf/2KZ4/9Wld//XpHn/zaB9/7d9U/87' +
      'JhX/OyYV/2QzCzsmFf87JhX/t31T/9Okgf/XpHv/1aV5/9eld//aonv/16OB/5BWPf87JhX/ZEILOyYV/5BWPf/SpHz/1aN4' +
      '/9eld//Vo3b/06N3/9Klgf+3fVP/OyYV/zsmFf9lMws7JhX/OyYV/7d9U//RpID/16R7/9Wlef/XpHn/2qJ7/9eig/+QVj3/' +
      'OyYV/2VCCzsmFf+QVj3/0qN+/9WjeP/XpXf/1aN4/9GheP/SpYH/t31T/zsmFf87JhX/ZjMLOyYV/zsmFf+3fVP/0aSA/9Wl' +
      'e//VpXn/16R5/9qie//XooP/kFY9/zsmFf9mQgs7JhX/kFY9/9GkgP/UpHj/16V3/9WjeP/RoXj/0qWB/7d9U/87JhX/OyYV' +
      '/2czCzsmFf87JhX/t31T/9Gkfv/VpXv/1aV5/9ilev/Yo33/06OF/5BWPf87JhX/Z0ILOyYV/5BWPf/QpoH/1KN6/9ekef/X' +
      'pHn/1KF5/9Slgv+3fVP/OyYV/zsmFf9oMws7JhX/OyYV/5BWPf/MoHf/2qmA/9mne//Wpnr/0KB4/9GjhP+QVj3/OyYV/2hC' +
      'CzsmFf+QVj3/16+J/9KkfP/UpHj/2qh9/9ikgP/VoYD/kFY9/zsmFf87JhX/aTILOyYV/zsmFf+3fVP/t31T/9aoff/Xp3v/' +
      '2KV6/9Wle//YqYT/kFY9/zsmFf9pQws7JhX/kFY9/9Olff/To3f/2aZ9/9mjgP/bqYj/t31T/7d9U/87JhX/OyYV/2oxDTsm' +
      'Ff87JhX/2KR3/8ygef/RoXj/1aN4/9ekef/QoHj/16aB/9algP/LoIH/OyYV/zsmFf9qQg07JhX/OyYV/9Gngv/XpHv/06J5' +
      '/9ilfP/bpoL/2aF8/9WdeP/ToX//yKOG/zsmFf87JhX/azAOOyYV/zsmFf+QVj3/06eA/9ejff/apX3/2KV6/9Cgdv/QoHj/' +
      '1qWA/9Kee//SpIX/OyYV/zsmFf9rQg47JhX/OyYV/9Cmgf/ToXb/1qZ8/9OgeP/aonv/2qJ7/9qiff/Von7/0qWD/5BWPf87' +
      'JhX/OyYV/2wwDjsmFf87JhX/z6aD/9mmf//Vn3j/06B4/9Oief/SpHr/1Kd8/9aoff/Xp33/1aiJ/zsmFf87JhX/bEIOOyYV' +
      '/zsmFf/PpYD/1aN6/9KkfP/Uo3z/2KN7/9qie//Yo33/1aJ+/9Shff/Rpob/OyYV/zsmFf9tMA47JhX/OyYV/8unh//SpYH/' +
      '0aSA/8+lgP/PpoP/z6aF/82ng//RqYb/0qiG/5BWPf87JhX/OyYV/21CDjsmFf87JhX/kFY9/9GnhP/Qp4b/0KeE/9SnhP/W' +
      'p4T/1KeI/9Gmhv/Vqoj/z6mK/zsmFf87JhX/bjAOOyYV/zsmFf8eDQf/JgsJ/xwGAP8aBQD/HgUF/x0EBv8cBQT/HQYF/x4F' +
      'B/8dBQn/OyYV/zsmFf9uQg47JhX/OyYV/xoGBP8dBQL/HAUC/x0FAv8gBQH/IAUD/x4GA/8cBQL/GgYC/xoIBf87JhX/OyYV' +
      '/28wDjsmFf87JhX/OyYV/zsmFf87JhX/OyYV/zsmFf87JhX/OyYV/zsmFf87JhX/OyYV/zsmFf87JhX/b0IOOyYV/zsmFf87' +
      'JhX/OyYV/zsmFf87JhX/OyYV/zsmFf87JhX/OyYV/zsmFf87JhX/OyYV/zsmFf8=' },
    "SH-hair": { label: "刺蝟頭", slot: "hair", pixels:
      'FEIGOwAP/zsBDv87ARD/OwEP/zkCDv85Ag//FTkDOAEO/zgBDv86AQ//FUAHNwEO/zoBD//3PEz/+ThH/8UXLf82AQ3/OAAP' +
      '/xY4BDgBD//QGTL/xxYq/zcCD/8WQAcmAAj/sAYa/7AGGv/9QEz/1xsz/ykCDP86AQ7/FzYGNgEM/zABDP+wBhr/sAYa/7IU' +
      'J/81AQ7/Fz4IOwEN/y8AC//9PEf/sAYa/7AGGv/BFSz/PgAO/zkBD/8XTAM6AQ3/NwEN/zkBDv8YNRo6AQ//QQMR/x0ABf+w' +
      'Bhr/yxgu/7oSKv87AA7/NAEM/0EFC/+wBhr/sAYa/7AGGv+wBhr/zBkw/7gMJf81AQ7/OwIP/0ECEP9CAxH/QwQS/0IDD/9C' +
      'Aw//QgEO/zwBEP81AAz/OQEP/xkxAjgDD/84Ag//GTUaOQEO/zYFEP+wBhr/sAYa/84ZMP95BRr/MgEN/7AGGv+wBhr/sAYa' +
      '//w4R//8PEr/sAYa/7QNJf9kAhb/PQEP/z4BDv82AQ3/PwAO/7AGGv+wBhr/NgAM/zoBDv86AQ//jQkZ/zkBD/8aMAM6Aw//' +
      'OQEP/zoBD/8aNBs9AhD/ryMv/7AGGv+wBhr/yBMs/7sQJ/92Bxz/sAYa/7AGGv+wBhr/sAYa/8ESKf+4FCz/sAYa/3cDGv8/' +
      'AA//sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv/aHTH/OAEN/zkBD/8bMAM6AQ7/OAIO/zsBD/8bNBo1Ag7/qiYt' +
      '/7AGGv+wBhr/0xgx/7ESJv+wBhr/sAYa/7AGGv/nIjf/wBMq/7UTKv+tDiT/sAYa/9MaM/+wBhr/sAYa/7AGGv+wBhr/sAYa' +
      '/7AGGv+wBhr/0hgs/7wPJf+rDCb/PQIP/xwvHzoBDv84Ag//qwwl/zgBDv83Ag//sAYa/7AGGv+wBhr/4xo0/9gcNP+0DiL/' +
      'sAYa//kwQf/TFy7/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr//DpG//w3SP/mHjb/swwi/6oOJv+7ESv/' +
      'OAEN/0ACEP8cUgE4AQ7/HS4lOgEO/zYCDv/oKj//pgwk/zoADv+wBhr/sAYa/7AGGv/8Okf/xBYt/7wULP+zECT/sAYa/+0i' +
      'Of+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/+ojOP/oHzb/zBYt/7AGGv+wDCL/sAYa/0QCD/82AQz/NgEO/zoB' +
      'Dv83AQ7/OAEO/zoCD/88ARD/OAAN/x4uJTwCEP8/AQ7/xRYs/58MJP9MAhT/sAYa/7AGGv+wBhr/6B42/7sSJ/+8Eyr/sAYa' +
      '/7AGGv+wBhr/sAYa/7AGGv+wBhr/cwMb/3MDG/+wBhr/7DJE/+80RP/EGS7/wREq/7cQKf+8ECf/sAYa/7AGGv+5ES3/uBIr' +
      '/7AGGv+wBhr/sAYa/7AGGv+wBhr/xhcv/zkADv8fLiU6AQ7/PQIP/8MVLP/NFC3/xBUt/7AGGv+wBhr/sAYa/+siOv+6ESj/' +
      'vBMp/7AGGv+wBhr/sAYa/7AGGv/8OUb/cwMb/3MDG/+wBhr/sAYa/8IUKf+9FSr/rgsi/6gLI/+yDSX/rg0j/7AGGv+wBhr/' +
      'uxcv/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv88AQ7/IC4kOwEP/zYCDv/AFC3/xxQs/8cWLf+wBhr/sAYa/7AGGv+w' +
      'Bhr/vRMo/7oTKv+wBhr/sAYa/7AGGv+wBhr/sAYa/3MDG/9zAxv/sAYa/7AGGv+wBhr/cwMb/7AGGv+wBhr/sAYa/7AGGv+w' +
      'Bhr/sAYa/7AGGv+wBhr/sAYa//w5SP+wBhr/sAYa/7ESLf88AA//ISwrOQAO/zcBDv85AQ7/OwEP/3gCGf/FFSz/yBUt/7AG' +
      'Gv+wBhr/sAYa/+shOf+8FCr/vxUt/7AGGv+wBhr/sAYa/7AGGv+wBhr/cwMb/3MDG/9zAxv/sAYa/7AGGv9zAxv/sAYa/7AG' +
      'Gv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AOJ/8/AQ//PQAP/zkAD/86AQ7/OQEP/zkBDv86Ag//OgEP/yIr' +
      'LDsBD/85AQ//YQMU/2AFF/9jBRb/cAMZ/8wWKv/JGC3/sAYa/7AGGv+wBhr/8CQ6/70VKf+wBhr/sAYa/7AGGv+/FSz/sAYa' +
      '/3MDG/9kAxb/qgsk/3MDG//DFyz/cwMb/7AGGv+wBhr/sAYa/7AGGv+ZByH/5Rs1/+ggN//nIDf/xBMq/7MLI/+kDCT/bAMX' +
      '/+kfNv+wBhr/sAYa/7AGGv+wBhr/sAYa/6YLI/83AQ7/IyssOAEO/zoEEf+wBhr/sAYa/8kZMf97BBn/pwoj/6MJIf+jCB7/' +
      'sAYa/+kjOf+/Eyr/vxQq/70VK/+wBhr/wRQr/7AGGv+wBhr/cgMY/18CFf+dCyP/cwMb/3MDG/9zAxv/sAYa/7AGGv+wBhr/' +
      'sAYa/7AGGv9fAhP/bgMX/3cEGv9wAhf/dAMY/8YWLf/bHjX/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/nwwg/zgBDv8kKiw6' +
      'Ag//PAEO/7AGGv+wBhr//TxI/7AGGv+wBhr/cwMb/3MDG/9zAxv/cwMb/3cEGf+8FSn/vhQq/8IXLP+wBhr/wRQr/7AGGv/E' +
      'Fiz/dAMb/1oCE/+hCiL/cwMb/3MDG/8+AA7/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/tA8j/6wQJf+yECT/qxIo/8wXLP+w' +
      'Bhr/sAYa/7AGGv+wBhr/sAYa/80YL/+GBRz/OQAP/yUqKzsBEP+wBhr/sAYa/7AGGv+wBhr/sAYa//w+SP+wBhr/sAYa/7AG' +
      'Gv+AAhj/cwMb/3QEG/+/Eyn/vRMp/7AGGv/CFSr/xBUr/8AWLP93Axr/VgMU/3cEG/9yAxr/dQMZ/3QEGv9CAA7/sAYa/7AG' +
      'Gv+wBhr/sAYa/7AGGv/RFyz/wxUr/8cWLP/JGC3/xhcs/8gWLP/DFiz/xxgr/64NJv+nDSb/OwEP/zoBDv8mKSs4AQ7/YAQY' +
      '/7AGGv+8FCj/mQgg/2MCFf+wBhr/sAYa/7oTKf/XGC7/0Rgu/7AGGv/QGTD/ewQa/3oEG/+2Eyf/vxIo/zcADf+7Fyv/whUq' +
      '/3YDGv89AQ7/SgEQ/0cBEf9DAg//QgEP/0ICEf87AA7/sAYa/7AGGv9zAxv/sAYa/9EZLf+7FSf/xhQr/8QWK//HFiz/wRUq' +
      '/8MWLP9vARj/SAAP/zsADv86AQ7/JyksOgEO/4EEHf9KARD/UQER/1IBEf9TARH/UwIS/1sCFf9gAhX/ZQIW/3EDGf91Axr/' +
      'sAYa/7AGGv82AQ7/OgAO/7sVLP82Ag3/OQEO/7cXLP92BBv/NQIM/zoCD/85AQ//NwEO/zsBD/85AQ7/OQEP/zUBDv9zAxv/' +
      'cwMb/zcCDv86AQ3/PgEP/3MEGf95Axr/dgMZ/3kEG/9yBBv/wRUq/8cYLf/CFiv/NgMN/zkBDf8oKQ85Ag//OgAO/zUBDv/D' +
      'GC//wxct/8oZMf9vAhj/cQIZ/3EBGP90Axj/cAIY/zQBDv89Ag//sAYa/z0CEf8oOQI4AQ//OAEO/yg8Az0CEf83AQ//PQEO' +
      '/yhFBDoADv9zAxv/cwMb/zsBDv8oSws5AQ7/dQMZ/3gEGv93BBv/ewUc/3sEG//ZHjT/3h0z/90hNv9PARD/PAIQ/ykpDDgA' +
      'Df84AQ7/PAIP/9IcNP/IGC7/vhMq/3kBGP91Axr/sAYa/7AGGv84AA3/NwEP/yk2AT0CEf8pRQQ9AhH/cwMb/3MDG/89AhH/' +
      'KUsLOwEO/3oEHP90Axr/egQa/3wDGv9yAxj/6iI5/8wZL//JFy3/pg0k/zoBDv8qKwk6Ag//bQQY/3kEGv9uBRr/wBQq/7AG' +
      'Gv+wBhr/PQEP/zsAD/8qRgM+ARH/cwMb/z0CEf8qTAo5AQ7/vxQr/8MUKf/BFi3/xRUr/3cFGv9wARb/NQAP/zoBD/89AQ//' +
      'KysJOAEO/4gEHP+6FSv/wBYs/7AGGv+wBhr/wBYr/zYBDv8+AQ//K0cBPQIR/ytMCTcBDv/GGC7/vhQq/7AGGv+wBhr/zhct' +
      '/7ARJf/FDy7/OgEP/ywrCDsBD/99BBv/whQp/8EVKv+wBhr/sAYa/zUBDf9JAxD/LE0INwIP/7AGGv+wBhr/sAYa/7AGGv+1' +
      'ESb/rhAo/zgADv8tKwc4AA//sAYa/7AGGv+wBhr/sAYa/7AGGv8+AQ//LU0IOAIP/7AGGv+wBhr/sAYa/7AGGv+wBhr/7iBA' +
      '/zsCEP8uKwc4AQ3/sAYa/7AGGv+wBhr/sAYa/7AGGv8/ARD/Lk0IOwIP/7AGGv+wBhr/sAYa/7AGGv8+AA//RQAM/zkBD/8v' +
      'Kwc4Ag7/OwEP/7AGGv+wBhr/sAYa/7AGGv83AQ//L00INwIP/7AGGv+wBhr/sAYa/8QVK/8tAQv/OwEP/zoCEP8wLAY4Ag//' +
      'zBcw/7AGGv9zAxv/cwMb/0ACEP8wTgY5AQ7/sAYa/8UWKf+2Fyv/LwMN/zkCDv8xLQU3AQ7/sAYa/7AGGv9zAxv/OQIP/zFO' +
      'BTwBEP+wBhr/wBUq/zoADv87Ag7/Mi0FOwEP/6sXJ/+wBhr/cwMb/zsCD/8yTgU7AA7/sAYa/78VKv89Ag//PQIQ/zMtBToC' +
      'EP8+ARD/sAYa/3MDG/88AhD/M04FNgEN/7AGGv8/ARH/OwIP/zwCD/80LwM2AQv/OgEP/3MDG/80TgM5AA3/NgMP/0cCEf81' +
      'LwM4AA7/OAEO/zsCEP81TgM3AQ7/OgAO/zsCDf82MAI3AQ7/PwIS/zZOAjkBDv86AQ//' },
    "SH-hairpiece": { label: "髮圈", slot: "hairpiece", pixels:
      'KjQDPQIR/z0CEf89AhH/KkkDPQIR/z0CEf89AhH/KzQGsAYa/7AGGv+wBhr/PQIR/z0CEf89AhH/K0YGPQIR/z0CEf89AhH/' +
      'sAYa/7AGGv+wBhr/LDMaPQIR/z0CEf89AhH/PQIR/7AGGv+wBhr/sAYa/z0CEf89AhH/PQIR/z0CEf89AhH/PQIR/z0CEf89' +
      'AhH/PQIR/z0CEf89AhH/PQIR/7AGGv+wBhr/sAYa/z0CEf89AhH/PQIR/z0CEf8tNxI9AhH/PQIR/z0CEf+wBhr/sAYa/7AG' +
      'Gv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv+wBhr/sAYa/7AGGv89AhH/PQIR/z0CEf8uOgw9AhH/PQIR/z0CEf89AhH/PQIR' +
      '/z0CEf89AhH/PQIR/z0CEf89AhH/PQIR/z0CEf8=' },
    "SH-face": { label: "形塑者五官", slot: "face", pixels:
      'LjMDTg8U/04TFf9RExf/LkoEThEX/1ARFv9ODxX/ThEV/y80BUsQE/+eGR//UA8X/1MTGP9RExj/L0gFUxEX/1ASGP+nFh//' +
      'nRkg/1UQFv8wNQZKExb/mxgb/6QXHP+lGR3/bxMa/1QTF/8wRgZQExj/gxgd/6YZHf+qGx7/UBMZ/00TF/8xNwZOEhf/TxMZ' +
      '/2UVGv+jGh7/XBIY/04TFf8xQwZQExn/ThAU/48UG/+oGiD/VRQZ/0YSFf8yOgNLEhj/PxAW/0oRFv8yQwRQFRr/PQ8U/0MR' +
      'Ff9UFRn/MzMGLBQY/ysUF/8tFBf/KxIW/ysTFv8wFhr/M0gGLBMX/ywTF/8rExf/LBQX/ykSFv8rExX/NDQHKxUY/ysSFv8p' +
      'ERb/LRQY/ysTF/8pFBf/KBIV/zRGBysUGP8pFBf/LRMX/ygSFf8wFhr/KxQY/ygTFf81NAgxFxv/t7e6/7W1uP8mEhX/LRQZ' +
      '/ysUF/8yFhr/LBQY/zVECTAUGf8tFRn/LRQY/y8VGf8oEhX/vsLE/7a3uv8vFRr/MxYb/zY1B7e5u/+xtLf/Mxcc/y8UF//4' +
      '+Pj/BQAA/zEVGf82RAgnEBT/MhUa//f39//f2tv/MBQY/8HCwv+zs7b/KRMW/zc1Bvn6+v/9/f3/aCkl/zIVF/8uEhb/NhUZ' +
      '/zdFBjEUGf8yExj/LhIX/20uKv/28/X//P39/zg2Bfn5+f9hKCX/iD83/4U/Of9yNC//OEUFcjEs/4M/OP+KQTj/ai8o//r2' +
      '9/85OANzNC7/czQt/3c2Mf85RgJ0Ny7/czYv/zs1A902Nv/dNjb/3TY2/ztIA902Nv/dNjb/3TY2/zw1A902Nv/dNjb/3TY2' +
      '/zxIA902Nv/dNjb/3TY2/z8/BKMFBf+jBQX/owUF/6MFBf8=' },
    "SH-top": { label: "帽 T", slot: "top", pixels:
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
      'KAML/ykDC/8sBA3/LQMN/ysCC/8pAgv/JwML/ygCC/8=' },
    "SH-shoes": { label: "休閒鞋", slot: "shoes", pixels:
      'JycBIhsd/ydYASIbHf9mMwkdCg//GQkN/x4KD/8dCQ3/HwoP/x0KDv8bCQ3/IAsR/xwLD/9mRAkaCg//HwoP/yALEf8gCxD/' +
      'HAkO/x4KD/8dCg7/GQkN/x4JDf9nMQ4cCg7/GwoO/x0LD/8WCgv/zi01/84sNf/OLjf/zzE4/8ovOP90Fh7/HwsQ/xgJDf8c' +
      'Cg7/GwoO/2dBDhsKDv8gDBD/GwkO/yQMEf9KEBP/yiw1/80sNv/PLTb/zSs1/8ouN/8XCA7/HQsP/xoJDv8fCxD/aDEOHAsP' +
      '/64hK/8hCw//IQsO/5QbJf+UGyX/lBsl/5QbJf9+FiD/JAwS/68kMf9iERf/OwwT/xsKDv9oQQ4aCg3/NA0T/3AZHv+5JCz/' +
      'GgsP/3oYIv+SGyT/kxoj/5AaI/+TGyb/GQsR/1cVGv+5JC//GwkO/2kxDhgJDP+hHyz/1sG+/93X2f+1l5r/uJuf/7CZnP+2' +
      'nJ//x77B/+Tf4f+jJS//XhAZ/zwME/8cCg7/aUEOHwoP/y0NE/9cERn/ahYe/009Qf9HNj7/3dfa//z3+P///f//taiq/0g3' +
      'O/9EJi7/XRUY/xwJD/9qMgwaCw7/TRAW/9TP0f99bnL/HQsP/yUNEv/Pyc3/1dHU/yIKEf+HFyD/hhcj/yAMEP9qQgwfDBH/' +
      'gxYh/5AZIP8UCAv/0s3P/9HO0P8jCxD/GggN/9bR1f/RzM//NgwR/xoLD/9rMQ4eCxD/GgsP/7assP/j3+P/bV1k/x4EDP8Y' +
      'AQf/y8TK/9XO0/+yJS3/JQ0T/xYICv+2rK//GgsP/2tBDhkLD/+elZb/FggL/ygOE/+3LDP/08rM/8/Jzf8WAQf/GQUL/4h3' +
      'fP/k4eb/cFdd/xgJDf8dCxD/bDAPGgoO/6ghLP/WLjr/3TlC/9w0Pv/YMj//2C87/9YvO//KKTX/iRgj/xsLD//07fH/xsHF' +
      '/722u/8aDBD/bEEPGgsP/763vf+/ur//6ePk/x4MEf+IHCb/yC45/9UyPv/SLjz/1zI+/9UvPP/XNED/3TNA/6cgKv8YCg7/' +
      'bS8QHAwQ/xkKDf9sFR7/jRch/40YIf+VGiP/kBoj/5EaJP+PGiX/ixcg/4sZI/8eCw//HgwR/yINEv8WCQz/HQ0R/21BEBsM' +
      'Ef8VCQz/Iw8U/x8OE/8eCxD/iBgi/5EZI/+LGSL/kRok/48aI/+WGyX/jBgi/5gaJP9jExv/HQwQ/x0NEf9uLxAbDBD/y8TI' +
      '/6+mrf/NyMv/8u3w//Hs7f/y7vD/9PHy/+/q7P/RzND/ycLH/6mhqP+rpaz/vre9/7y1uv8dDhL/bkEQHA4S/7u1uv+/ur7/' +
      'ta6y/6ujq//HwMb/z8rO//bz9P/y7u//9fDy/+7q7P/t6er/08zQ/7avtv/BvL//GgwQ/28wDRYKDv8kERf/GQ4R/yEQFf8h' +
      'ERX/IBEV/xoPEv8hEBf/JBEY/yARFv8cDhL/HxEV/xsMEf9vQw0bDRH/IhEW/xcNEf8bDxT/JREX/xkOEv8gEBX/HREU/yIS' +
      'F/8fEhX/HBAU/yQSF/8VCg3/' },
    "SH-bottom": { label: "長褲", slot: "bottom", pixels:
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
      'DgcL/w4IC/8PCAv/aUILEAkO/xEKDf8QCQz/DggM/w4ICv8OCAz/DgkM/xAIDP8PCAz/DwgL/w8IC/8=' },
    "CF-hand": { label: "深紫色手杖", slot: "hand", pixels:
      'VC0EJhks/yYZLP8mGSz/Jhks/1UsCCYZLP9RMF7/UTBe/1EwXv9RMF7/Jhks/yYZLP8mGSz/VisKJhks/1EwXv+BUJL/gVCS' +
      '/4FQkv+BUJL/UTBe/1EwXv8mGSz/Jhks/1cpDSYZLP8mGSz/UTBe/1EwXv9RMF7/UTBe/1EwXv9RMF7/gVCS/4FQkv9RMF7/' +
      'Jhks/yYZLP9YKQ0mGSz/UTBe/1EwXv9RMF7/UTBe/1EwXv8mGSz/Jhks/yYZLP9RMF7/gVCS/1EwXv8mGSz/WSgHJhks/yYZ' +
      'LP9RMF7/UTBe/1EwXv9RMF7/Jhks/1kxBiYZLP9RMF7/gVCS/1EwXv8mGSz/Jhks/1ooByYZLP9RMF7/UTBe/1EwXv9RMF7/' +
      'UTBe/yYZLP9aMQYmGSz/UTBe/1EwXv+BUJL/UTBe/yYZLP9bKAcmGSz/UTBe/5pqp/+aaqf/mmqn/1EwXv8mGSz/WzAHJhks' +
      '/1EwXv9RMF7/UTBe/4FQkv9RMF7/Jhks/1woByYZLP9RMF7/UTBe/1EwXv9RMF7/UTBe/yYZLP9cMAcmGSz/UTBe/1EwXv9R' +
      'MF7/gVCS/1EwXv8mGSz/XSgHJhks/1EwXv+RY57/kWOe/5Fjnv9RMF7/Jhks/10wByYZLP9RMF7/UTBe/1EwXv+BUJL/UTBe' +
      '/yYZLP9eKAcmGSz/UTBe/1EwXv9RMF7/UTBe/1EwXv8mGSz/XjEFJhks/1EwXv9RMF7/UTBe/yYZLP9fKQUmGSz/UTBe/1Ew' +
      'Xv9RMF7/Jhks/18yAyYZLP8mGSz/Jhks/2ApBSYZLP9RMF7/gFCP/1EwXv8mGSz/YSkFJhks/1EwXv+AUI//UTBe/yYZLP9i' +
      'KQUmGSz/UTBe/4BQj/9RMF7/Jhks/2MpBSYZLP9RMF7/gFCP/1EwXv8mGSz/ZCkFJhks/1EwXv+AUI//UTBe/yYZLP9lKQUm' +
      'GSz/UTBe/4BQj/9RMF7/Jhks/2YpBSYZLP9RMF7/gFCP/1EwXv8mGSz/ZykFJhks/1EwXv+AUI//UTBe/yYZLP9oKQUmGSz/' +
      'UTBe/4BQj/9RMF7/Jhks/2kpBSYZLP9RMF7/gFCP/1EwXv8mGSz/aikFJhks/1EwXv+AUI//UTBe/yYZLP9rKQUmGSz/UTBe' +
      '/4BQj/9RMF7/Jhks/2wpBSYZLP9RMF7/gFCP/1EwXv8mGSz/bSkFJhks/1EwXv+AUI//UTBe/yYZLP9uKQUmGSz/UTBe/1Ew' +
      'Xv9RMF7/Jhks/28oByYZLP8mGSz/oXKt/6Fyrf+hcq3/UTBe/yYZLP9wKQZRMF7/UTBe/1EwXv9RMF7/UTBe/yYZLP9xKQYm' +
      'GSz/Jhks/yYZLP8mGSz/Jhks/yYZLP8=' },
    "CF-skin": { label: "完成者膚色", slot: "skin", pixels:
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
      'GAsN/xkLEP8=' },
    "CF-hair": { label: "及肩狼尾頭", slot: "hair", pixels:
      'FTsLFwYY/xkHFv8XBhX/FwcV/xgHFf8YBxb/GAcV/xcHFf8XBxT/FgcU/xkHFv8WOBAXCBT/GQgW/xcHFP9kMGz/jUWY/4xH' +
      'lf+MR5b/iEaR/4hFkf+JQ5L/iEST/4lEk/+LRJT/jkaZ/woBCv8TBRL/FzUUHwse/x4JHv8cChr/UCVT/1oqW/9cLF3/gkSM' +
      '/4lFlP+KR5P/jEiV/4pHlP+JRpP/iEWR/4lDkv+JRJL/ikOT/4lDk/8SBg//FQgU/xYFEv8YNRQeCx3/FQUS/xQFE/+IRJL/' +
      'ikWU/4lFk/+LRZX/ikWU/4pFk/+LSJX/ikeU/4xHlf+GQo7/h0OP/4dDkP+FQI7/iUKS/4U/j/+HP4//GAkW/xhLBCIPHf8a' +
      'DBf/Hw4b/xgHFP8ZMh4XBhL/FwcU/xsIF/98P4P/h0OS/4lCk/+IRZL/iUWS/4tFlf+LRZX/ikWV/41Gl/+OR5b/Tx5V/1Mg' +
      'Wv9XJF7/VSJc/1AfWP9TH1z/UB5Z/4U/jf+HQpH/hD6N/xoHFf8ZBhX/ikWU/4pFlf+KRZT/bDRy/xUEE/8aMSAcCRj/iUGT' +
      '/4hCkv+LR5X/jEaV/4pElP+HRJH/iUST/4pFlP+KRZT/iUST/4xGl/9XJF//ViNf/4VCj/+KRZX/iUOT/4hDkv+KQpX/VR9e' +
      '/1UfX/9XImD/iEKS/4dBkf+JQpP/ikKU/4lHlP+IRZL/ikaV/4tFlf+LSpj/GgcY/xsvIxwJGv8TCBT/jUeY/4tFlf+JRpL/' +
      'iUWT/4lGk/+KRJT/ikWV/4pElP+LRZX/ViBf/1ciXf9MH1P/iUSV/4tFl/+KRZT/ikST/4tDlP+LQ5T/iEGR/45Bl/9VIV7/' +
      'VSFe/1AeWf+JQpP/bjN4/4hDkv+JRpT/iUaU/4tFlf+KRZT/jEOX/31Dgf8ZBxj/HC8kGwgZ/xoJF/+JRpL/iUST/4pElP+J' +
      'RZP/iESS/4pElP+LRZX/iUST/1smZP+PR5r/iUOT/4pClP+IRJL/ikWU/4pGlP+JRZL/ikSU/4lCkv+LQ5T/i0OV/1MgWv9W' +
      'Il//WSNj/1UiXf9sMXr/h0OS/4hEkv+KRpT/ikaU/4pGk/+JQ5L/iEOQ/xwIGf8VBhT/HS4lGgkZ/3tAhP+FQZH/ikWU/4lE' +
      'k/+JQ5P/iEOS/4lFk/+JQ5P/jESW/1EhWv+BP43/iUOU/4pDlP+KRJT/iUOT/4pFk/9SI1z/UyNc/1IiW/9RIlv/VCNe/1Uj' +
      'W/+KQZT/ViJg/1UgXv9SH1r/VCJe/08hWf9TJF7/i0eX/4pGlP+JRpT/h0SS/4tElf8NAAr/HAcY/x4uJjIXM/+DQY7/jEaX' +
      '/75wxP/Ac8T/i0SV/4pElP+JQ5P/iUST/1QgXf+PSZr/ikOT/4lDkf+IQ5L/i0SV/4xFl/9eJ2b/Zixu/2csb/9lK2z/ZStt' +
      '/10mZP9VHVv/jUSZ/4lDlv9VIFz/VyJe/4pDk/+HRZD/eD6D/2Isb/+LRZX/iESS/4lFk/+JRJP/ikST/4tMkf8gDB3/Hy0o' +
      'Igwe/41Hlf+JRZD/jkeX/8aByv/Hesv/hkOQ/4tEk/+JRJL/Zi9w/1siY/+JRZP/iUOS/4hEkf+IRZL/jEaW/3k6hf9pL3L/' +
      'iUSU/4hDkf+LRJP/ikST/4dDkP+IQpL/jkeX/4U/kf+HQZP/jkaY/4pElP+KRJT/iUWT/3E2ev9oL3T/iEKT/4hDkv+MRZX/' +
      'ikST/4tGlf+IQY//FgYT/yAsKRUFEv+DQY7/j0mX/5FQmf/Ge8v/xn7L/4pClP+IQpL/iEGR/4hDkf+JQpL/iUKT/4hDkv+J' +
      'RJP/iUOT/4pElP93O4D/UCJY/4tFlf+IQ5H/iUWU/4pDkv+IQpL/iUKS/4pClP9RIFj/iEKS/4tDlP+KQ5T/iUOT/4lEk/+L' +
      'RZb/i0aU/41Jm/9WIl//iUKT/9CH1P+7dr//iUKQ/49EmP8cCBj/ISwqEAAN/4pGlf/Edsn/xXvK/8Z/y//Ddsj/eDeB/4dA' +
      'jv+JQZD/iEOS/4dDkf+JQpP/iUOT/4pEk/+KRJT/URxY/1EdWP+HQ5D/iUKS/4hEkf+HRZL/h0OR/4lCkv+LRZT/Th5V/1Yi' +
      'Xf+JRZP/iUOT/4hFkf+HRJH/h0WR/4lFk/+LRZb/jEeW/4pEk/9UIlv/0IfV/8d6y//Kfc//jkWX/45Gl/8VBhP/IisrFwYV' +
      '/4lElf+LRZX/ikWT/4tEk//HgMz/Zytw/5ROmf/Fe8n/gTyL/4dEkf+JQ5P/ikOT/4hDkv+KRJT/ViNe/4VCjP+GP4//iEKR' +
      '/4dDkP+GQo//hkKQ/4ZEkP+HQ5H/UiBa/1QgXP9RIVj/iUaS/4ZCkP+IQ5L/iESS/4dEkv+KRJT/jkiY/45Ilv/Jfc7/gT2H' +
      '/1YmX//HgMr/yIDM/8h/zP+NRZX/Hgcb/yMrLCEJH/+LRZX/iEWS/4pDk/+KRJT/i0WV/2Iqa//FfMn/xnnJ/4RBjf+HQ5D/' +
      'iESR/4lDkv+KQ5L/h0KR/1ciYP/Tidb/y4HP/4hEk/+IQpH/iEKR/4dBkv+JQpP/iEOS/1IgWf9VIVv/VSJb/4ZEkf+HQpH/' +
      'iUOT/4hDkv+KRJP/iUST/41Flv+MRpT/yHrM/8l7zf9kK2z/ajBw/82Izv+MRZT/ikWU/4Q/jP8PBg7/JCotFQcU/4dEkv+H' +
      'RJH/iEOS/4pGlP+LRZX/TCBV/8V7yv/Hfsr/xn7K/8Z6yf/Ifcz/x3rL/8h+zP+LQpP/Th5X/4dEkP/Qh9P/x3nK/4dCkf+J' +
      'RJP/iEOS/4lDlP+HQJD/UiBZ/0seUv94OoX/WiVi/4pElP9dJmT/Rx5M/4ZDkf+KRJT/ikSU/8h7y//Hecz/yH7K/8d+y//I' +
      'gcz/hEKK/1kmYP+KRJP/ikOT/4xFlf8cCBn/JSotHggb/4hFkv+IRJP/ikST/4VBj/9UG1z/jUWW/8V8yf/HfMr/yIDL/8h8' +
      'yv/IgMv/yX7M/8h+y/+APoj/Ux9b/8J4x//Ge8n/x37L/8V3yf/Gfcr/h0GS/4hCkf+JQpL/VCJb/1AfV/93N4L/fDqI/0cc' +
      'TP9GHUz/QxtI/08gVP+IRJP/ikOV/8l6zP/IgMv/x37K/8d9yv/Fdsj/fT6F/1IiWP+JRJP/i0aV/4lFk/8bBxj/JiotGAcW' +
      '/4hFkv+JRJT/jEaW/1wlZv+DP4z/ikKR/4xFlf+MRZX/jkaX/8uAzv/Hesr/x4DK/4hBkP9RHVn/Uh9a/8aAyv/Ge8n/xXrJ' +
      '/8Z9yf/GfMn/ikOV/4hDkv+IQpH/USBY/3k+g/9tMHz/PRZB/0gbS/9hLWv/aS91/0gcTf9CFkj/hkGQ/4xElv/Adsb/xXjJ' +
      '/4g+jv+NRJf/iUOV/4hElP9fJWX/jEWW/4hDkv8UBhH/JygxHQgb/w8BDv+BP43/iUeV/4pFlP9TIVv/jEiX/4lDkv+JQpH/' +
      'iUST/4tFlf+JRJT/0YnT/82Ezf/Ifcr/gD+J/1AfVv9WIV7/wnXI/8V4yf/KhM3/x3zK/8Z7yv+GQZD/jEOW/08iV/9OIlX/' +
      'HAoa/xwKGv8cChr/WCBe/2Qtbv9nLm//VyZa/0YcS/+HQZP/iUST/793xf/Ifcv/iEKR/4dBkf+IQ5P/i0WW/2Mpav+HRZD/' +
      'iEOS/4M/jf8fCRz/IAsg/ygoGiEJH/8UAhH/iEWT/4lFlP+LSJb/UB9W/4dCkf+IRJH/ikWT/4lEk/+HRJL/iESS/4pElP+H' +
      'QpH/h0GQ/4tClP9SIFj/TCBS/8uCzv/Ffsr/iEKR/8V4yf/Igcr/iEKS/4dBkf9XI17/KEYTHAoa/xwKGv8cChr/HAoa/0od' +
      'Tv+EQI7/hUKP/4ZEkf+JRJP/iUOT/4pElP+KRJT/ikWV/4lDlP9VIVz/hkOP/4pGlf8ZBxf/JA4j/yknGxkHF/81Fzj/iUSU' +
      '/4dDkf+IRJL/WSNg/4lElP+HRZH/h0SR/4hEkf+KRZP/h0OR/4dEkf+IQ5L/iEST/41Fmv9UIVr/UB9W/1MjXP+xarj/s2y5' +
      '/4hDkv+KRJT/iEWS/4lFlP+LRZb/HAoa/ylJERwKGv8cChr/hUGQ/4dDkv+IRZL/iEaU/4hDkv+KRZP/ikOU/4dEkP+HRZL/' +
      'hUOO/1ghX/9UIVz/dTuC/yAHH/8RBQ//KiUdGAcV/xgHFf+LRpf/h0GR/4ZBkf+IQ5L/hkGQ/0wdUv+JRJP/iEWT/4dEkf+H' +
      'RJH/h0OR/4ZDkP+IRJL/iESS/4lEk/+HQpL/TR9S/xwKGv9cKWP/hkOR/4hCkv+JRJP/iUST/4pFlP+HRJH/g0GN/xwKGv8q' +
      'ShAcChr/UR1W/4dCkP+IRJL/iUST/4pGlf9/QIz/eTiD/4pElP+IQ5L/iEST/4pElP9LHlP/ai50/x4HHv8aCBj/KyUdEgcR' +
      '/4RAkv+DP47/hEKP/4hBkv+EP4//VCBb/4hFkv+GQ5D/iESR/4lEk/+HRJL/hkOQ/4dDkf+HRZH/h0WQ/4dDkP90OYD/HAoa' +
      '/xwKGv9QJFb/iUWU/4hFkv+IRJH/iEWS/4lFkv+LRpT/Sx1Q/xwKGv8rShMcChr/RxpM/4lFlP+KRJT/h0SR/4pGlP92OYL/' +
      'UiBY/4lEk/+JQpP/h0OR/4ZEkP+JRJP/QxlI/yEJH/8YBxX/EQQP/xkGFP8YBxb/LCYbGwcY/xYGE/8SBRD/QBtE/1IgWP+F' +
      'QpD/iEWS/4dFkv+HQ5H/iESR/4hEkv+HQ5H/h0GQ/4hDkf+HRJL/jkiZ/xwKGv8cChr/HAoa/1cnWv+LRpX/iESS/4hFkv+I' +
      'RJH/iEWS/4tGlf8cChr/LEoTHAoa/xwKGv+JRZH/iEOS/4hCkf+JRJT/ezuH/0wdUv9+Qon/h0OR/4hCkf+HRJH/i0SW/4lE' +
      'lP+LRpb/iUWU/4tHlv8wETX/FAUR/y0oDyAIHf9bLGL/ikKV/4hDkv+IRJD/iUWT/4dEkf+IRZL/jEWV/1QiXf+JQ5H/iEKS' +
      '/4pEk/8cChr/HAoa/y04CRwKGv8cChr/TiBW/4pFk/+IRJH/iUST/4lGk/+MR5T/HAoa/y1LERwKGv8cChr/h0KR/4hDkv+I' +
      'QpH/iUWU/00dU/9JHE3/Rx1M/4ZCkf+HRJL/h0KQ/4pElP+JQpL/jUiX/x8JGv8XBRf/LicPEAUQ/zMUNP+MRJf/hkKO/4dE' +
      'kf+IRZL/h0WR/4lFkv+JRJP/jEeX/04fV/+KRZP/iEKR/xwKGv8cChr/LjkIHAoa/xwKGv+IQpD/ikOT/4lDk/+IRJL/i0iU' +
      '/xwKGv8uTA4cChr/HAoa/4dCkf+HQpD/jkeZ/0odTv9lLXP/bzJ+/0EbRv9IHE//RRpJ/0YcTf8YBxb/FQcT/y8mDyAMHf+J' +
      'RpP/gUCM/4dDkf+HRJH/h0SR/4dEkf+JQ5P/iUST/2Yvcf8cChr/HAoa/xwKGv8cChr/HAoa/y86BxwKGv8cChr/HAoa/4dB' +
      'j/+IRZL/ikeT/xwKGv8vTQscChr/HAoa/4hCkv+JRJH/TR9S/2gud/9sL3v/YS1v/0cbS/9GHEr/EwYS/zAiDxgIFv8aCBf/' +
      'FgcT/w8EDf9NJFL/ikaU/4dDkf+GQ5D/iUSU/4hFkv+KRJT/iUOU/41Hlv9ZImL/RBRN/zA8BRwKGv8cChr/h0KR/4pGk/8c' +
      'Chr/ME0MHAoa/xwKGv+HQZH/hkGQ/5BJnf9IHk3/aS51/4pDl/+DQI//iUSX/x8KHP8wFTD/MSIQGgcX/2AxZv9jNWn/aDtw' +
      '/4dBkP+GQpD/hkKQ/4tDlv+EQI7/h0OR/4tElf+KRZT/SBxP/2Anav+GRJD/HAoa/zE9BBwKGv+HQ5D/jEaU/xwKGv8xTgwc' +
      'Chr/hUGO/4dCkf+EQY7/SR1R/2Qtbv+HQZL/hkGS/4ZDkv+LRZn/IAgg/x4JHP8yIhAYBxX/bDZz/4hEkf+GQo//h0KS/4hB' +
      'kf+FQI//hUGR/0wdUv9IHE//SR1P/1MhWf+FQY//hUKP/4dDkf8cChr/Mj0EHAoa/4hEkP+GQo7/HAoa/zJOEBwKGv8cChr/' +
      'hkOR/4dDkf+NR5r/Ux9b/4ZBkv+HQJP/h0GS/4pFlf9qOHH/dkF//xMGEf8bBxn/EgUR/xkIFv8zIw8UBhL/jkuZ/49KmP+R' +
      'S5r/iEKQ/1EdW/9ZImX/XyRt/0MbSv9WJlv/iEOS/4ZAkP+EQY7/iEOS/xwKGv8zPQQcChr/HAoa/4ZCkP8cChr/M08PHAoa' +
      '/4ZAkP+IQ5H/iEOT/4tEl/9FHEr/eTyF/4lElP+IQ5P/ikSU/4xGl/8/HEH/RR9F/xgGFP8aBxj/NCQOIQkd/xcHFf8VBhL/' +
      'IAkc/1ciY/9TIV3/XSZq/10pZv+GQZH/ikOV/4pClf+FQ4//h0OT/xwKGv80PgQcChr/HAoa/45Hl/8cChr/NE8OHAoa/4dC' +
      'kf+KRJL/jEOW/4dCkv98Qoj/TBlQ/4ZDkf+CPov/i0OV/4tElv+LQ5f/j0iZ/xgHFf81JwsVBhP/WCRj/2ctcv9+O4n/gj2N' +
      '/4E/jP9JHVD/Hwgc/41EmP+JRJT/HAoa/zU/BBwKGv8cChr/HAoa/xwKGv81Tw0cChr/hUCP/5FJm/8cChr/gj6N/4Y/kf+I' +
      'QZT/TR1U/0IaRv9AF0P/EwUQ/xsIF/8ZBxX/NicLHQgZ/4JAlf+APY7/ezqI/0IYRv8wEy//GQcV/xYGE/8cChr/HAoa/xwK' +
      'Gv82QAMcChr/HAoa/xwKGv82TgwcChr/HAoa/4M+jf91O4D/HAoa/xoHF/8+Ez3/QRdD/3U3h/95OYr/FwQY/xYDE/83JgcY' +
      'BxX/hUGS/4M/kP96O4r/czKE/0weVP8ZCBb/NzABHAoa/zdCAhwKGv8cChr/N04FHAoa/4U/jv+HQZD/TyBS/xwKGv83VAcV' +
      'BRP/TyBb/3w8jv97Oov/fjyO/ygNK/8XBxT/OCYGFwgV/4I/jf+CQI7/hT+U/0cdTf9QIFr/OE4FHAoa/4VBkf+LR5T/HAoa' +
      '/xwKGv84VAcdBxn/VSJi/04dW/97Oov/hT+X/1EsWf8cChj/OSYGGggW/4NBjf9UIlz/PxlE/xcIFP9KHVT/OU4EHAoa/3w+' +
      'iP8cChr/HAoa/zlVBlokZf8iCx//Sx5R/4BAj/9RKlb/HAkZ/zonA04fWf8YBRn/GQQV/zorARYHFP86TgMcChr/HAoa/xwK' +
      'Gv86VAIbCBf/EQYP/zpXAxsHGf9dKWn/Hwgf/zsnAyQPIf8hCCD/DQEN/ztUARkHF/87VwIWBRT/QxxF/zwoAhcGFf8TBBL/' +
      'PFcCGQcW/xkHGP89LQUdCBr/GQcW/xwHF/8YCBP/Iggc/z1QBBsIFv8OBgv/GgcX/xQGEv8+LQYWBhX/aTB7/2gtfP9qL3v/' +
      'Zyt4/08gXP8+TAgaChn/Igoe/0sgXP9zN4T/ezqM/2Qtc/8pDi//HAkZ/z8sCRIFEP87FkD/g0GW/280gv9pLnz/RR9P/3k6' +
      'i/9dJ2//Hgka/z9KCks5Of8QBQ//KQwn/1sia/9tMnz/WSZj/3k5iv91OYf/UiVf/yMLIv9AKQ8ZCBf/GQcW/x8JHf9yPIH/' +
      'ezqM/3w8jv93OYn/dDOH/0khUP93OYr/VSBh/1YjZv8oCyb/EwUP/yIKHf9ASQwgCBv/Hwkb/xsFFf9XJGf/WSFn/3k4jP9D' +
      'HUT/fTyO/3s6jf95OIf/Rx5L/xQCE/9BKhAVBxT/bjt4/309jf9+Po7/fDuM/10qZf9eKmz/JxAo/3k6jP91N4j/VCJh/1Ii' +
      'Yf9SImD/Hwka/xYIE/8UBxL/QUcRFgcT/xcHFP9WJWX/UyFe/1YjYv9bJmj/djiI/3g5i/8hCh7/gD6R/3w8iv96O4v/ezuM' +
      '/244eP8PAg3/GQcX/yAKHf9CKhIaBxf/YzJu/3k/gv+HRZX/dTuB/0YaTP8WBhT/IQse/3g8iv96OY7/bjCC/1gkZv9RIV//' +
      'UB9d/1IfYP9RH17/HAoa/xwKGv9CQxQcChr/HAoa/xwKGv9QIF3/UCBd/1QfYf9SIGD/TyFc/2Epcv90NYb/dzmK/3k7jf8U' +
      'BRH/HAcY/1EnWv+APo//eTmI/3Qyg/9lNXD/Jg8m/0MrERwJGv8ZBxb/GAcV/xgHF/8VBRP/EwYS/3U5iP94Oov/dzmJ/z0V' +
      'Pv9QIF3/UCBd/1AgXf9QIF3/UCBd/1AgXf8cChr/Q0MNHAoa/1AgXf9QIF3/UCBd/1AgXf9QIF3/UCBd/1IeXv90Nof/NhM5' +
      '/3o6i/+APJD/GQcW/0NRBSMMIP8aCBj/FQYS/xYGFP8aBxj/RDAMIQoc/3Y6if94Oor/eTqL/xsHGf9QIF3/UCBd/1AgXf9Q' +
      'IF3/UCBd/1AgXf8cChr/REMNHAoa/1AgXf9QIF3/UCBd/1AgXf9QIF3/UCBd/1AgXf93OYj/Hgke/3k5if95OIr/HQgZ/0Uu' +
      'CRgHFv8eBh7/dzqH/3U4iP90OYj/IAoe/xQGE/9sM3v/UCBd/0U4BBwKGv8cChr/HAoa/xwKGv9FQw4cChr/HAoa/xwKGv8c' +
      'Chr/HAoa/1AgXf9QIF3/eD2I/xgNGP8ZBxj/MRM2/3Q0hP91NoT/HAkc/0YvBBYFFf8lDCb/JQsq/xkJGv9GNAQcChr/HAoa' +
      '/xwKGv8cChr/RkcFHAoa/1AgXf9QIF3/HAoa/xwKGv9GTQQRBA//IAog/yUNJv8ZCBf/R0gCHAoa/xwKGv9HSwEcChr/SEoD' +
      'HAoa/xwKGv8cChr/' },
    "CF-face": { label: "完成者五官", slot: "face", pixels:
      'MDEMh0SS/4dCkf9YKGH/KhAy/6dwm/+0gqf/tH6h/7iCn/+ocpD/fk5r/1EgWP+HQ5H/MEYJsoGj/615oP+veaH/rHmg/699' +
      'oP+ud5j/cTp2/2Yua/+GQY//MTEDhEKP/2ozc/89GUP/MTYHzpem/6Bamf96Oob/cjJ8/349iP9IGUv/g0KL/zFFBXU6gP9z' +
      'N4H/eDWJ/3U9h//Diab/MU0CUyRW/4ZAj/8yMQOJRZT/aC5v/0ggT/8yOwJwMnv/UB9V/zJDAmsyb/9nL3T/Mk0CUSVR/45B' +
      'lP8zMgkSBxP/EAgP/x4JG/8RBRH/GAgW/xEFEf8WBhX/GwcZ/xMGEv8zPAFKHU3/M0YIGQcW/xUGEv8TBhL/EwcS/xoHGP8T' +
      'BBL/Gwgb/w0GDf80MQyWUKb/GgcX/xgGFf8WBRL/GAYW/xoHF/8YCBb/FwYU/x0HGf8RBQ7/LB0k/xgGHP80RAsYDxL/IBcc' +
      '/xcFE/8aBhX/GQcW/xcHFf8YBhX/GAYV/xcGFP8ZCBb/GgYX/zUxDI9Jn/8eChz/Hwgb/8rEyf/17Oz/HQka/xkIFv8VBhP/' +
      '7ezt/6KeoP8cCRn/DAQO/zVECxoHFf8ZBxT/6ejp/+fl5/8ZBxb/GwkX/x8PHf/27+z/IxAi/yQOIf8bBxr/NjEBjEia/zYz' +
      'CR4LGf/Ny9D/+fX6/xcGFP8aCBb/Hwka//f4+P+ppab/GgkV/zZFCBcGE//z8/P/8vLy/xoIF/8bCBf/Hw4b//r5+P8gDhz/' +
      'Nk4BHQAo/zcxAohGl/9+U2X/NzQI/fLr//////8hCx7/HQkZ/xoIGP8bCRn/HQoZ/x0LGf83RQciCR3/GAcV/x0KG/8bCRn/' +
      'Hwob/ywTKv////3/N04BJwgu/zgxAoM/jf9BF0L/ODQI/fLo//38/f9EJEb/FQQQ/xwJGf8ZBxb/HQoa/x0IGf84RQcUCA//' +
      'GQgW/xcIFf8eChv/OR85/0sqSf///f3/OE4BNxc8/zkxAohDk/9AF0L/OTUH+/n4/04nU/9FIkf/RSNG/0QjRf9EIkT/OBg8' +
      '/zlFB0ckSf9DI0X/QyFF/0AgQf9BH0L/RyJK//37+v85TQJCHEj/XChg/zoxA4VBj/+EP4//QhxH/zo2Bf38+/86FTn/RiNH' +
      '/0YjR/9BH0P/OkUGQBlB/0YiRv9AH0L/RiJH//3//f/9/Pv/Ok0BRB9J/zw1BP2op//9oqP//aSj//ylpP88SAT9paX//Jqe' +
      '//2mof/9p6j/PTUE/aen//2opf/9m5z//aOh/z1IBP+iov/9nZ///aSh//2Zmf8+PwO3aWD/t2lg/7dpYP8=' },
    "CF-top": { label: "五分袖襯衫", slot: "top", pixels:
      'QTICHQka/45lY/9CNAMLAAv/g2hi/4NoZP9DRwG0kIn/RDkFOBg5/zgYOf84GDn/OBg5/zgYOf9EQgU4GDn/OBg5/zgYOf84' +
      'GDn/OBg5/0U5BTgYOf/ewOD/27ve/97A4P84GDn/RUEGr11V/zgYOf/ewOD/27ve/97A4P84GDn/RjgGOBg5/zgYOf/bu97/' +
      '27ve/97A4P84GDn/RkIGOBg5/97A4P/v1vX/27ve/zgYOf84GDn/RzYJOBg5/zgYOf/bu97/OBg5/97A4P/dvd//3sDg/zgY' +
      'Of84GDn/R0EJOBg5/zgYOf/ewOD/3L/e/97A4P84GDn/27ve/zgYOf84GDn/SDUKOBg5/9u73v/bu97/27ve/1MrXv/ewOD/' +
      '3sHg/92+4P84GDn/OBg5/0hACyIPIf84GDn/OBg5/9y+3//ewuD/3sDg/zgYOf/bu97/27ve/9u73v84GDn/STQYOBg5/9u7' +
      '3v/bu97/3sDf/9y/3v9HJE//3sDh/9/D4f8sCzX/SCVN/+jM6v8TCxT/6Mzs/+TJ6P88Hz//4MXi/9/A4f9MJVP/OBg5/93C' +
      '4P/PudD/27ve/9u73v84GDn/SjMaOBg5/zgYOf/Zu9z/27ve/96/3//eweH/Uipa/+DE4f83ET7/aT5t/29Jef+piq//ZDlp' +
      '/4JViv9RKVf/Xjhq/0EiR//hxuX/RR9J/+DE4P/dv9//2bja/9u73v/Zu9z/OBg5/zgYOf9LMxo4GDn/27ve/9m73P/Zu9z/' +
      '27ve/97A4P/fxOH/SCNN/9m73P/cvN//38Li/2M7cP/ewOD/3L3e/9u+3v/cvt//3sXk/0gjTf/hxuf/3sDh/9u73f/dwt//' +
      '2bvc/9m73P/bu97/OBg5/0wyHDgYOf84GDn/27ve/9m73P/Zu9z/zq/S/+rP7f/fv+D/38Ph/96/4P/ev+D/3b/f/2o/d//g' +
      'w+L/6M3n/97B4P/ewOD/3b7f/9/B4//cvuD/0LTU/59+pP/bvt7/2bvc/9m73P/bu97/OBg5/zgYOf9NMR44GDn/OBg5/9u7' +
      '3v/bu97/2bvc/97B4P/Ttdn/8dXx/97A4P/ewOD/3cDg/97A4P/eweD/aT91/+TJ5f9BHkT/3b3f/92/3//eweD/3sHh/97C' +
      '4v+zlbn/rIyx/92/3//cwN//2bvc/9u73v/bu97/OBg5/zgYOf9OMR44GDn/27ve/9u73v/bu97/27ve/97A4f/LrtD/xabJ' +
      '/9y/3//dwd//3sDg/93A3//ewOD/bUN5/9y93v/bvN3/38Lh/97A4P/fwOD/38Li/9y/4P+YeJz/s5e5/9293//dv9//27ve' +
      '/9u73v/bu97/27ve/zgYOf9PMCA4GDn/2bvc/9m73P/bu97/27ve/9m73P/Zu9z/2bvc/2E3ZP/Zu9z/3cDf/96/4P/ewOD/' +
      '3sHg/3dLg//fw+H/3L7e/93A3//eweD/38Hg/97B4P/cv9//Lg0z/9u93v/Zu9z/2bvc/9m73P/bu97/27ve/9m73P/Zu9z/' +
      'OBg5/1AvIjgYOf84GDn/2bvc/5Zwnv+WcJ7/2bvc/97B4f/ewOD/2bvc/0smTf/Wutr/3cHf/96/4P/dwOD/3sDf/25EfP/h' +
      'weL/PhZA/92/4P/ev+D/3sHg/97A4P/cwN7/LQgw/8emzf/Zu9z/38Ti/9u93v/Zu9z/lnCe/5Zwnv/Zu9z/OBg5/zgYOf9R' +
      'MCA4GDn/2bvc/9u73v/bu97/3cLh/4tjm/+CWY//poSx/0glS//Yutv/3L/e/92/3//dwN//3sHh/2pAd//jyuP/QR5C/92/' +
      '4P/dv9//3sHg/97B4P/bv93/LAwu/512pv/cvd//3sHg/9/C4f/ev9//27ze//LV8//Zu9z/OBg5/1IwIDgYOf/bu97/OBg5' +
      '/92/3v/dwOD/3L/d/9i52v/ew+L/OBg5/9Gv1f/dv97/2bvc/93A3//eweH/cEV9/9u73v/cv97/3b7f/97B4P/ewuD/2bvc' +
      '/9zA3/8nDSn/2rvd/97A4P/dvt//t5u6/xkBFv8UBhL/OBg5/xAFDv84GDn/UzEYOBg5/2RWbv84GDn/OBg5/9y+3//ew9//' +
      'zKvT/zAVLv/WuNr/3cDf/92/3v/dwOD/3sDf/3VKg//cu93/3cDf/9693v/fweD/3sDf/97C4f/cwN7/Jwwk/+TK5P/jxuT/' +
      'U0sCOBg5/zgYOf9TTgE4GDn/VDQYOBg5/zgYOf84GDn/OBg5/+jL7P/cvt7/3sDf/97A4P/fwOD/3r/g/3ZKhv/ixuL/RyJJ' +
      '/+DF4v/ev9//3cDg/97B4P/dv+D/iHKK/wgABP84GDn/OBg5/zgYOf84GDn/VFACGgUX/xcFEv9VNxIaCBb/7tnx/97C4P/d' +
      'v+D/3b/f/9/C4f/gwuL/dEmD/+HD4f9BHUX/3sHg/9y/3//cwN7/3sDg/97C4P+VfpX/FgcU/xcIFf9WNxEXBhP/Oig9/zon' +
      'PP9CLkH/NiM3/z0oPv9LNk3/IRAi/zMgNP85Jjv/Oyg8/0k1Sf9BLkL/RjRH/zspPf82KDj/Gwga/1ZJASYSIP8=' },
    "CF-shoes": { label: "皮鞋", slot: "shoes", pixels:
      'ZzoBIxku/2dFASMZLv9oMwsjGS7/Ixku/yMZLv8jGS7/Ixku/yMZLv8jGS7/STRQ/yMZLv8jGS7/Ixku/2hCCyMZLv8jGS7/' +
      'Ixku/0k0UP8jGS7/Ixku/yMZLv8jGS7/Ixku/yMZLv8jGS7/aTIMIxku/0k0UP9iRmn/YkZp/2JGaf9iRmn/YkZp/4Behf+A' +
      'XoX/STRQ/0k0UP8jGS7/aUIMIxku/0k0UP9JNFD/gF6F/4Behf9iRmn/YkZp/2JGaf9iRmn/YkZp/0k0UP8jGS7/ajENIxku' +
      '/2JGaf+0i7X/tIu1/7SLtf9iRmn/YkZp/2JGaf9iRmn/STRQ/0k0UP9JNFD/Ixku/2pCDSMZLv9JNFD/STRQ/0k0UP9iRmn/' +
      'YkZp/2JGaf9iRmn/tIu1/7SLtf+0i7X/YkZp/yMZLv9rMA4jGS7/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9J' +
      'NFD/STRQ/zMmPv8zJj7/Ixku/2tCDiMZLv8zJj7/MyY+/0k0UP9JNFD/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JG' +
      'af8jGS7/bDAOIxku/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv9JNFD/STRQ/yMZLv9sQg4jGS7/' +
      'STRQ/0k0UP8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/Ixku/20wDiMZLv9wVXf/cFV3/3BVd/9w' +
      'VXf/cFV3/3BVd/9wVXf/cFV3/0k0UP9JNFD/STRQ/0k0UP8jGS7/bUIOIxku/0k0UP9JNFD/STRQ/0k0UP9wVXf/cFV3/3BV' +
      'd/9wVXf/cFV3/3BVd/9wVXf/cFV3/yMZLv9uMA4jGS7/STRQ/0k0UP9JNFD/STRQ/0k0UP9JNFD/STRQ/0k0UP9JNFD/STRQ' +
      '/0k0UP8jGS7/Ixku/25CDiMZLv8jGS7/STRQ/0k0UP9JNFD/STRQ/0k0UP9JNFD/STRQ/0k0UP9JNFD/STRQ/0k0UP8jGS7/' +
      'bzEMIxku/yMZLv8jGS7/Ixku/yMZLv8jGS7/Ixku/yMZLv8jGS7/Ixku/yMZLv8jGS7/b0MMIxku/yMZLv8jGS7/Ixku/yMZ' +
      'Lv8jGS7/Ixku/yMZLv8jGS7/Ixku/yMZLv8jGS7/' },
    "CF-bottom": { label: "長褲", slot: "bottom", pixels:
      'VjcSKSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8p' +
      'IDP/VzcSKSAz/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQ' +
      'hP8pIDP/WDUWKSAz/ykgM/8pIDP/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE' +
      '/1dQhP9XUIT/V1CE/ykgM/8pIDP/KSAz/1k1FikgM/9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/' +
      'V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/ykgM/9aNRYpIDP/V1CE/2VemP9lXpj/ZV6Y/2VemP9l' +
      'Xpj/ZV6Y/2VemP9XUIT/V1CE/1dQhP9XUIT/aGCV/2hglf9oYJX/aGCV/2hglf9oYJX/ZV6Y/1dQhP8pIDP/WzUWKSAz/1dQ' +
      'hP9lXpj/ZV6Y/2VemP9lXpj/ZV6Y/2VemP9lXpj/V1CE/1dQhP9XUIT/V1CE/2hglf9oYJX/aGCV/2hglf9oYJX/ZV6Y/2Ve' +
      'mP9XUIT/KSAz/1w1FikgM/9XUIT/RDtr/2VemP9lXpj/ZV6Y/2VemP9lXpj/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/aGCV' +
      '/2hglf9oYJX/aGCV/2hglf9EO2v/V1CE/ykgM/9cTAEpIDP/XTQYKSAz/ykgM/9XUIT/RDtr/2VemP9lXpj/ZV6Y/2VemP9l' +
      'Xpj/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/aGCV/2hglf9oYJX/aGCV/2hglf9EO2v/V1CE/ykgM/8pIDP/XjQYKSAz/ykg' +
      'M/9XUIT/RDtr/3pyqv9lXpj/ZV6Y/2VemP9XUIT/V1CE/ykgM/8pIDP/KSAz/ykgM/9XUIT/V1CE/2hglf9oYJX/aGCV/2hg' +
      'lf9EO2v/V1CE/ykgM/8pIDP/XzQLKSAz/ykgM/9XUIT/RDtr/3pyqv9lXpj/ZV6Y/2VemP9XUIT/V1CE/ykgM/9fQQspIDP/' +
      'V1CE/1dQhP9oYJX/aGCV/2hglf96cqr/RDtr/1dQhP8pIDP/KSAz/2AzDCkgM/8pIDP/V1CE/1dQhP9EO2v/ZV6Y/2VemP9l' +
      'Xpj/ZV6Y/1dQhP9XUIT/KSAz/2BCCykgM/9XUIT/aGCV/2hglf9oYJX/enKq/0Q7a/9XUIT/V1CE/ykgM/8pIDP/YTMLKSAz' +
      '/1dQhP9XUIT/V1CE/0Q7a/9lXpj/ZV6Y/2VemP9XUIT/V1CE/ykgM/9hQgspIDP/V1CE/1dQhP9oYJX/aGCV/2hglf9EO2v/' +
      'V1CE/1dQhP9XUIT/KSAz/2IzCykgM/9XUIT/V1CE/2VemP9EO2v/ZV6Y/2VemP9lXpj/V1CE/1dQhP8pIDP/YkILKSAz/1dQ' +
      'hP9XUIT/aGCV/2hglf9oYJX/RDtr/2VemP9XUIT/V1CE/ykgM/9jMwspIDP/V1CE/2VemP9lXpj/RDtr/2VemP9lXpj/ZV6Y' +
      '/1dQhP9XUIT/KSAz/2NCCykgM/9XUIT/V1CE/2hglf9oYJX/aGCV/0Q7a/9lXpj/aGCV/1dQhP8pIDP/ZDMLKSAz/1dQhP9l' +
      'Xpj/ZV6Y/0Q7a/9lXpj/ZV6Y/2VemP9XUIT/V1CE/ykgM/9kQgspIDP/V1CE/1dQhP9oYJX/aGCV/2hglf9EO2v/ZV6Y/2hg' +
      'lf9XUIT/KSAz/2UzCykgM/9XUIT/ZV6Y/2VemP9EO2v/ZV6Y/2VemP9lXpj/V1CE/1dQhP8pIDP/ZUILKSAz/1dQhP9XUIT/' +
      'V1CE/2hglf9oYJX/RDtr/2VemP9oYJX/V1CE/ykgM/9mMwspIDP/V1CE/2VemP9lXpj/ZV6Y/2VemP9lXpj/ZV6Y/1dQhP9X' +
      'UIT/KSAz/2ZCCykgM/9XUIT/V1CE/1dQhP9oYJX/aGCV/2hglf9oYJX/aGCV/1dQhP8pIDP/ZzMLKSAz/1dQhP9EO2T/RDtk' +
      '/0Q7ZP9lXpj/ZV6Y/2VemP9XUIT/V1CE/ykgM/9nQgspIDP/V1CE/1dQhP9XUIT/aGCV/2VemP9EO2T/RDtk/0Q7ZP9XUIT/' +
      'KSAz/2gzCikgM/9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/ykgM/9oQgspIDP/KSAz/1dQhP9XUIT/V1CE/1dQ' +
      'hP9XUIT/V1CE/1dQhP9XUIT/KSAz/2kzCikgM/9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/ykgM/9pQwopIDP/' +
      'V1CE/1dQhP9XUIT/V1CE/1dQhP9XUIT/V1CE/1dQhP8pIDP/ajMKKSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8p' +
      'IDP/KSAz/2pDCikgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8=' },
    "PL-hand": { label: "綠色陽傘", slot: "hand", pixels:
      'CF8DKCQb/ygkG/8oJBv/CV4FKCQb///tnf/wxGX/tYE2/ygkG/8KXQcoJBv/8MRl///tnf/wxGX/8MRl/7WBNv8oJBv/C10H' +
      'KCQb//DEZf/wxGX/8MRl//DEZf+1gTb/KCQb/wxTESgkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8o' +
      'JBv/tYE2//DEZf/wxGX/tYE2/7WBNv8oJBv/DVATKCQb/ygkG/8oJBv/eJpd/3iaXf94ml3/eJpd/0VoPf9FaD3/RWg9/0Vo' +
      'Pf9FaD3/RWg9/ygkG/8oJBv/tYE2/7WBNv+1gTb/KCQb/w5MGCgkG/94ml3/eJpd/3iaXf94ml3/eJpd/3iaXf94ml3/eJpd' +
      '/0VoPf9FaD3/eJpd/3iaXf94ml3/eJpd/6rAeP94ml3/eJpd/3iaXf8oJBv/KCQb/ygkG/8oJBv/KCQb/w9KHCgkG/94ml3/' +
      'eJpd/3iaXf94ml3/eJpd/3iaXf94ml3/eJpd/0VoPf9FaD3/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/' +
      'qsB4/05wP/94ml3/eJpd/3iaXf94ml3/KCQb/ygkG/8QSR4oJBv/eJpd/3iaXf94ml3/eJpd/3iaXf94ml3/eJpd/3iaXf9F' +
      'aD3/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP9OcD//qsB4/6rAeP94ml3/eJpd/3iaXf94' +
      'ml3/eJpd/ygkG/8RRyIoJBv/eJpd/3iaXf94ml3/8+XH/3iaXf94ml3/eJpd/3iaXf94ml3/RWg9/6rAeP+qwHj/qsB4/6rA' +
      'eP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/TnA//6rAeP+qwHj/qsB4/6rAeP9NcD3/lK1p/3iaXf94ml3/eJpd/ygk' +
      'G/8oJBv/EkYkKCQb/3iaXf/z5cf/eJpd/3iaXf/z5cf/eJpd/3iaXf/z5cf/eJpd/0VoPf+qwHj/qsB4/6rAeP+qwHj/qsB4' +
      '/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/05wP/+qwHj/qsB4/6rAeP+qwHj/qsB4/01wPf+UrWn/lK1p/5Staf94ml3/eJpd' +
      '/3iaXf8oJBv/E0UmKCQb/3iaXf94ml3/8+XH//Plx/94ml3/8+XH/3iaXf/z5cf/8+XH/0VoPf+qwHj/qsB4/6rAeP+qwHj/' +
      'qsB4//Plx/+qwHj/qsB4/6rAeP+qwHj/qsB4/05wP/+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/TXA9/5Staf+UrWn/' +
      'lK1p/5Staf94ml3/eJpd/ygkG/8URCgoJBv/eJpd/3iaXf94ml3/eJpd//Plx//z5cf/8+XH//Plx//z5cf/RWg9/6rAeP+q' +
      'wHj/qsB4//Plx/+qwHj/qsB4//Plx/+qwHj/qsB4//Plx/+qwHj/qsB4/05wP/+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+q' +
      'wHj/TXA9/5Staf+UrWn/lK1p/5Staf+UrWn/eJpd/3iaXf8oJBv/FUMqKCQb/3iaXf94ml3/eJpd/3iaXf94ml3/eJpd/3ia' +
      'Xf/z5cf/eJpd/0VoPf+qwHj/qsB4/6rAeP+qwHj/8+XH//Plx/+qwHj/8+XH/6rAeP/z5cf/8+XH/6rAeP9OcD//qsB4/6rA' +
      'eP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/TXA9/5Staf+UrWn/lK1p/5Staf+UrWn/eJpd/3iaXf8oJBv/FkMrKCQb' +
      '/3iaXf94ml3/eJpd/3iaXf94ml3/eJpd/3iaXf/z5cf/eJpd/0VoPf+qwHj/qsB4/6rAeP+qwHj/qsB4//Plx//z5cf/8+XH' +
      '//Plx//z5cf/qsB4/6rAeP9OcD//qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/TXA9/5Staf+UrWn/lK1p' +
      '/5Staf+UrWn/lK1p/3iaXf94ml3/KCQb/xdCLSgkG//wxGX/8+XH//Plx//z5cf/8+XH/3iaXf94ml3/eJpd//Plx/9FaD3/' +
      'qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP/z5cf/qsB4/6rAeP+qwHj/TnA//6rAeP+qwHj/qsB4/6rAeP+qwHj/' +
      'qsB4//Plx/+qwHj/qsB4/6rAeP9NcD3/lK1p/5Staf+UrWn/lK1p/5Staf+UrWn/lK1p/3iaXf94ml3/KCQb/xhCLfDEZf/w' +
      'xGX/KCQb//Plx//z5cf/5M+e//Plx//z5cf/8+XH/3iaXf9FaD3/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP/z' +
      '5cf/qsB4/6rAeP+qwHj/TnA//6rAeP+qwHj/qsB4//Plx/+qwHj/qsB4//Plx/+qwHj/qsB4//Plx/9NcD3/lK1p/5Staf+U' +
      'rWn/lK1p/5Staf+UrWn/lK1p/5Staf94ml3/KCQb/xlCLigkG/8oJBv/KCQb/0NdNv9DXTb/Q102/+TPnv/kz57/8+XH//Pl' +
      'x/94ml3/eJpd//Plx//z5cf/8+XH//Plx/94ml3/eJpd/6rAeP/z5cf/qsB4/6rAeP9OcD//qsB4/6rAeP+qwHj/qsB4//Pl' +
      'x//z5cf/qsB4//Plx/+qwHj/8+XH//Plx/+qwHj/TXA9/5Staf+UrWn/lK1p/5Staf+UrWn/lK1p/5Staf94ml3/eJpd/ygk' +
      'G/8aQi4oJBv/KCQb/ygkG/+Llmv/Q102/0NdNv9DXTb/Q102//Plx//z5cf/8MRl//Plx//z5cf/8+XH//Plx//z5cf/8+XH' +
      '//Plx//z5cf/8+XH/6rAeP+qwHj/TnA//6rAeP+qwHj/qsB4/6rAeP+qwHj/8+XH//Plx//z5cf/8+XH//Plx/+qwHj/qsB4' +
      '/01wPf+UrWn/lK1p/5Staf+UrWn/lK1p/5Staf+UrWn/lK1p/3iaXf8oJBv/G0MuKCQb/ygkG/+Llmv/i5Zr/4uWa/+Llmv/' +
      'Q102/0NdNv/wxGX/8MRl/ygkG/9DXTb/Q102/0NdNv9DXTb/Q102/97Kmv/z5cf/8+XH//Plx/9OcD//qsB4/6rAeP+qwHj/' +
      'qsB4/6rAeP+qwHj/qsB4/6rAeP/z5cf/qsB4/6rAeP+qwHj/qsB4/01wPf+UrWn/lK1p/5Staf+UrWn/lK1p/5Staf+UrWn/' +
      'lK1p/3iaXf94ml3/KCQb/xxELSgkG/8oJBv/i5Zr/4uWa/+Llmv/i5Zr/0NdNv9DXTb/KCQb/0NdNv9DXTb/Q102/0NdNv9D' +
      'XTb/Q102/ypIMf/eypr/3sqa//Plx//z5cf/eJpd/3iaXf/z5cf/eJpd/6rAeP+qwHj/qsB4/6rAeP/z5cf/qsB4/6rAeP+q' +
      'wHj/qsB4/01wPf+UrWn/lK1p/5Staf+UrWn/lK1p//Plx/+UrWn/lK1p/5Staf94ml3/KCQb/x1FLSgkG/8oJBv/i5Zr/4uW' +
      'a/+Llmv/i5Zr/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv8qSDH/Q102/0NdNv9DXTb/8+XH//DEZf/z5cf/8+XH//Pl' +
      'x//z5cf/8+XH//Plx//z5cf/qsB4//Plx/+qwHj/qsB4/6rAeP+qwHj/TXA9/5Staf+UrWn/8+XH/5Staf+UrWn/8+XH/5St' +
      'af+UrWn/8+XH/3iaXf94ml3/KCQb/x5GLCgkG/8oJBv/i5Zr/4uWa/+Llmv/i5Zr/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102' +
      '/ypIMf9DXTb/Q102/0NdNv/wxGX/8MRl/ygkG/9DXTb/Q102/0NdNv9DXTb/8+XH//Plx//z5cf/qsB4/6rAeP+qwHj/qsB4' +
      '/6rAeP9NcD3/lK1p/5Staf/z5cf/8+XH/5Staf/z5cf/lK1p//Plx//z5cf/lK1p/3iaXf8oJBv/H0crKCQb/ygkG/8oJBv/' +
      'i5Zr/4uWa/+Llmv/Q102/0NdNv9DXTb/Q102/ypIMf9DXTb/Q102/0NdNv9DXTb/Q102/ygkG/9DXTb/Q102/0NdNv9DXTb/' +
      'Q102/0NdNv8qSDH/3sqa//Plx//z5cf/qsB4/6rAeP+qwHj/TXA9/5Staf+UrWn/lK1p//Plx//z5cf/8+XH//Plx//z5cf/' +
      'lK1p/5Staf94ml3/KCQb/yBJKigkG/8oJBv/i5Zr/4uWa/9DXTb/Q102/0NdNv9DXTb/Kkgx/0NdNv9DXTb/Q102/0NdNv9D' +
      'XTb/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/ypIMf9DXTb/3sqa//Plx//z5cf/qsB4/6rAeP9NcD3/lK1p/5Staf+U' +
      'rWn/lK1p/5Staf/z5cf/lK1p/5Staf+UrWn/lK1p/3iaXf94ml3/KCQb/yFKKSgkG/8oJBv/i5Zr/4uWa/+Llmv/i5Zr/ypI' +
      'Mf9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Kkgx/0NdNv/eypr/8+XH//Pl' +
      'x/+qwHj/qsB4/01wPf+UrWn/lK1p/5Staf+UrWn/lK1p//Plx/+UrWn/lK1p/5Staf+UrWn/lK1p/3iaXf8oJBv/IksoKCQb' +
      '/4uWa/+Llmv/i5Zr/4uWa/8qSDH/i5Zr/4uWa/9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102' +
      '/ypIMf9DXTb/Q102/97Kmv/z5cf/8+XH//DEZf/z5cf/8+XH//Plx//z5cf/8+XH/5Staf/z5cf/lK1p/5Staf+UrWn/lK1p' +
      '/5Staf94ml3/KCQb/yNLKCgkG/8oJBv/i5Zr/4uWa/+Llmv/i5Zr/4uWa/+Llmv/i5Zr/4uWa/9DXTb/Q102/0NdNv9DXTb/' +
      'Q102/0NdNv9DXTb/Q102/0NdNv8qSDH/Q102/0NdNv9DXTb/8+XH//DEZf/wxGX/KCQb//Plx//z5cf/8+XH//Plx//z5cf/' +
      'lK1p/5Staf+UrWn/lK1p/5Staf+UrWn/eJpd/ygkG/8kTCcoJBv/i5Zr/4uWa/+Llmv/i5Zr/4uWa/+Llmv/i5Zr/4uWa/+L' +
      'lmv/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv8qSDH/Q102/0NdNv9DXTb/Q102/0NdNv8oJBv/Q102/0NdNv9D' +
      'XTb/Q102/ypIMf/z5cf/8+XH//Plx/+UrWn/lK1p/5Staf+UrWn/eJpd/ygkG/8lTCcoJBv/KCQb/4uWa//wxGX/i5Zr/4uW' +
      'a/+Llmv/i5Zr/4uWa/+Llmv/i5Zr/4uWa/+Llmv/i5Zr/4uWa/9DXTb/Q102/0NdNv8qSDH/Q102/0NdNv9DXTb/Q102/0Nd' +
      'Nv9DXTb/Q102/0NdNv9DXTb/Q102/ypIMf9DXTb/8+XH//Plx//z5cf/8+XH//Plx/+UrWn/eJpd/ygkG/8mTiXwxGX/8MRl' +
      '/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/i5Zr/4uWa/+Llmv/i5Zr/0NdNv9DXTb/Kkgx/0NdNv9DXTb/Q102' +
      '/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv8qSDH/Q102/0NdNv9DXTb/eJpd//Plx//z5cf/8+XH/3iaXf8oJBv/J08B' +
      'KCQb/ydXHCgkG/8oJBv/KCQb/4uWa/+Llmv/i5Zr/4uWa/8qSDH/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/Q102/0NdNv9D' +
      'XTb/Q102/0NdNv8qSDH/Q102/0NdNv9DXTb/Q102//Plx//z5cf/8MRl/ygkG/8oVxwzJBn/uIRg/ygkG/+Llmv/i5Zr/4uW' +
      'a/+Llmv/Kkgx/0NdNv9DXTb/Q102/4uWa/+Llmv/i5Zr/4uWa/+Llmv/i5Zr/0NdNv9DXTb/Kkgx/0NdNv9DXTb/Q102/0Nd' +
      'Nv9DXTb/8MRl//DEZf8oJBv/KVYcMyQZ/zMkGf+4hGD/f1E3/ygkG/+Llmv/i5Zr/4uWa/8qSDH/i5Zr/4uWa/+Llmv/i5Zr' +
      '/4uWa/+Llmv/i5Zr/4uWa/+Llmv/i5Zr/4uWa/8qSDH/Q102/0NdNv9DXTb/Q102/0NdNv9DXTb/KCQb/ypWHDMkGf+4hGD/' +
      'f1E3/zMkGf8oJBv/i5Zr/4uWa//wxGX/Kkgx/4uWa/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/4uWa/+Llmv/' +
      'i5Zr/ypIMf+Llmv/i5Zr/4uWa/+Llmv/i5Zr/ygkG/8rVgQzJBn/uIRg/39RN/8zJBn/K1sFKCQb//DEZf/wxGX/KCQb/ygk' +
      'G/8raAkoJBv/i5Zr/4uWa/8qSDH/8MRl/4uWa/+Llmv/i5Zr/0NdNv8sVgQzJBn/uIRg/39RN/8zJBn/LF0CKCQb/ygkG/8s' +
      'aQgoJBv/KCQb//DEZf/wxGX/KCQb/ygkG/8oJBv/KCQb/y1VBTMkGf/wxGX/8MRl/39RN/8zJBn/LWwBKCQb/y5VBTMkGf+4' +
      'hGD/f1E3//DEZf/wxGX/L1UEMyQZ/7iEYP9/UTf/MyQZ/zBVBDMkGf+4hGD/f1E3/zMkGf8xVAQzJBn/MyQZ/7iEYP8zJBn/' +
      'MlQEMyQZ/7iEYP9/UTf/MyQZ/zNUBDMkGf+4hGD/f1E3/zMkGf80UwUzJBn/MyQZ/7iEYP9/UTf/MyQZ/zVTBDMkGf9/UTf/' +
      'uIRg/zMkGf82UwQzJBn/uIRg/39RN/8zJBn/N1MEMyQZ/7iEYP9/UTf/MyQZ/zhSBTMkGf8zJBn/uIRg/39RN/8zJBn/OVIE' +
      'MyQZ/39RN/+4hGD/MyQZ/zpSBDMkGf+4hGD/f1E3/zMkGf87UgQzJBn/uIRg/39RN/8zJBn/PFIEMyQZ/7iEYP9/UTf/MyQZ' +
      '/z1RBDMkGf9/UTf/uIRg/zMkGf8+UQQzJBn/uIRg/39RN/8zJBn/P1EEMyQZ/7iEYP9/UTf/MyQZ/0BRBDMkGf+4hGD/f1E3' +
      '/zMkGf9BUAQzJBn/f1E3/7iEYP8zJBn/QlAEMyQZ/39RN/+4hGD/MyQZ/0NQBDMkGf+4hGD/f1E3/zMkGf9EUAQzJBn/uIRg' +
      '/39RN/8zJBn/RU8EMyQZ/39RN/+4hGD/MyQZ/0ZPBDMkGf9/UTf/uIRg/zMkGf9HTwQzJBn/uIRg/39RN/8zJBn/SE8EMyQZ' +
      '/7iEYP9/UTf/MyQZ/0lOBDMkGf9/UTf/uIRg/zMkGf9KTgQzJBn/f1E3/7iEYP8zJBn/S04EMyQZ/7iEYP9/UTf/MyQZ/0xN' +
      'BTMkGf8zJBn/uIRg/39RN/8zJBn/TU0EMyQZ//DEZf/wxGX/MyQZ/05NBTMkGf+4hGD/f1E3//DEZf/wxGX/T00EMyQZ/7iE' +
      'YP9/UTf/MyQZ/1BMBTMkGf8zJBn/uIRg/39RN/8zJBn/UUwEMyQZ/39RN/+4hGD/MyQZ/1JMBDMkGf+4hGD/f1E3/zMkGf9T' +
      'TAQzJBn/uIRg/39RN/8zJBn/VEsFMyQZ/zMkGf9/UTf/f1E3/zMkGf9VSwQzJBn/f1E3/39RN/8zJBn/VksEMyQZ/39RN/9/' +
      'UTf/MyQZ/1dLBDMkGf9/UTf/f1E3/zMkGf9XUQQzJBn/f1E3/39RN/8zJBn/WEsEMyQZ/39RN/9/UTf/MyQZ/1hRBDMkGf9/' +
      'UTf/f1E3/zMkGf9ZSwUzJBn/f1E3/7iEYP8zJBn/MyQZ/1lRBDMkGf9/UTf/f1E3/zMkGf9aSwUzJBn/f1E3/39RN/+4hGD/' +
      'MyQZ/1pRBDMkGf+4hGD/f1E3/zMkGf9bTAkzJBn/f1E3/7iEYP8zJBn/MyQZ/7iEYP9/UTf/f1E3/zMkGf9cTAgzJBn/f1E3' +
      '/39RN/+4hGD/uIRg/39RN/9/UTf/MyQZ/11NBjMkGf9/UTf/f1E3/39RN/9/UTf/MyQZ/15OBDMkGf8zJBn/MyQZ/zMkGf8=' },
    "PL-skin": { label: "創新者膚色", slot: "skin", pixels:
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
      'GAsN/xkLEP8=' },
    "PL-hair": { label: "中分長直髮", slot: "hair", pixels:
      'GjsKFx8V/xcfFf8XHxX/Fx8V/xcfFf8XHxX/Fx8V/xcfFf8XHxX/Fx8V/xs5DhcfFf8XHxX/Q1wv/0VhMP9CWy7/Fx8V/xcf' +
      'Ff8XHxX/Fx8V/z1WK/8/WSv/RWMx/xcfFf8XHxX/HDcSFx8V/xcfFf9CWyz/Vnc8/1V1PP9VdTv/WHk8/0tpMv9NbDb/SWsz' +
      '/0tsNf9DYjD/RWQw/1FyOf9QcDf/THA2/xcfFf8XHxX/HTUWFx8V/xcfFf9cg0P/Wnw//1d3Pv84Uyn/Izgb/yU7Hf8qQyH/' +
      'U3A4/1BuNf9IZzP/S2g0/1BxOf9QcTj/JTwe/yQ7Hf8mQR//U3M9/1N3O/8XHxX/Fx8V/x40GBcfFf8XHxX/U3Q5/1d4PP9V' +
      'dT3/Jz8f/0dmMf9jhUT/ZIZD/xctEv8bLxX/S2s0/0ZjM/9HZDP/JT4d/yM4G/9bfD//Y4lE/2KHRf8oPiD/W3o//1ByOv8X' +
      'HxX/Fx8V/x8yHBcfFf8XHxX/Fx8V/1Z3O/9ZeT//J0Ef/2CCP/9khkT/ZIdF/2iNR/9miEX/ZYdF/2SJRP9ffUL/Mkom/ypD' +
      'If9hgkL/YoJC/2KEQv9jh0P/Y4ZG/2aKRf9ih0T/KkMd/1l8P/8XHxX/Fx8V/xcfFf8gMR4XHxX/Fx8V/yw9IP9YeD3/WHg/' +
      '/y1FIv9kh0X/ZIZE/2KDQ/9nikT/UG43/1J0Nv9PbzX/Smkz/16CQf8pQh//LUQi/1V1Of9OcDX/UnQ3/09vNv9be0D/ZIdF' +
      '/2WKRP9kiEX/Lkgj/1t8Qf9ZfD//Fx8V/xcfFf8hMR4XHxX/Fx8V/1l6Pf9Ydz//JT0e/2KGQv9jhkL/Y4VD/2iORv9MaTT/' +
      'Y4VD/2GEQv9jhUP/MU8m/yxIH/8sRiH/V3c8/yM6Gv9khkj/ZopG/2WIR/9PcTf/UXE2/2WJRf9kiET/ZIlF/yc9HP9Wdz3/' +
      'Fx8V/xcfFf8iMCAXHxX/Fx8V/05sNf9aez//JDwa/6jFef9YeED/XIA9/1NzOP9liEP/Y4dE/2KEQv9jhkP/Y4RE/2WHRP9h' +
      'g0L/MUwi/0RhL/9kh0b/ZohG/2WHRv9njEb/ZYhG/2iNRv9ihUX/Z4lH/2CIQf/D4I7/Jz8c/1p7P/8XHxX/Fx8V/yMvIhcf' +
      'Ff8XHxX/Lzof/0pqNP8zSyf/wt2G/8Ddhv+/3In/UHA3/2WIRP9ihUP/ZIhE/2KFQv9fgkH/GjAU/xcnEf9ojEb/Y4ZF/2SF' +
      'Rf9FZDX/FycR/x4yFv9ihEX/ZopF/2SHRf9jiEX/X4NC/7/chv/C34z/tdKA/x41Gf9fgUH/Fx8V/xcfFf8kLyIXHxX/Fx8V' +
      '/0dnNP9cfED/IDUY/8Xfjv+92YD/V3s//8PckP+/3If/weCK/2KFRf9jiUP/GjEV/yA1GP8fNBj/GjEU/1+ERP9fgUL/HzQX' +
      '/x82GP8fMRb/bY9J/2aHRv9Xez3/v92I/8ThkP9ehED/v96E/8Pejv8fNhn/T3A4/xcfFf8XHxX/JS8NFx8V/2SGRP9khkT/' +
      'Fx8V/yA1GP9kh0T/Z4pF/3mYUv/B3Yn/wNuI/4KmXv/A3Ir/FisV/yVAAl56Qv8dLxX/JUUMGSgR/8Heh/+wynz/wd2J/8Lg' +
      'jf+62IL/Y4dC/2WJRP8XHxX/HTQX/05vNv8XHxX/Ji4OFx8V/xcfFf9khkT/ZIZE/xcfFf9khkT/YYJD/1JxOv9khkT/ZIZC' +
      '/2GBQ/9hgkf/wt2N/x0vFv8mRQ0gNRj/w9yQ/7zZhf9sjUj/Z4tG/2aJR/8gNRj/YoVC/xcfFf9oiUP/VHc9/xcfFf8XHxX/' +
      'Jy0OFx8V/xcfFf9YeD3/WHg9/yA1GP8gNRj/ZIZE/1dxP/9BYzL/ZYhE/2SHRf9Scjn/ZolE/2KFRf8nRg1HYTX/ZopE/1J0' +
      'OP9nh0X/Z4pG/yA1GP9ni0X/ZIhD/2WJRf8fNBb/SWkz/xcfFf8XHxX/KCwPFx8V/xcfFf8sPSD/WHg9/1h4Pf8gNRj/ZIZE' +
      '/2SGRP9khkT/Y4hD/2aJRf9liEb/UG43/2aHRP8eOBn/KEYOIDUY/2eJR/9skUn/ZIRD/2SIRf8gNRj/IDUY/2WIRP9khkT/' +
      'HTIW/0pqM/8XCA3/Fx8V/xcfFf8pLA8XHxX/Fx8V/yw9IP9YeD3/WHg9/xcfFf9khkT/ZIZE/yA1GP8gNRj/ZolF/2iNRv9q' +
      'jEn/aItI/x04Gv8pRg4gNRj/ZIlE/2aIRf80TSb/ZYdE/2OGRf8gNRj/aItG/xcfFf9sjkv/SWMx/2SGRP8XHxX/Fx8V/yos' +
      'DhcfFf8sPSD/ZIZE/1h4Pf9YeD3/ZIZE/2SGRP8gNRj/IDUY/2iLRv9nikf/L0Yj/2mMSP8gNRj/KkYOIDUY/yU1Gv9mi0b/' +
      'KT8e/2aKRf9mikX/IDUY/yA1GP9miUb/UXI4/yU8G/9khkT/LD0g/xcfFf8rKw8XHxX/Fx8V/yw9IP9HZjT/ZIZE/0dmNP9k' +
      'hkT/ZIZE/yA1GP9tlUv/ZIhF/2eLR/8qQyH/Z4tI/yA1GP8rRw4gNRj/ZYhG/yY8Hv9rj0r/ZopG/2SHRv8gNRj/Z4dG/0dm' +
      'NP8eMhf/R2Y0/yw9IP8XHxX/Fx8V/ywrDxcfFf8XHxX/LD0g/0dmNP9YeD3/R2Y0/xcfFf9khkT/IDUY/2aLRv9liET/WXo+' +
      '/1x3Qf8gNRj/IDUY/yxIDS5GIv9ig0f/Ijoa/2WJRP9liEX/IDUY/xcfFf9HZjT/IDQY/0dmNP8sPSD/Fx8V/xcfFf8tKw4X' +
      'HxX/Fx8V/yw9IP9HZjT/IDUY/0dmNP8XHxX/IDUY/2GDQ/9ni0j/Z4lG/yM+HP8gNRj/IDUY/y1IDSEwF/9oiUj/K0Qh/2mN' +
      'Sf9likT/ZIpG/xcfFf9HZjT/HzIY/0dmNP8sPSD/Fx8V/xcfFf8uKw0XHxX/Fx8V/yw9IP9HZjT/IDUY/0dmNP9khkT/IDUY' +
      '/2iMRv9ojEn/HjQa/yA1GP8gNRj/LkkML0Eg/2GDRf8cMBf/ao1J/2eKRv8bLBP/R2Y0/yE1GP9HZjT/LD0g/xcfFf8XHxX/' +
      'LysMFx8V/xcfFf8sPSD/R2Y0/yA1GP9YeD3/ZIZE/yA1GP9ni0n/ID0Z/yA1GP8gNRj/L0oLIDUY/yA1GP8gNRj/ZopH/2mP' +
      'R/8ZKxL/IDMY/0dmNP8XLRL/Fx8V/xcfFf8wKwsXHxX/Fx8V/yw9IP8sPSD/ZIZE/1h4Pf9khkT/ao5L/zhUJv8gNRj/IDUY' +
      '/zBMCSA1GP8gNRj/ZYZI/2CERP8bLhX/LD0g/xctEv8XHxX/Fx8V/zEsCRcfFf8sPSD/LD0g/2SGRP9YeD3/WHg9/xwyFP9e' +
      'fUH/IDUY/zFMCCQ/HP9njUj/Gy0V/2WHRf9FZDD/Fy0S/xctEv8XHxX/MiwJFx8V/yw9IP9khkT/LD0g/2SGRP9YeD3/Jz8e' +
      '/2mJSv8gNRj/MkwIIDEY/2aKR/8sRSP/HzUX/yw9IP8XLRL/LD0g/xcfFf8zLAkXHxX/Fx8V/yw9IP9khkT/R2Y0/2SGRP8g' +
      'NRj/IDUY/yA1GP8zTQcgNRj/IDUY/0dmNP8fORn/GSoU/xcfFf8XHxX/NCwHFx8V/xcfFf8XHxX/R2Y0/yA1GP8gNRj/IDUY' +
      '/zRQBEdmNP8XHxX/Fx8V/xcfFf81LQQXHxX/Fx8V/yw9IP9khkT/NVECFx8V/xcfFf82LgMXHxX/LD0g/2SGRP82UQEXHxX/' +
      'PSsCFx8V/xcfFf89UwIXHxX/Fx8V/z4rAhcfFf8XHxX/Pk4Ba49I/z5RAUdsNf8+UwIXHxX/Fx8V/z8rAxcfFf8XHxX/UnI5' +
      '/z8xAUlpNP8/NAEXBwn/P00ILkoj/0lpNP8cLhb/Lkki/0NhMP8mOx7/Fx8V/xcfFf9AKwwXHxX/Fx8V/1NzOv9JaTT/PVst' +
      '/yI7HP9ri0j/aYxI/ydDIf8cLRP/CwUG/xsLDv9ASwoOAgb/Plwp/2mKRv9pi0v/Gy8U/ytFIv9JaTT/TG02/xcfFf8XHxX/' +
      'QSoRFx8V/xcfFf9TdDj/V3o9/y5HJf88VS3/Ijkb/22QS/9ojEj/Jz4e/xouFP8pQB//KEcg/yM6G/8mQR7/DQYH/xAHCP9B' +
      'Rw8SCAn/JD0b/yM9G/8nPx7/GzEX/z5YLf9rjUr/aYxJ/xorFP8pQyL/TG02/0xtNv9nikb/Fx8V/xcfFf9CKhIXHxX/Fx8V' +
      '/1FyN/9sjUr/SWk0/0lpNP9JaTT/bZBM/0lpNP8kPBz/HjQY/yc+Hv9MbTb/JT0d/ydBHf8UCgr/CgUF/xcKCv9CRBJXPDb/' +
      'FQkK/wwGBv8sRyH/Jj0d/0xtNv8nPh7/Gi8X/0NdL/9JaTT/aYxJ/0lpNP9JaTT/SWk0/0xtNv9nikb/Fx8V/xcfFf9DKhEX' +
      'HxX/Fx8V/05sOf9ni0f/SWk0/0prNf8jOxz/SWk0/0lpNP8hNRf/HzUX/yY9Hv9MbTb/Jz4f/yY7Hv8mOx7/Jjse/0NFESY7' +
      'Hv8mOx7/Jjse/yY7Hv9MbTb/Jz8e/xswF/9bfED/SWk0/0lpNP8aLRP/Z4pG/0lpNP9MbTb/Z4pG/xcfFf8XHxX/RCoRFx8V' +
      '/xcfFf9Rcjr/apBI/0lpNP9JaDP/GCkR/2mNSP9mikb/MEsi/xsuFf9MbTb/TG02/yY7Hv8mOx7/Jjse/yY7Hv9ERREmOx7/' +
      'Jjse/yY7Hv8mOx7/TG02/0xtNv8cMBf/YIRC/2uMSv9qjUn/GSwT/2eKRv9nikb/TG02/2eKRv8XHxX/Fx8V/0UqDhcfFf9m' +
      'iUX/Jjoc/0lpNP8xSCP/RGAx/xorEv9qjEr/W3pB/1l6Pf8dMhf/TG02/yY7Hv8mOx7/RUkNJjse/0xtNv8mOx7/Y4hF/0dj' +
      'MP9igUb/CwYF/2eKRv9nikb/SWk0/0xtNv9MbTb/Fx8V/0YpDhcfFf8XHxX/Z4pG/yY6HP9JaTT/TG02/0loM/8VJQ7/ao5H' +
      '/ytGHf9cgD//TG02/0xtNv8mOx7/RkkOJjse/0xtNv9MbTb/X4BC/yI3G/8TCgv/Z4pG/0xtNv9nikb/HzcY/0xtNv9nikb/' +
      'Fx8V/xcfFf9HKA0XHxX/Fx8V/xcfFf9miUb/Jjoc/0lpNP9HZjT/HzcY/zZMJf9vlEz/FScS/1NyPP9MbTb/R0oOJjse/0xt' +
      'Nv8mOx7/JDoe/xEDAf9nikb/TG02/2eKRv8fNxj/S2c1/2eKRv8XHxX/Fx8V/xcfFf9IKAwXHxX/Fx8V/2SERP9miEb/Jjoc' +
      '/0lpNP9KaTX/GigT/2yNSP9tjk3/GiwU/0xtNv9ISw0mOx7/TG02/yY7Hv9MbTb/TG02/xooE/9MbTb/HzcY/0tnNf9MbTb/' +
      'Z4pG/xcfFf8XHxX/SSgMFx8V/xcfFf9njUb/Jjoc/0lpNP9LZzX/TG02/xooE/9wk0v/WXdA/ytDH/8XDw3/SUwMJjse/yY7' +
      'Hv9MbTb/TG02/xooE/9MbTb/HzcY/0tnNf9MbTb/Z4pG/xcfFf8XHxX/SigMFx8V/xcfFf9pkUj/Jjoc/0lpNP9JaTT/Smo2' +
      '/xooE/9skEj/FSkT/yY6HP8/Py7/Sk0LJjse/yY7Hv9MbTb/GigT/2eKRv9nikb/HzcY/0xtNv9MbTb/Fx8V/xcfFf9LKAsX' +
      'HxX/Fx8V/yY6HP8mOhz/U3I1/01sNP9JaTT/GigT/2aIRf8fMxn/KUEe/0tNCyY7Hv8mOx7/Jjse/xooE/9nikb/S2c1/x83' +
      'GP9LZzX/TG02/xcfFf8XHxX/TCcLFx8V/xcfFf8qPRn/Jjoc/0lpNP8sRiL/Smgy/0lpNP8aKBP/aY1G/yI3Gf9MTgtMbTb/' +
      'TG02/xooE/9JaTT/HzcY/0tnNf8fNxj/SWk0/0xtNv8XHxX/Fx8V/00nChcfFf9miEb/YnxJ/yY6HP9liUX/JDoc/0dlM/9J' +
      'aTT/GiwT/2OJRv9NTwpMbTb/TG02/0lpNP8fNxj/S2c1/x83GP8fNxj/TG02/2eKRv8XHxX/TiULFx8V/xcfFf8XHxX/ZohG' +
      '/yY6HP9mikT/M1An/0lpNP9JZzT/GzEV/yE7HP9OUAtMbTb/TG02/x83GP9LZzX/S2c1/x83GP8fNxj/Z4pG/xcfFf8XHxX/' +
      'Fx8V/08mCRcfFf9miEb/Fx8V/yY6HP9liUb/GSsT/0lpNP9Qbjr/ITcb/09QCkxtNv9MbTb/HzcY/0lpNP9MbTb/TG02/x83' +
      'GP8XHxX/Z4pG/xcfFf9QJgkXHxX/ZohG/yY6HP8mOhz/SWk0/0lpNP9JaTT/S2c1/xcKDP9QUApMbTb/TG02/x83GP9JaTT/' +
      'SWk0/0lpNP8fNxj/SWk0/2eKRv8XHxX/USYIFx8V/2aIRv8mOhz/YYVE/zNLKP8aKBP/SWk0/0lpNP9RUAocMhX/Y4dD/x83' +
      'GP9JaTT/GigT/0xtNv8fNxj/SWk0/2eKRv8XHxX/UiUKFx8V/2aIRv9miEb/Jjoc/2SHRP8zSyn/IDIa/0lpNP9JaTT/HC4W' +
      '/1JSCR83GP9JaTT/IDMa/0xtNv9MbTb/IDMa/2eKRv9MbTb/Fx8V/1MlCRcfFf8XHxX/Fx8V/2SFQ/9liUX/W31C/yM4G/9J' +
      'aTT/SWk0/1NSCUlpNP9JaTT/IDMa/0xtNv9MbTb/IDMa/xcfFf8XHxX/Fx8V/1QlCRcfFf8XHxX/Fx8V/2CERP8oOyH/aI1I' +
      '/yAzGv9JaTT/Fx8V/1RSCRcfFf9JaTT/IDMa/0xtNv8gMxr/TG02/xcfFf8XHxX/Fx8V/1UlCRcfFf8XHxX/Fx8V/2WJRf8o' +
      'PSD/Y4dG/yg+H/9JaTT/JTwc/1VTCElpNP8gMxr/TG02/yAzGv9MbTb/Fx8V/xcfFf8XHxX/ViYHFx8V/xcfFf9bfUD/bJJN' +
      '/2SHRv8mPhz/SWk0/1ZTB0lpNP9rj03/DgcH/yAzGv9MbTb/Fx8V/xcfFf9XJgcXHxX/Fx8V/yAqFv9li0n/Z4xH/yI3G/8X' +
      'HxX/V1MHFx8V/2OGSf8QBwn/IDMa/0xtNv8XHxX/Fx8V/1goBRcfFf8XHxX/YYRE/ydAH/8XHxX/WFMFFx8V/2eMTf8RBwj/' +
      'Fx8V/xcfFf9ZKAUXCg3/Fx8V/xcfFf8XHxX/HzcY/1lSBR83GP8fNxj/Fx8V/xcfFf8XHxX/WigGFx8V/xcfFf8XHxX/Fx8V' +
      '/x83GP8fNxj/WlEGHzcY/x83GP8UCwv/Fx8V/xcfFf8XHxX/WyoFFx8V/xcfFf8XHxX/HzcY/x83GP9bMAEXHxX/W08HFx8V' +
      '/x83GP8fNxj/EAkK/xcfFf8XHxX/Fx8V/1wrBhcfFf8XHxX/Fx8V/x83GP8XHxX/Fx8V/1xPBhcfFf8XHxX/GhcN/xcfFf8X' +
      'HxX/Fx8V/10sBRcfFf8XHxX/Fx8V/xcfFf8XHxX/XU8FFx8V/xcfFf8XHxX/Fx8V/xcfFf9eLAQXHxX/Fx8V/xcfFf8XHxX/' +
      'XlAEFx8V/xcfFf8XHxX/Fx8V/18uARcfFf9fUQEXHxX/' },
    "PL-dress": { label: "長洋裝", slot: "dress", pixels:
      'RDwBMy0W/0REATMtFv9FOBEzLRb/My0W//zu0f/98db//fHW/zMtFv8zLRb/My0W/zUwGP8zLRb/My0W/zMtFv/98db//fHW' +
      '//3x1v81MBj/My0W/0Y3EzMtFv/98db//fHW/9zEnf/98db//fHW//3x1v/98db//fHW/9zEnf/98db//fHW//3x1v/98db/' +
      '/fHW/9zEnf/98db//fHW/zMtFv9HNxMzLRb//fHW//3x1v/98db/3MSd//3x1v/98db//fHW//3x1v8zLRb//fHW//3x1v/9' +
      '8db//fHW/9zEnf/87tH//fHW//3x1v8zLRb/SDUXMy0W/8nRof/J0aH/NTAY/zMtFv/98db//fHW//3x1v8zLRb/My0W//3x' +
      '1v/98db//fHW/zMtFv8zLRb//fHW//3x1v/98db/My0W/zMtFv/Gz57/xs+e/zMtFv9JNRc1MBj/ydGh/8nRof/J0aH/kqBs' +
      '/zUwGP8zLRb/My0W//3x1v/cxJ3//fHW/+GvH//98db/3MSd//zu0f8zLRb/NTAY/zUwGP+Uom3/yNCf/8nRof/J0aH/NTAY' +
      '/0o0GTMtFv/J0aH/yNCf/8nRof/J0aH/lKJt/8jQn//Gz57/UWY4//3x1v/cxJ3//O7R/+GvH//98db/3MSd//zu0f9RZjj/' +
      'yNCf/8jQn/+XpHL/yNCf/8nRof/J0aH/ydGh/zUwGP9LMh0zLRb/My0W/8nRof/I0J//yNCf/8nRof/J0aH/kqBs/8nRof/J' +
      '0aH/ydGh/1FmOP/cxJ3//fHW//zu0f/98db/3MSd/1FmOP/I0J//ydGh/8nRof+Uom3/ydGh/8jQn//J0aH/yNCf/8jQn/8z' +
      'LRb/My0W/0wyHTMtFv8zLRb/yNCf/8jQn//J0aH/ydGh/zMtFv8zLRb/ydGh/8nRof9RZjj//O7R/9zEnf/98db/4a8f//3x' +
      '1v/cxJ3//fHW/1FmOP/I0J//yNCf/zMtFv81MBj/yNCf/8jQn//I0J//yNCf/zMtFv8zLRb/TTEfMy0W/zMtFv/J0aH/yNCf' +
      '/8nRof/I0J//ydGh/zUwGP8zLRb/ydGh/8nRof/J0aH/UWY4/9zEnf/87tH//fHW//zu0f/cxJ3/UWY4/8nRof/I0J//ydGh' +
      '/zMtFv8zLRb/xs+e/8jQn//I0J//yNCf/8nRof81MBj/NTAY/04vIzMtFv/Gz57/ydGh/8nRof/J0aH/yNCf/8nRof/I0J//' +
      'lKJt/6+5h/8zLRb/My0W/8nRof9RZjj//fHW/9zEnf/98db/4a8f//3x1v/cxJ3//fHW/1FmOP/I0J//NTAY/zMtFv+vuYf/' +
      'kqBs/8nRof/J0aH/yNCf/8jQn//Gz57/yNCf/8bPnv8zLRb/Ty0mPjkh/zMtFv/J0aH/ydGh/8nRof/J0aH/yNCf/8jQn//I' +
      '0J//lKJt/5Sibf8zLRb/NTAY/zUwGP8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/zUwGP8z' +
      'LRb/NTAY/5Sibf/J0aH/ydGh/8nRof/Gz57/xs+e/8jQn//J0aH/ydGh/zUwGP9QLCkzLRb/NTAY/8jQn//I0J//yNCf/8nR' +
      'of/I0J//ydGh/8jQn//J0aH/lKJt/zMtFv81MBj/KCQb/3ZKNv92Sjb/dko2/3ZKNv92Sjb/8MRl//DEZf/wxGX/dko2/3ZK' +
      'Nv92Sjb/dko2/zMtFv8zLRb/NTAY/zMtFv+Uom3/yNCf/8jQn//I0J//xs+e/8jQn//J0aH/ydGh/8bPnv81MBj/My0W/1Es' +
      'KTUwGP8zLRb/ydGh/8nRof/J0aH/ydGh/8bPnv/I0J//ydGh/5KgbP+Uom3/My0W/zUwGP8oJBv/KCQb/ygkG/8oJBv/KCQb' +
      '/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/3ZKNv8oJBv/KCQb/8jQn/81MBj/My0W/5Sibf+Uom3/yNCf/8jQn//I0J//yNCf' +
      '/8nRof/J0aH/ydGh/zMtFv8zLRb/UisrMy0W/8jQn//J0aH/ydGh/8nRof/J0aH/kqBs/8jQn//J0aH/ydGh/5Sibf81MBj/' +
      'My0W/8jQn//J0aH/ydGh/5Sibf+Uom3/xs+e/8nRof/J0aH/yNCf/8nRof/J0aH/ydGh/ygkG/+Uom3/yNCf/8jQn//I0J//' +
      'My0W/zUwGP+Uom3/yNCf/8bPnv/J0aH/lKJt/8nRof/J0aH/yNCf/8nRof/J0aH/My0W/1MrKzMtFv/J0aH/ydGh/8nRof/J' +
      '0aH/kqBs/8nRof/J0aH/ydGh/8nRof+Uom3/NTAY/8jQn//I0J//yNCf/8nRof+Uom3/yNCf/8nRof/J0aH/yNCf/8jQn//J' +
      '0aH/ydGh/+GvH//hrx//4a8f/8bPnv/I0J//ydGh/8nRof8zLRb/lKJt/8jQn//I0J//yNCf/8nRof+SoGz/ydGh/8nRof/J' +
      '0aH/ydGh/zMtFv9ULCk1MBj/UWY4/1FmOP9RZjj/xs+e/8jQn//J0aH/ydGh/8nRof8zLRb/ydGh/8jQn//I0J//ydGh/8nR' +
      'of+Uom3/ydGh/8nRof/J0aH/yNCf/8nRof/I0J//ydGh/+GvH/8oJBv/4a8f/8jQn//I0J//ydGh/8jQn//J0aH/My0W/8bP' +
      'nv/J0aH/ydGh/8nRof/J0aH/UWY4/1FmOP9RZjj/My0W/1UvI1FmOP9RZjj/UWY4/8jQn//I0J//My0W/5Sibf/J0aH/yNCf' +
      '/8nRof/Gz57/l6Ry/8nRof/J0aH/ydGh/5Sibf/I0J//yNCf/8jQn/+SoGz/4a8f/+GvH//hrx//kqBs/8nRof/J0aH/ydGh' +
      '/8nRof+SoGz/My0W/8bPnv/J0aH/UWY4/1FmOP9RZjj/VjIeNTAY/zUwGP/I0J//lKJt/8nRof/J0aH/yNCf/8bPnv+Uom3/' +
      'ydGh/8nRof/I0J//lKJt/8bPnv/J0aH/yNCf/5KgbP/Gz57/yNCf/8nRof+SoGz/xs+e/8nRof/J0aH/ydGh/5KgbP/I0J//' +
      'NTAY/zMtFv8LBgb/VzEfMy0W/8jQn//I0J//kqBs/8jQn//I0J//ydGh/5Sibf/J0aH/yNCf/8nRof/J0aH/lKJt/8jQn//I' +
      '0J//ydGh/8jQn//J0aH/lKJt/8nRof/I0J//yNCf/8bPnv+Uom3/ydGh/8nRof/J0aH/lKJt/8jQn//I0J//My0W/1gxIDMt' +
      'Fv/I0J//xs+e/5KgbP/J0aH/ydGh/8jQn/+Uom3/ydGh/8nRof/J0aH/ydGh/5Sibf/J0aH/ydGh/8nRof/J0aH/ydGh/5Si' +
      'bf/I0J//ydGh/8nRof/I0J//lKJt/8nRof/J0aH/ydGh/5Sibf/Gz57/ydGh/zMtFv8hIRj/WTAiMy0W/8nRof/J0aH/lKJt' +
      '/8jQn//J0aH/ydGh/5KgbP/J0aH/ydGh/8nRof/J0aH/yNCf/5Sibf/I0J//yNCf/8nRof/J0aH/ydGh/5Sibf/I0J//ydGh' +
      '/8nRof/J0aH/ydGh/5KgbP/J0aH/ydGh/8nRof+Uom3/ydGh/8nRof8zLRb/DwYI/1ovIzMtFv/I0J//yNCf/8nRof+Uom3/' +
      'ydGh/8nRof/I0J//lKJt/8jQn//J0aH/ydGh/8nRof/I0J//lKJt/8jQn//I0J//ydGh/8nRof/J0aH/lKJt/8nRof/Gz57/' +
      'ydGh/8jQn//J0aH/kqBs/8jQn//J0aH/ydGh/5Sibf/J0aH/xs+e/8bPnv8zLRb/Wy8jMy0W/8jQn//I0J//lKJt/8bPnv/I' +
      '0J//ydGh/8nRof+Uom3/yNCf/8nRof/J0aH/yNCf/5Sibf/J0aH/xs+e/8nRof/J0aH/yNCf/8jQn//J0aH/lKJt/8jQn//J' +
      '0aH/yNCf/8jQn/+Uom3/ydGh/8jQn//J0aH/xs+e/5Sibf/I0J//yNCf/zMtFv9cMSAPCAT/P0wu/9rOr//35cj/QE4x//vq' +
      'zP/15c//9d2//8jQn//I0J//yNCf/8jQn//I0J//yNCf/8jQn//I0J//yNCf/8jQn//I0J//yNCf/8jQn//I0J//4uGm/3SW' +
      'Vf9silH/9N/B//Xlz//14sb/SVU5/0ZXNv82RSr/u7GA/10wIgwFB//UwJb/0r+W/4WCXv+Li2T/QFAx//zoxv/86cr//OnL' +
      '/2yKUf9Razv/bIpR/1FrO//I0J//yNCf/8jQn//I0J//yNCf/8jQn/9silH/UWs7/2yKUf9Razv/b5BW//rox//85sb//erN' +
      '//3py//96sv/hoZn/9nIpv+kkWr/0MKT/xEICf9eLyQVCQz/9+3T//rjwv+ul2//3cmj/9vGoP9JSDT/R1g2/z1KMP8xPij/' +
      '/+3M//zoy//86cv//OfJ/1FrO/9silH/bIpR/1FrO/9silH/UWs7//Xixf/24cf/+urR//vpyv/96c3//ObF//Pl1P+Iimf/' +
      'NEQq/z5RM/83RDH/1b+V/97IpP/66cz/9ebO/xAHCf9fLyQTBwn/FA0P//vu1P/OtYz//OfK///rx/+jjmn/9N+//9G6k/+Z' +
      'h2H/V2RF/zpFLf/66tH/++K//9S7mP/96cr//erN/+nRrv/86Mr//OnL//zqzf/9687//erM/8+3kP/55sv/NkIs/0NUNf+D' +
      'c0//zbOK//bgwf/GspH/1r+b//zmxv/SvJT/FAoK/x4TE/9gMCEeFBT/LyQf/w4LC//05M3/4dG0///uy//85sj/++jK/8m0' +
      'jP/85ML/z72c/19dP/9QXEH/SFc5//fu1P/18NT//e7U//znyP/869D/+/Xg//v13v/6+uX/X2RG/1dbQv/VwJz/++G+/8Wy' +
      'jv/76Mv/++PD//vnyv8YCgz/HAwP/yIVFP9hMxsQBwr/FAkL/xMICv8BAAD/AwAA/4p5Zv/86cz//OfJ/8Wvi//758n//OrO' +
      '/4x4Vv/VwKD/OEMt/0RTNv87Ry//z7qU/6mWdf/Xv5f//OrO//vmxf/u273//efH//rlx/8DAAH/BAAB/woEB/9iNxUXCg//' +
      'Tzot/y8cFv8qFxD/38+8//rozv/65MT/EAYF//vmxv/55MT/wamH//vlw//86Mr/gnFl/0Y0Kv/758r/+unS/y4bF/80IBr/' +
      'MR0X/w8GCP9jNxUWCQz/0riU/9m7mf/bwaT/JhIF/x8OCf82Ihn/FQgL/9vIrv/by7X/EQcJ/wcCAv/OuqX/EQoL/yQWEf89' +
      'Jhj/OSEW/9rBnf/VuJL/0LSN/xoKDP8=' },
    "PL-face": { label: "創新者五官", slot: "face", pixels:
      'LjgBKTsb/y84BVN0Pf9QcTv/VHk+/1NzPf9ScT7/L0QFp62G/1JxPf9WeT//V3xA/1FxP/8xNgEwQiP/MjQIUGo3/x4XEf8Z' +
      'Dgv/HBAL/xsQC/8fEg3/EgwI///24/8yRgcYDQz/FgwJ/xwSDP8bEQz/GxAN/xcOC/9pikD/MzQJGQ8M/x4QDv8eFhH/FCcP' +
      '/xktFv/b4dz/NVA3/xwSDv9gSjv/M0UJFQ0J/yEuFv/Z3dn/wMbB/xIkEP8xMSX/HxIO/xsPC/8eEw//NDQJHB8R/77Btv+3' +
      'uK//GjMW/yI6Hv/8+/3/OU43/x01G/8cEg3/NEQJJhUO/xIgDv8YMRf//P38/9nd2f8XMhb/HzIb/6+vpf8cEQz/NTQIHyQV' +
      '///////49/f/GzQY/xkzF/8RHw7/GzQY/x03Gv81RQgRJg//GTUX/xAeDv8TKhD/FzMX/xkpGf//////HxMO/zY0CCY2Hv//' +
      '////9PTz/zVjKv9DjTb/EyUQ/0mRPf9BhDf/NkUIJEEf/z97M/8VJRD/Jkkc/0OJOP8mOyP/+fj7/21MOP83NAEoOh//NzYG' +
      '/////1akQP9Qrjz/Npky/1K6P/9NrT3/N0UHM1cq/1O1QP8ziS3/UKo4/1O3QP/g69///////zg2Bv////8dRRb/xvuE/8H5' +
      'ev+/+YD/NHUs/zhFBp2edv9xz1T/v/d1/7/3ev8kUCL//Pz7/zk4AzZkKv82Wyb/OWEr/zlHAjxnLP82Xyn/OzYD+qaq//2t' +
      'sP/9rrH/O0gD/a+y//2sr//9qrH/PDYD/Kyv//ytsf/9rLD/PEgD/aqu//2rsP/8rrD/Pj8DypB2/8qQdv/IjXT/' },
    "PL-shoes": { label: "瑪莉珍鞋", slot: "shoes", pixels:
      'ZzQGKCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/Z0YGKCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/aDIJ/9uA///bgP8+KiL/Pioi' +
      '/z4qIv8+KiL/WDYo/1g2KP8oJBv/aEUJKCQb/1g2KP9YNij/Pioi/z4qIv8+KiL/Pioi///bgP//24D/aTID/9uA/1ZAJv//' +
      '24D/aTgFPioi/z4qIv9YNij/KCQb/ygkG/9pQwUoJBv/KCQb/1g2KP8+KiL/Pioi/2lLA//bgP9WQCb//9uA/2oxAygkG///' +
      '24D//9uA/2o7Alg2KP8oJBv/akMCKCQb/1g2KP9qTAP/24D//9uA/ygkG/9rMQQoJBv/glE8/4JRPP+CUTz/azoEglE8/4JR' +
      'PP8oJBv/KCQb/2tCBCgkG/8oJBv/glE8/4JRPP9rSwSCUTz/glE8/4JRPP8oJBv/bDAOKCQb/1g2KP+CUTz/glE8/4JRPP+C' +
      'UTz/glE8/4JRPP+sc1j/glE8/4JRPP+CUTz/WDYo/ygkG/9sQg4oJBv/WDYo/4JRPP+CUTz/glE8/6xzWP+CUTz/glE8/4JR' +
      'PP+CUTz/glE8/4JRPP9YNij/KCQb/20wDigkG/9YNij/glE8/4JRPP+sc1j/rHNY/6xzWP+sc1j/glE8/4JRPP+CUTz/glE8' +
      '/1g2KP8oJBv/bUIOKCQb/1g2KP+CUTz/glE8/4JRPP+CUTz/rHNY/6xzWP+sc1j/rHNY/4JRPP+CUTz/WDYo/ygkG/9uMA4o' +
      'JBv/WDYo/1g2KP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/WDYo/1g2KP9YNij/KCQb/25CDigkG/9YNij/WDYo/1g2' +
      'KP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/WDYo/1g2KP8oJBv/bzAOKCQb/y0iHf8tIh3/LSId/y0iHf8tIh3/LSId' +
      '/y0iHf8tIh3/LSId/y0iHf8tIh3/LSId/ygkG/9vQg4oJBv/LSId/y0iHf8tIh3/LSId/y0iHf8tIh3/LSId/y0iHf8tIh3/' +
      'LSId/y0iHf8tIh3/KCQb/3AwDSgkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/9w' +
      'Qw0oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/KCQb/ygkG/8oJBv/' },
    "PL-hairpiece": { label: "黃色髮飾", slot: "hairpiece", pixels:
      'HzAFKCQb/ygkG/8oJBv/KCQb/ygkG/8gMAUoJBv/8MRl//DEZf/wxGX/KCQb/yEtCygkG//wxGX/KCQb/7iHNv/wxGX/8MRl' +
      '//DEZf+4hzb/KCQb//DEZf8oJBv/Ii0L8MRl//DEZf+4hzb/uIc2//DEZf/wxGX/8MRl/7iHNv/wxGX/8MRl/ygkG/8jLQso' +
      'JBv/uIc2///wpP//8KT/8MRl//DEZf/wxGX/8MRl//DEZf+4hzb/KCQb/yQrBigkG/8oJBv/uIc2///wpP/wxGX/8MRl/yQ0' +
      'BvDEZf/wxGX/uIc2/7iHNv8oJBv/KCQb/yUrBSgkG//wxGX/8MRl//DEZf/wxGX/JTUF8MRl//DEZf/wxGX/8MRl/ygkG/8m' +
      'KwUoJBv/8MRl//DEZf/wxGX/8MRl/yY1BfDEZf/wxGX/8MRl//DEZf8oJBv/JysFKCQb//DEZf/wxGX/8MRl//DEZf8nNQXw' +
      'xGX/8MRl//DEZf/wxGX/KCQb/ygrBigkG/8oJBv/uIc2/7iHNv/wxGX/8MRl/yg0BvDEZf/wxGX/uIc2/7iHNv8oJBv/KCQb' +
      '/yktCygkG//wxGX/8MRl//DEZf/wxGX/8MRl//DEZf/wxGX/8MRl//DEZf8oJBv/Ki0L8MRl//DEZf+4hzb/uIc2//DEZf/w' +
      'xGX/8MRl/7iHNv/wxGX/8MRl/ygkG/8rLQsoJBv/KCQb/ygkG/+4hzb/8MRl//DEZf/wxGX/uIc2/ygkG/8oJBv/KCQb/ywt' +
      'CCgkG//z5cf/8+XH/ygkG//wxGX/8MRl//DEZf8oJBv/LSwJKCQb//Plx//z5cf/8+XH/ygkG/8oJBv/KCQb/ygkG/8oJBv/' +
      'LisIKCQb//Plx//z5cf/8+XH//Plx/+5pYD/8+XH/ygkG/8vKgkoJBv/8+XH//Plx//z5cf/KCQb/7mlgP/z5cf/8+XH/ygk' +
      'G/8wKwgoJBv/8+XH/ygkG//z5cf/uaWA//Plx//z5cf/KCQb/zErBygkG/8oJBv/KCQb//Plx//z5cf/8+XH/ygkG/8yLgTz' +
      '5cf/8+XH//Plx/8oJBv/My4EKCQb/ygkG/8oJBv/KCQb/w==' },
  };
  const shaperAvatar = { skin: 'skin-2', hair: 'hair-spiky', outfit: 'outfit-hoodie', role: 'SH' };
  const executorAvatar = {
    ...window.DEFAULT_AVATAR, outfit: 'outfit-suit', hairColor: '', outfitColor: '', role: 'IMP', preset: 'executor'
  };
  const wardrobeTabs = [
    {id: 'skin', name: '膚色', groups: [['skin', '膚色']]},
    {id: 'hair', name: '髮型', groups: [['hair', '髮型']]},
    {id: 'outfit', name: '服裝', groups: [
      ['top', '上衣'], ['outer', '外套與馬甲'], ['bottom', '褲子與裙子'], ['dress', '洋裝']
    ]},
    {id: 'shoes', name: '鞋子', groups: [['shoes', '鞋子']]},
    {id: 'acc', name: '配飾', groups: [
      ['hat', '頭飾與帽子'], ['hairpiece', '髮飾'], ['eyewear', '眼鏡'], ['ear', '耳環'],
      ['neck', '圍巾'], ['belt', '腰帶與掛飾'], ['hand', '手持與掛件']
    ]}
  ];
  const wardrobeOrder = ['skin', 'hair', 'face', 'bottom', 'top', 'dress', 'outer', 'shoes',
    'belt', 'neck', 'eyewear', 'ear', 'hairpiece', 'hat'];
  const wardrobeOptions = Object.entries(wardrobeArt);
  const warmSkinId = 'skin-warm';
  const skinOptions = [
    ['IMP-skin', wardrobeArt['IMP-skin']], [warmSkinId, {label: '暖米色'}],
    ['SH-skin', wardrobeArt['SH-skin']], ['skin-3', {label: '巧克力色'}]
  ];
  const fixedAccessories = {
    SH: 'SH-hairpiece', IMP: 'IMP-watch', CF: 'CF-hand', PL: 'PL-hairpiece', ME: 'ME-hat',
    SP: 'SP-eyewear', CO: 'CO-neck', TW: 'TW-hand', RI: 'RI-ear'
  };
  const wardrobeCanvases = new Map();
  const wardrobeComposites = new WeakMap();
  const wardrobeBounds = new Map();
  const fabricSlots = new Set(['top', 'outer', 'bottom', 'dress']);

  // 以某個角色的原稿部件作為開始換裝的組合。
  function roleWardrobe(role) {
    return {
      role,
      ...Object.fromEntries(wardrobeOptions
        .filter(([id, part]) => id.startsWith(role + '-') && part.slot !== 'face' && id !== fixedAccessories[role])
        .map(([id, part]) => [part.slot, id]))
    };
  }

  // 舊存檔可從五官 ID 還原原本選用的角色。
  function wardrobeRole(parts, fallback) {
    const role = parts?.role || parts?.face?.split('-')[0] || fallback;
    return fixedAccessories[role] ? role : 'IMP';
  }

  // 讀取並快取單一部件，後髮與前髮保持獨立。
  function wardrobeLayer(id, rear = false, color = '') {
    const part = wardrobeArt[id];
    const pixels = rear ? part?.back : part?.pixels;
    const baseKey = rear ? id + '-rear' : id;
    if (pixels && !wardrobeCanvases.has(baseKey)) wardrobeCanvases.set(baseKey, decodeLayer(pixels));
    const palette = part?.slot === 'hair' ? hairColors[color] : part?.slot === 'face' ? faceColors[color]
      : fabricSlots.has(part?.slot) || part?.slot === 'shoes' ? outfitColors[color] : null;
    if (pixels && palette) {
      const key = baseKey + ':' + color;
      if (!wardrobeCanvases.has(key)) wardrobeCanvases.set(key, tintWardrobe(wardrobeCanvases.get(baseKey), palette, id));
      return wardrobeCanvases.get(key);
    }
    const key = baseKey;
    if (id === warmSkinId && !rear && !wardrobeCanvases.has(key)) wardrobeCanvases.set(key, makeWarmSkin());
    if (!pixels && !rear && /^skin-[1-3]$/.test(id) && !wardrobeCanvases.has(key)) {
      wardrobeCanvases.set(key, decodeLayer(bodyPixels, {skin: id === 'skin-1' ? null : rgb(id)}));
    }
    return wardrobeCanvases.get(key);
  }

  // 保留原描邊和花紋，依素材原本的亮暗換成色票主色與暗色。
  function tintWardrobe(source, palette, id) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext('2d', {willReadFrequently: true});
    ctx.drawImage(source, 0, 0);
    const image = ctx.getImageData(0, 0, 128, 128);
    const {data} = image;
    const tones = new Int16Array(128 * 128).fill(-1);
    const histogram = new Uint16Array(256);
    let count = 0;
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      if (!data[i + 3] || Math.max(r, g, b) < 54) continue;
      const column = (i / 4) % 128, row = Math.floor(i / 512);
      const face = wardrobeArt[id]?.slot === 'face';
      const highlight = Math.min(r, g, b) > 210;
      const blush = row > 51 && r > 180 && r - g > 27 && b >= g - 12;
      const faceGlint = face && Math.min(r, g, b) >= 155 && Math.max(r, g, b) - Math.min(r, g, b) < 37;
      if (face && (row >= 59 || highlight || faceGlint || blush)) continue;
      if (wardrobeArt[id]?.slot === 'shoes' && Math.min(r, g, b) > 195) continue;
      const gold = r > 155 && g > 113 && g - b > 42 && r - g < 75;
      if ((id === 'RI-outer' && (r - g > 30 || g > r + 8)) ||
          (id === 'ME-top' && gold) ||
          (id === 'CO-bottom' && gold && row < 85 && (column < 60 || column > 68))) continue;
      const tone = Math.round((r * 3 + g * 6 + b) / 10);
      tones[i / 4] = tone;
      histogram[tone]++;
      count++;
    }
    let boundary = 0, seen = 0;
    while (boundary < 255 && seen + histogram[boundary] < count * 0.4) seen += histogram[boundary++];
    const main = hexRgb(palette.main), dark = hexRgb(palette.dark);
    for (let i = 0; i < tones.length; i++) {
      if (tones[i] >= 0) data.set(tones[i] < boundary ? dark : main, i * 4);
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
  }

  // 在兩張原稿的膚色區之間取中間色，保留白皙版的輪廓與底衣。
  function makeWarmSkin() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext('2d', {willReadFrequently: true});
    ctx.drawImage(wardrobeLayer('IMP-skin'), 0, 0);
    const fair = ctx.getImageData(0, 0, 128, 128);
    const tan = wardrobeLayer('SH-skin').getContext('2d').getImageData(0, 0, 128, 128).data;
    // 劃分膚色與深色輪廓及布料。
    function skinPixel(data, i) {
      return data[i + 3] && data[i] > 130 && data[i] - data[i + 1] > 16 && data[i + 1] - data[i + 2] > 8;
    }
    for (let i = 0; i < fair.data.length; i += 4) {
      if (skinPixel(fair.data, i) && skinPixel(tan, i)) {
        for (let c = 0; c < 3; c++) fair.data[i + c] = Math.round((fair.data[i + c] + tan[i + c]) / 2);
      }
    }
    ctx.putImageData(fair, 0, 0);
    return canvas;
  }

  // 以透明邊界裁切部件縮圖，再置中放到格子的八成。
  function fitWardrobeThumbnail(ctx, id, color) {
    const rear = wardrobeLayer(id, true, color);
    const front = wardrobeLayer(id, false, color);
    if (!wardrobeBounds.has(id)) {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 128;
      const boundsCtx = canvas.getContext('2d', {willReadFrequently: true});
      if (rear) boundsCtx.drawImage(rear, 0, 0);
      boundsCtx.drawImage(front, 0, 0);
      const {data} = boundsCtx.getImageData(0, 0, 128, 128);
      let left = 128, right = 0, top = 128, bottom = 0;
      for (let i = 3; i < data.length; i += 4) {
        if (!data[i]) continue;
        const pixel = (i - 3) / 4, x = pixel % 128, y = Math.floor(pixel / 128);
        left = Math.min(left, x); right = Math.max(right, x);
        top = Math.min(top, y); bottom = Math.max(bottom, y);
      }
      wardrobeBounds.set(id, [left, top, right - left + 1, bottom - top + 1]);
    }
    const [left, top, width, height] = wardrobeBounds.get(id);
    if (width < 1 || height < 1) return;
    const size = ctx.canvas.width;
    const zoom = size * 0.8 / Math.max(width, height);
    const w = Math.max(1, Math.round(width * zoom)), h = Math.max(1, Math.round(height * zoom));
    const x = Math.round((size - w) / 2), y = Math.round((size - h) / 2);
    ctx.imageSmoothingEnabled = false;
    if (rear) ctx.drawImage(rear, left, top, width, height, x, y, w, h);
    ctx.drawImage(front, left, top, width, height, x, y, w, h);
  }

  // 依部位順序疊合玩家選擇的圖層。
  function wardrobeComposite(parts, avatarRole) {
    const role = wardrobeRole(parts, avatarRole);
    const cached = wardrobeComposites.get(parts);
    if (cached?.role === role) return cached.canvas;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    // 把存在的部件疊到共用畫布上。
    function paint(id, rear = false, color = '') {
      if (!id) return;
      const image = wardrobeLayer(id, rear, color);
      if (image) ctx.drawImage(image, 0, 0);
    }
    const fixed = fixedAccessories[role];
    const handBehind = parts.hand !== fixed && (parts.hand === 'CF-hand' || parts.hand === 'PL-hand');
    if (handBehind) paint(parts.hand);
    paint(parts.hair, true, parts.colors?.hair);
    for (const slot of wardrobeOrder) {
      const id = slot === 'face' ? role + '-face' : parts[slot];
      if (id !== fixed) paint(id, false, parts.colors?.[slot]);
    }
    if (!handBehind && parts.hand !== fixed) paint(parts.hand);
    paint(fixed);
    wardrobeComposites.set(parts, {role, canvas});
    return canvas;
  }

  // 取得主要角色的預設正面造型。
  function rolePreset(role) {
    if (role === 'SH') return {...window.DEFAULT_AVATAR, ...shaperAvatar, hairColor: '', outfitColor: ''};
    if (role === 'IMP') return {...executorAvatar};
    return {...window.DEFAULT_AVATAR, role, preset: 'role',hairColor:'',outfitColor:''};
  }
  // 測試頁或整合分支尚未提供色票時，仍可使用換裝色票。
  const hairColors = window.HAIR_COLORS || {
    black: {name: '黑', main: '#2B2B2B', dark: '#151515'},
    brown: {name: '棕', main: '#7A4B2A', dark: '#4E2E18'},
    blonde: {name: '金', main: '#E3B54A', dark: '#B0852A'},
    pink: {name: '粉紅', main: '#F2A6C2', dark: '#C77594'},
    blue: {name: '藍', main: '#6FA8DC', dark: '#3F78AC'},
    silver: {name: '銀', main: '#C9CDD2', dark: '#8E949B'},
    orange: {name: '橘', main: '#EE8D49', dark: '#A9502E'}
  };
  const outfitColors = window.OUTFIT_COLORS || {
    sky: {name: '天空藍', main: '#8EC5EA', dark: '#5A93BA'},
    lemon: {name: '檸檬黃', main: '#F6DE7A', dark: '#C9AE4A'},
    mint: {name: '薄荷綠', main: '#9ED9B5', dark: '#68A982'},
    peach: {name: '蜜桃粉', main: '#F7B9A6', dark: '#C98672'},
    lilac: {name: '淡紫', main: '#C6B3E6', dark: '#957FB8'},
    cream: {name: '奶油白', main: '#F3EBDD', dark: '#C9BCA6'}
  };
  const faceColors = {...hairColors, ...outfitColors};
  const roleLooks = window.ROLE_LOOKS || {};
  const signaturePixels = {
    bulb: [' ## ', '#++#', '#++#', ' ## ', ' ++ '],
    monocle: [' ## ', '#++#', '# +#', ' ##+', '   +'],
    headphone: [' ### ', '#   #', '+   +', '++ ++'],
    whistle: ['+  +', ' ++ ', ' ## ', '#++#'],
    scarf: ['+++++', ' ### ', '   ++', '   ++'],
    heartclip: [' + + ', '+++++', ' +++ ', '  +  '],
    toolbelt: ['#####', '++#++', '##+##'],
    pencil: ['   +', '  ++', ' ++ ', '#+  ']
  };

  // 在所有部件之上畫角色記號，頭部記號遇到帽子時移到旁邊。
  function drawSignature(avatar, pixel, native) {
    const look = roleLooks[avatar.role];
    const rows = signaturePixels[look?.mark];
    if (!rows) return;
    const onBody = ['whistle', 'scarf', 'toolbelt'].includes(look.mark);
    const hasHat = avatar.hat && avatar.hat !== 'hat-none';
    const centered = ['bulb', 'headphone'].includes(look.mark);
    const left = onBody ? 6 : hasHat ? 11 : centered ? 6 : 10;
    const top = onBody ? (look.mark === 'toolbelt' ? 11 : 8) : hasHat ? 1
      : look.mark === 'monocle' ? 3 : 0;
    const unit = native ? 3 : 1;
    const originX = native ? 48 + (left - 4) * 5 : left;
    const originY = native ? 23 + top * 7 : top;
    for (const [row, line] of rows.entries()) {
      for (const [column, shade] of [...line].entries()) {
        if (shade !== ' ') pixel(originX + column * unit, originY + row * unit,
          unit, unit, shade === '+' ? look.color : ink);
      }
    }
  }

  // 依主要角色或編號選出固定造型，讓同一位組員在各畫面都長得一樣。
  function memberAvatar(id) {
    if (id === 'me') return window.Game.get().avatar;
    const saved = window.Game.avatarFor(id);
    if (saved) return saved;
    const fakeIndex = id?.startsWith('fake-') ? Number(id.split('-').pop()) : null;
    const role = id?.startsWith('role-') ? id.slice(5) : fakeIndex !== null
      ? window.STUDENTS[fakeIndex % window.STUDENTS.length]?.roles[0]
      : window.STUDENTS.find(student => student.id === id)?.roles[0];
    if (rolePortraits[role]) return rolePreset(role);
    let number = 0;
    for (const char of String(id)) number = (number * 31 + char.charCodeAt(0)) >>> 0;
    const parts = Object.fromEntries(slots.map(slot => {
      const options = items.filter(item => item.slot === slot.id);
      const choice = options[number % options.length];
      number = Math.floor(number / options.length);
      return [slot.id,choice.id];
    }));
    return {...parts, role};
  }

  const previewBodies = new Map();
  const previewHairs = new Map();
  const previewHoodies = new Map();
  let previewFace;
  let previewOutfit;
  let shaperSide;
  const portraitCanvases = new Map();
  let shaperWalk;

  // 將左側素材疊成一張透明畫布，供大預覽與街道共用。
  function getShaperSide() {
    if (!shaperSide) {
      shaperSide = document.createElement('canvas');
      shaperSide.width = shaperSide.height = 128;
      const ctx = shaperSide.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      const [body, pants, shoes, hoodie, rightFace, hair] = shaperSidePixels;
      ctx.drawImage(decodeLayer(body, {skin: rgb(shaperAvatar.skin), skinReference: 591}), 0, 0);
      for (const clothing of [pants, shoes, hoodie]) ctx.drawImage(decodeLayer(clothing), 0, 0);
      ctx.save();
      ctx.translate(128, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(decodeLayer(rightFace), 60, 36, 26, 31, 60, 36, 26, 31);
      ctx.restore();
      ctx.drawImage(decodeLayer(hair, {warmHair: true}), 0, 0);
    }
    return shaperSide;
  }

  // 用沒有外套的側面上身替換走路素材的外套區，保留原本的髮型與步伐。
  function getShaperWalk() {
    if (!shaperWalk) {
      const side = getShaperSide();
      shaperWalk = shaperWalkPixels.map(encoded => {
        const frame = decodeLayer(encoded);
        const ctx = frame.getContext('2d');
        ctx.clearRect(0, 66, 128, 26);
        ctx.drawImage(side, 0, 66, 128, 26, 0, 66, 128, 26);
        return frame;
      });
    }
    return shaperWalk;
  }

  // 保留自訂帽子和配件，完整套裝才使用專屬側面。
  function hasShaperLook(avatar) {
    return avatar.skin === shaperAvatar.skin && avatar.hair === shaperAvatar.hair && avatar.outfit === shaperAvatar.outfit
      && !avatar.hairColor && !avatar.outfitColor
      && avatar.hat === window.DEFAULT_AVATAR.hat && avatar.acc === window.DEFAULT_AVATAR.acc;
  }

  // 將原尺寸像素還原到透明畫布，並可依換裝部位調整顏色。
  function decodeLayer(encoded, {skin, outfit, fabric, hair, skinReference = 665, warmHair = false} = {}) {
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
        const tint = isSkin ? skin : null;
        const palette = hair || (r > g * 1.25 && r > b * 1.15 ? fabric : null) || (isOutfit ? outfit : null);
        const offset = (row * 128 + column) * 4;
        if (tint) {
          const shade = (r + g + b) / (isSkin ? skinReference : 705);
          image.data.set([tint[0] * shade, tint[1] * shade, tint[2] * shade, a], offset);
        } else if (palette && r + g + b > 65) {
          const hex = r + g + b > (isOutfit && !hair && !fabric ? 570 : 200) ? palette.main : palette.dark;
          image.data.set([...hexRgb(hex), a], offset);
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
    return hexRgb(itemById.get(id)?.color);
  }

  // 分離色票的紅、綠、藍通道。
  function hexRgb(hex) {
    return hex?.match(/[\da-f]{2}/gi).map(channel => parseInt(channel, 16));
  }

  // 以素材的原始畫布尺寸疊合正面預覽。
  function drawPreview(ctx, avatar, x, y, frame, zoom) {
    const outfitPalette = outfitColors[avatar.outfitColor];
    const hairPalette = hairColors[avatar.hairColor];
    const key = [avatar.skin, avatar.outfit, avatar.outfitColor].join(':');
    if (!previewBodies.has(key)) {
      previewBodies.set(key, decodeLayer(bodyPixels, {
        skin: avatar.skin === 'skin-1' ? null : rgb(avatar.skin),
        outfit: avatar.outfit === 'outfit-hoodie' ? null : outfitPalette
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
      previewOutfit ??= [pantsPixels, shoesPixels].map(encoded => decodeLayer(encoded));
      const [pants, shoes] = previewOutfit;
      const color = avatar.outfitColor || '';
      if (!previewHoodies.has(color)) previewHoodies.set(color, decodeLayer(hoodiePixels, {fabric: outfitPalette}));
      ctx.drawImage(pants, 0, 0);
      ctx.drawImage(previewHoodies.get(color), 0, 0);
      step(shoes);
    }

    // 在原尺寸預覽的部件位置畫一個色塊。
    function detail(px, py, w, h, color = ink) {
      ctx.fillStyle = color;
      ctx.fillRect(px, py, w, h);
    }
    const cloth = outfitPalette?.main || itemById.get(avatar.outfit)?.color || light;
    const fold = outfitPalette?.dark || ink;
    if (avatar.outfit === 'outfit-suit') {
      detail(53, 72, 22, 18, cloth); detail(53, 73, 4, 17, fold); detail(71, 73, 4, 17, fold);
      detail(60, 72, 8, 10, light); detail(63, 75, 2, 9); detail(58, 83, 3, 1, light);
    }
    if (avatar.outfit === 'outfit-lab') {
      detail(52, 72, 24, 20, cloth); detail(74, 75, 2, 17, fold);
      detail(63, 76, 2, 16, fold); detail(56, 81, 5, 4, fold); detail(68, 86, 5, 3, fold);
      detail(60, 72, 8, 4, light);
    }
    previewFace ??= decodeLayer(facePixels);
    ctx.drawImage(previewFace, 0, 0);
    if (hairPalette || outfitPalette) {
      detail(54, 55, 4, 2, '#E57399'); detail(71, 55, 4, 2, '#E57399');
      detail(55, 49, 1, 1, light); detail(71, 49, 1, 1, light);
    }
    if (avatar.hair === 'hair-spiky') {
      const color = avatar.hairColor || '';
      if (!previewHairs.has(color)) previewHairs.set(color, decodeLayer(hairPixels, {hair: hairPalette}));
      ctx.drawImage(previewHairs.get(color), 0, 0);
    } else {
      const hair = hairPalette?.main || itemById.get(avatar.hair)?.color || ink;
      detail(51, 29, 24, 4, hair); detail(46, 33, 34, 7, hair);
      detail(45, 39, 6, 12, hair); detail(51, 39, 8, 4, hair);
      detail(48, 40, 3, 10, hairPalette?.dark || hair);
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
    drawSignature(avatar, detail, true);
    ctx.restore();
  }

  const savedSprites = new Map();

  // 將 main 的已驗證部位轉成 A 的圖層；不把額外 wardrobe 欄位寫入資料庫。
  function savedSprite(avatar) {
    const key=JSON.stringify([avatar.role,...slots.map(slot=>avatar[slot.id]),avatar.hairColor,avatar.outfitColor]);
    if(savedSprites.has(key))return savedSprites.get(key);
    const role=wardrobeRole(avatar.wardrobe,avatar.role),parts=selectedAvatarParts(avatar);
    const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
    const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
    ctx.drawImage(wardrobeComposite(parts,role),0,0);
    // 帽子、配件與招牌沿用 A 的原尺寸像素畫法，蓋在角色原稿之上。
    function detail(px,py,w,h,color=ink){ctx.fillStyle=color;ctx.fillRect(px,py,w,h);}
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
    drawSignature(avatar, detail, true);
    if(savedSprites.size>=256)savedSprites.delete(savedSprites.keys().next().value);
    savedSprites.set(key,canvas);return canvas;
  }

  // 原稿預覽沿用 A 的部件；正式穿搭只轉接 main 已驗證的欄位。
  function selectedAvatarParts(avatar) {
    const role=wardrobeRole(avatar.wardrobe,avatar.role),parts=roleWardrobe(role);
    if(avatar.wardrobe)return {...avatar.wardrobe,role,colors:{...avatar.wardrobe.colors}};
    if(avatar.preset){parts.colors={hair:avatar.hairColor};for(const slot of fabricSlots)parts.colors[slot]=avatar.outfitColor;return parts;}
    if(hasShaperLook(avatar))return parts;
    parts.skin=avatar.skin==='skin-3'?'skin-3':avatar.skin==='skin-2'?'SH-skin':role+'-skin';
    if(avatar.hair==='hair-long')parts.hair='PL-hair';
    if(avatar.hair==='hair-bun')parts.hair='SP-hair';
    if(avatar.hair==='hair-spiky')parts.hair='SH-hair';
    const outfitRole={'outfit-hoodie':'SH','outfit-suit':'IMP','outfit-lab':'SP'}[avatar.outfit];
    if(outfitRole){
      delete parts.dress;delete parts.outer;
      const outfit=roleWardrobe(outfitRole);
      for(const slot of ['top','bottom','outer'])if(outfit[slot])parts[slot]=outfit[slot];
    }
    parts.colors={hair:avatar.hairColor};
    for(const slot of fabricSlots)parts.colors[slot]=avatar.outfitColor;
    return parts;
  }

  // ===== 獨立側面像素資料（128×128，RGBA 列段 RLE；可逐角色替換） =====
  const roleSideArt = {
    "IMP": {
      "layers": [
        {
          "slot": "hair",
          "pixels": ""
        },
        {
          "slot": "skin",
          "pixels": "PjsMu2hc/7toXP+7aFz/u2hc/7toXP+7aFz/u2hc/7toXP+7aFz/u2hc/7toXP+7aFz/PzsMu2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+7aFz/QDsMu2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+7aFz/QTsMu2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+7aFz/QjsMu2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+7aFz/QzsMu2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+7aFz/RDoOu2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/7toXP9FOg67aFz//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/u2hc/0Y6DrtoXP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf+7aFz/RzoOu2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/7toXP9IOg67aFz//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/u2hc/0k6DrtoXP+7aFz/u2hc/7toXP+7aFz/u2hc/7toXP+7aFz/u2hc/7toXP+7aFz/u2hc/7toXP+7aFz/"
        },
        {
          "slot": "cloth",
          "pixels": "Qz8GNSgs/zUoLP81KCz/NSgs/zUoLP81KCz/RDkOcF5i/3BeYv9wXmL/cF5i/zUoLP81KCz/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/NSgs/zUoLP9FOBFwXmL///bz/+7l5v/u5eb/7uXm/3BeYv9wXmL/cF5i/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP81KCz/NSgs/0Y3E3BeYv/u5eb///bz///28///9vP/7uXm/zUoLP/u5eb/cF5i/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/zUoLP9HNhRwXmL/7uXm/+7l5v//9vP///bz///28//u5eb/NSgs/+7l5v9wXmL/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/0lARf9YS1D/NSgs/0g2FXBeYv/u5eb/7uXm///28///9vP///bz/+7l5v81KCz/7uXm/3BeYv9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9wXmL/SUBF/0lARf9YS1D/NSgs/0k3FHBeYv/u5eb///bz///28///9vP/7uXm/zUoLP/u5eb/cF5i/1hLUP9YS1D/WEtQ/1hLUP9YS1D/cF5i/+7l5v9wXmL/cF5i/0lARf81KCz/SjYVNSgs/3BeYv/u5eb/7uXm///28///9vP/NSgs/+7l5v/u5eb/cF5i/1hLUP9YS1D/WEtQ/1hLUP9YS1D/cF5i/+7l5v/u5eb/7uXm/3BeYv81KCz/SzYWNSgs/3BeYv/u5eb/7uXm/+7l5v//9vP/NSgs/+7l5v9wXmL/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/cF5i/+7l5v/u5eb/7uXm/+7l5v9wXmL/NSgs/0w2FjUoLP9YS1D/cF5i/+7l5v/u5eb/7uXm/zUoLP/u5eb/cF5i/1hLUP9YS1D/WEtQ/1hLUP9YS1D/cF5i/+7l5v/u5eb/7uXm/+7l5v/u5eb/cF5i/zUoLP9NNhY1KCz/WEtQ/3BeYv/u5eb/7uXm/+7l5v/u5eb/NSgs/3BeYv9YS1D/WEtQ/1hLUP9YS1D/WEtQ/3BeYv/u5eb/7uXm/+7l5v/u5eb/7uXm/+7l5v9wXmL/TjYXNSgs/1hLUP9YS1D/cF5i/+7l5v/u5eb/7uXm/+7l5v81KCz/NSgs/1hLUP9YS1D/WEtQ/1hLUP9wXmL/7uXm/+7l5v/u5eb/7uXm/+7l5v+1p6r/cF5i/zUoLP9PNhc1KCz/WEtQ/1hLUP97am7/cF5i/3BeYv9wXmL/7uXm/3BeYv9YS1D/NSgs/1hLUP9YS1D/WEtQ/3BeYv/u5eb/7uXm/+7l5v/u5eb/taeq/7Wnqv9wXmL/NSgs/1A2FzUoLP9YS1D/WEtQ/3tqbv97am7/e2pu/3tqbv9wXmL/cF5i/zUoLP9YS1D/WEtQ/1hLUP9YS1D/cF5i/+7l5v/u5eb/7uXm/+7l5v+1p6r/taeq/7Wnqv9wXmL/UTYXNSgs/1hLUP9YS1D/e2pu/3tqbv97am7/e2pu/1hLUP81KCz/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9wXmL/7uXm/+7l5v/u5eb/7uXm/7Wnqv+1p6r/taeq/3BeYv9SNhg1KCz/WEtQ/1hLUP97am7/e2pu/3tqbv97am7/NSgs/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9wXmL/7uXm/+7l5v/u5eb/7uXm/7Wnqv+1p6r/taeq/3BeYv9TNhg1KCz/WEtQ/1hLUP97am7/e2pu/3tqbv97am7/NSgs/+7l5v9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9wXmL/7uXm/+7l5v/u5eb/7uXm/7Wnqv+1p6r/7uXm/3BeYv9UNhc1KCz/WEtQ/1hLUP97am7/e2pu/3tqbv97am7/NSgs/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/zUoLP81KCz/cF5i/+7l5v/u5eb/7uXm/+7l5v/u5eb/cF5i/1U2FzUoLP9YS1D/WEtQ/3tqbv97am7/e2pu/3tqbv9YS1D/NSgs/1hLUP9YS1D/NSgs/zUoLP81KCz/WEtQ/0lARf9JQEX/cF5i/3BeYv9wXmL/7uXm/+7l5v9wXmL/VjYWNSgs/1hLUP9YS1D/e2pu/3tqbv97am7/WEtQ/1hLUP81KCz/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/SUBF/0lARf9JQEX/SUBF/0lARf9wXmL/cF5i/1c2FjUoLP9YS1D/WEtQ/3tqbv97am7/WEtQ/1hLUP9YS1D/NSgs/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/zUoLP9YNxU1KCz/WEtQ/3tqbv9YS1D/WEtQ/1hLUP9YS1D/7uXm/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/0lARf9JQEX/SUBF/0lARf9JQEX/SUBF/zUoLP9ZNxU1KCz/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/zUoLP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9JQEX/SUBF/0lARf9JQEX/SUBF/zUoLP9aNxU1KCz/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/zUoLP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9JQEX/SUBF/0lARf9JQEX/WEtQ/zUoLP9bNxQ1KCz/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/zUoLP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9JQEX/SUBF/0lARf9YS1D/NSgs/1w4EjUoLP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/0lARf9YS1D/NSgs/104ETUoLP81KCz/NSgs/zUoLP81KCz/NSgs/zUoLP81KCz/WEtQ/1hLUP9YS1D/WEtQ/1hLUP9YS1D/WEtQ/1hLUP81KCz/XkAINSgs/zUoLP81KCz/NSgs/zUoLP81KCz/NSgs/zUoLP8="
        },
        {
          "slot": "skin",
          "pixels": "U0YGu2hc/7toXP+7aFz/u2hc/7toXP+7aFz/VEYGu2hc//zMtP/8zLT//My0//zMtP+7aFz/VUUHu2hc//zMtP//2sf//9rH//zMtP/foY3/u2hc/1ZFCLtoXP/8zLT//9rH///ax//8zLT/36GN/9+hjf+7aFz/V0UIu2hc//zMtP//2sf//9rH//zMtP/foY3/36GN/7toXP9YRQi7aFz//My0//zMtP/8zLT//My0/9+hjf/foY3/u2hc/1lGB7toXP/8zLT//My0//zMtP/foY3//My0/7toXP9aRwW7aFz/u2hc//zMtP/8zLT/u2hc/1tJArtoXP+7aFz/"
        },
        {
          "slot": "cloth",
          "pixels": "R0UCcF5i/3BeYv9IRQRwXmL/7uXm/3BeYv9wXmL/SUUFcF5i/+7l5v/u5eb/7uXm/3BeYv9KRQVwXmL///bz/+7l5v/u5eb/cF5i/0tEB3BeYv/u5eb///bz///28//u5eb/7uXm/3BeYv9MRAdwXmL/7uXm///28///9vP/7uXm/7Wnqv9wXmL/TUQIcF5i/+7l5v//9vP///bz/+7l5v+1p6r/7uXm/3BeYv9ORAhwXmL/7uXm/+7l5v//9vP///bz/7Wnqv+1p6r/cF5i/09ECXBeYv/u5eb/7uXm///28///9vP/taeq/7Wnqv+1p6r/cF5i/1BECXBeYv/u5eb/7uXm///28///9vP/taeq/7Wnqv+1p6r/cF5i/1FFCHBeYv/u5eb/7uXm/+7l5v+1p6r/taeq/7Wnqv9wXmL/UkUHcF5i/+7l5v/u5eb/7uXm/7Wnqv+1p6r/cF5i/1NFB3BeYv/u5eb/7uXm/+7l5v+1p6r/taeq/3BeYv9URga1p6r/taeq/7Wnqv+1p6r/taeq/7Wnqv9VRgb/9vP///bz///28///9vP///bz///28/8="
        },
        {
          "slot": "skin",
          "pixels": "HUEDu2hc/7toXP+7aFz/Hj0Ju2hc/7toXP+7aFz/u2hc//zMtP/8zLT//My0/7toXP+7aFz/HzkQu2hc/7toXP+7aFz/u2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/7toXP+7aFz/u2hc/yA2FbtoXP+7aFz/u2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+7aFz/u2hc/yE1F7toXP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+7aFz/IjQZu2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/u2hc/yMzGrtoXP/8zLT//My0//zMtP/8zLT//9rH///ax///2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+7aFz/JDMbu2hc//zMtP/8zLT//My0///ax///2sf//9rH///ax///2sf//9rH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+7aFz/JTIcu2hc//zMtP/8zLT//My0///ax///2sf//9rH///ax///2sf//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/u2hc/yYxHrtoXP/8zLT//My0//zMtP//2sf//9rH///ax///2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/u2hc/ycxHrtoXP/8zLT//My0///ax///2sf//9rH///ax///2sf//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/8zLT/u2hc/ygwILtoXP/8zLT//My0//zMtP//2sf//9rH///ax///2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN//zMtP+7aFz/KTAgu2hc//zMtP/8zLT//My0///ax///2sf//9rH///ax///2sf//9rH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/7toXP8qMCC7aFz//My0//zMtP/8zLT//9rH///ax///2sf//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/u2hc/yswILtoXP/8zLT//My0//zMtP//2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf+7aFz/LDAgu2hc//zMtP/8zLT//My0///ax///2sf//9rH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/7toXP8tMCC7aFz//My0//zMtP/8zLT//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/u2hc/y4wILtoXP/8zLT//My0//zMtP//2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf+7aFz/LzAgu2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+7aFz/u2hc/7toXP8wMCC7aFz//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+7aFz/u2hc//zMtP/8zLT/u2hc/zEwIbtoXP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/7toXP/8zLT//My0//zMtP/8zLT/u2hc/zIwIbtoXP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/7toXP/8zLT//My0/9+hjf/8zLT/u2hc/zMvIrtoXP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+7aFz//My0//zMtP/foY3/36GN/7toXP80LyK7aFz//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/u2hc//zMtP/8zLT/36GN/9+hjf+7aFz/NTAgu2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/u2hc//zMtP/foY3/36GN/7toXP82MCC7aFz//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+7aFz//My0/9+hjf/foY3/u2hc/zcwILtoXP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/7toXP/8zLT/36GN//zMtP+7aFz/ODAfu2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/7toXP/8zLT/u2hc/zkwH7toXP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf/foY3/u2hc/7toXP86MB67aFz//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf/foY3/36GN/7toXP87MB67aFz//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/36GN/9+hjf/foY3//My0/7toXP88MRy7aFz//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf/foY3/36GN//zMtP+7aFz/PTIau2hc/7toXP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf/foY3//My0/7toXP8+NBe7aFz/u2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN//zMtP+7aFz/u2hc/z82E7toXP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3//My0/7toXP9ANxG7aFz/u2hc//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/u2hc/0E5DrtoXP+7aFz/u2hc/7toXP+7aFz/u2hc/7toXP+7aFz/u2hc/7toXP+7aFz/u2hc/7toXP+7aFz/"
        },
        {
          "slot": "fixed",
          "pixels": "LjYFQjk7/0I5O/9COTv/Qjk7/0I5O/8vOgNCOTv/Qjk7/0I5O/8wOwNCOTv/Qjk7/0I5O/8xPQJCOTv/Qjk7/zM1CBsAAP8eAAD/GgEB/xoAAf8cAQD/IAIB/0EeGP82Hxv/NDQKFQ0L/xkBAP8gDQz/KxgZ/yUCAP8eBQX/FgIC/xkAAP8nBAL/HwYE/zUvAd+hjf81NAtFJSD/JQEA/8O5u//Atbj/FwgI/yQZGv8oGxz/8O/v//v5+v8hAgH/GgAA/zY1CTkZFv/n4+X/7+rr/ysNDv8qHyH/HAkJ/1NKTv9MSEn/EQIC/zczAVpNTv83Ngj8+vj//fv7/y4gIv9GPD3/HwME/xUBA/8rICL/Gg4P/zg2CP38/P/8+Pj/MCYn/3Vnav90Zmj/eGlr/3FjZP80Jyf/OTML9Lyk//S8pP/0vKT/9Lyk//3p3/9ROzv/QTU4/3xucP99b3H/UURF/0IwLP86MwT0vKT/9Lyk//S8pP/0vKT/PTEEu2hc/7toXP+7aFz/u2hc/w=="
        },
        {
          "slot": "hair",
          "pixels": "GDsGOy8y/zsvMv87LzL/Oy8y/zsvMv87LzL/GTgNOy8y/zsvMv87LzL/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/Oy8y/zsvMv87LzL/Oy8y/xo3ETsvMv+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/Oy8y/zsvMv87LzL/GzYVOy8y/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/2FTVv9hU1b/YVNW/2FTVv+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/Oy8y/zsvMv87LzL/HDAeOy8y/zsvMv87LzL/Oy8y/zsvMv87LzL/koOH/5KDh/+Sg4f/YVNW/2FTVv9hU1b/YVNW/7+zt/+/s7f/v7O3/7+zt/9hU1b/YVNW/5KDh/+Sg4f/koOH/5KDh/+Sg4f/YVNW/5KDh/+Sg4f/Oy8y/zsvMv87LzL/HS8gOy8y/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/+/s7f/v7O3/7+zt/+/s7f/v7O3/7+zt/+/s7f/v7O3/7+zt/+/s7f/v7O3/7+zt/9hU1b/YVNW/5KDh/+Sg4f/YVNW/2FTVv9hU1b/YVNW/5KDh/+Sg4f/koOH/zsvMv8eLyE7LzL/Oy8y/5KDh/+Sg4f/koOH/7+zt/+/s7f/v7O3/7+zt/+/s7f/v7O3/7+zt/+/s7f/v7O3/7+zt/+/s7f/v7O3/7+zt/+/s7f/koOH/5KDh/+Sg4f/YVNW/2FTVv+/s7f/YVNW/2FTVv9hU1b/YVNW/2FTVv+Sg4f/koOH/zsvMv8fMSA7LzL/v7O3/7+zt/+/s7f/v7O3/7+zt/+/s7f/v7O3/7+zt/+/s7f/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/9hU1b/YVNW/7+zt/+/s7f/YVNW/2FTVv9hU1b/YVNW/2FTVv+Sg4f/Oy8y/yAwIjsvMv+/s7f/v7O3/7+zt/+/s7f/v7O3/7+zt/9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/2FTVv9hU1b/YVNW/2FTVv9hU1b/v7O3/7+zt/9hU1b/YVNW/2FTVv9hU1b/koOH/zsvMv8hMCM7LzL/v7O3/7+zt/+/s7f/v7O3/2FTVv9hU1b/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/v7O3/2FTVv9hU1b/YVNW/2FTVv+Sg4f/Oy8y/yIuJTsvMv87LzL/koOH/7+zt/+/s7f/YVNW/2FTVv+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv+/s7f/YVNW/2FTVv9hU1b/koOH/zsvMv8jLCc7LzL/Oy8y/5KDh/+Sg4f/koOH/2FTVv9hU1b/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/87LzL/Oy8y/zsvMv87LzL/Oy8y/zsvMv87LzL/Oy8y/zsvMv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv+/s7f/YVNW/2FTVv9hU1b/koOH/zsvMv8kLQ47LzL/Oy8y/zsvMv+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/+Sg4f/Oy8y/yREEDsvMv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv+/s7f/YVNW/2FTVv9hU1b/koOH/zsvMv8lMAo7LzL/Oy8y/5KDh/+Sg4f/koOH/5KDh/+Sg4f/koOH/5KDh/87LzL/JUUPOy8y/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/5KDh/87LzL/JjIHOy8y/5KDh/+Sg4f/koOH/5KDh/87LzL/Oy8y/yZGDjsvMv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/5KDh/87LzL/JzEGOy8y/5KDh/+Sg4f/koOH/5KDh/87LzL/J0cNOy8y/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/Oy8y/ygxBTsvMv+Sg4f/koOH/5KDh/87LzL/KEgMOy8y/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv87LzL/KTAFOy8y/zsvMv87LzL/Oy8y/zsvMv8pSQs7LzL/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv+Sg4f/Oy8y/ypJCzsvMv+Sg4f/YVNW/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/5KDh/87LzL/K0oKOy8y/2FTVv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv+Sg4f/Oy8y/yxKCjsvMv9hU1b/YVNW/2FTVv9hU1b/YVNW/2FTVv+Sg4f/koOH/zsvMv8tSwg7LzL/YVNW/2FTVv9hU1b/YVNW/2FTVv+Sg4f/Oy8y/y5LCDsvMv9hU1b/YVNW/2FTVv9hU1b/YVNW/5KDh/87LzL/L0sHOy8y/2FTVv9hU1b/YVNW/2FTVv+Sg4f/Oy8y/zBMBjsvMv9hU1b/YVNW/2FTVv+Sg4f/Oy8y/zFMBjsvMv9hU1b/YVNW/5KDh/+Sg4f/Oy8y/zJMBTsvMv9hU1b/koOH/5KDh/87LzL/M0wEOy8y/5KDh/+Sg4f/Oy8y/zRMAzsvMv+Sg4f/Oy8y/zVNATsvMv8="
        },
        {
          "slot": "fixed",
          "pixels": ""
        }
      ],
      "legs": [
        {
          "pixels": "XT0OKRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/9ePQ4pGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv8pGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/189DikZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/YD0OKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/KRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9hPQ4pGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv8pGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2I9DikZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/Yz0OKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/KRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9kPQ4pGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv8pGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2U9DikZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/Zj0OKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/KRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9nPQ4pGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv8pGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2g9DikZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/aT0OKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/KRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9qOhEzLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8pGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2s5EjMsMP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/KRkb/2w4EzMsMP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP8zLDD/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP85Mjb/TEdM/zMsMP9tOBQzLDD/TEdM/62oq/+tqKv/rair/62oq/8zLDD/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/OTI2/zkyNv9MR0z/Myww/244FDMsMP9MR0z/TEdM/0xHTP9MR0z/TEdM/zMsMP9MR0z/rair/62oq/+tqKv/rair/0xHTP9MR0z/TEdM/0xHTP85Mjb/OTI2/zkyNv8zLDD/bzgUMyww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8=",
          "clothMask": "XT0O//////////////////////////////////////////////////////////////////////////9ePQ7//////////////////////////////////////////////////////////////////////////189Dv//////////////////////////////////////////////////////////////////////////YD0O//////////////////////////////////////////////////////////////////////////9hPQ7//////////////////////////////////////////////////////////////////////////2I9Dv//////////////////////////////////////////////////////////////////////////Yz0O//////////////////////////////////////////////////////////////////////////9kPQ7//////////////////////////////////////////////////////////////////////////2U9Dv//////////////////////////////////////////////////////////////////////////Zj0O//////////////////////////////////////////////////////////////////////////9nPQ7//////////////////////////////////////////////////////////////////////////2g9Dv//////////////////////////////////////////////////////////////////////////aT0O//////////////////////////////////////////////////////////////////////////9qQwj//////////////////////////////////////////2tKAf////8=",
          "skinMask": ""
        },
        {
          "pixels": "XUIIKRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/9eOhApGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/XzoQKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/8pGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2A6ECkZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/KRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9hOhApGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/YjoQKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/8pGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2M6ECkZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/KRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9kOhApGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/ZToQKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/8pGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2Y6ECkZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/KRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9nOhApGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/aDoQKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/8pGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2k3EzMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8pGRv/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/ykZG/9qNhQzLDD/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP85Mjb/TEdM/zMsMP9MR0z/TEdM/0xHTP9MR0z/TEdM/zkyNv9MR0z/Myww/2s1FjMsMP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP85Mjb/OTI2/0xHTP8zLDD/TEdM/0xHTP9MR0z/TEdM/zkyNv85Mjb/TEdM/zMsMP9sNRYzLDD/TEdM/62oq/+tqKv/rair/62oq/9MR0z/TEdM/0xHTP9MR0z/OTI2/zkyNv85Mjb/Myww/0xHTP9MR0z/TEdM/0xHTP85Mjb/OTI2/zkyNv8zLDD/bTUWMyww/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/zkyNv85Mjb/OTI2/zMsMP9MR0z/TEdM/0xHTP9MR0z/OTI2/zkyNv85Mjb/Myww/241FjMsMP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP85Mjb/OTI2/zkyNv8zLDD/TEdM/0xHTP9MR0z/TEdM/zkyNv85Mjb/OTI2/zMsMP9vNRYzLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/",
          "clothMask": "XUII//////////////////////////////////////////9eOhD/////////////////////////////////////////////////////////////////////////////////////XzoQ/////////////////////////////////////////////////////////////////////////////////////2A6EP////////////////////////////////////////////////////////////////////////////////////9hOhD/////////////////////////////////////////////////////////////////////////////////////YjoQ/////////////////////////////////////////////////////////////////////////////////////2M6EP////////////////////////////////////////////////////////////////////////////////////9kOhD/////////////////////////////////////////////////////////////////////////////////////ZToQ/////////////////////////////////////////////////////////////////////////////////////2Y6EP////////////////////////////////////////////////////////////////////////////////////9nOhD/////////////////////////////////////////////////////////////////////////////////////aDoQ/////////////////////////////////////////////////////////////////////////////////////2lBAf////9pSQH/////",
          "skinMask": ""
        },
        {
          "pixels": "XUAIKRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/9eQAgpGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/19ACCkZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/YEAJKRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/YUAJKRkb/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/YkAJKRkb/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/Y0AJKRkb/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/ZEAJKRkb/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/ZUAJKRkb/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/ZkAJKRkb/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/Z0AJKRkb/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/aD4LMyww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/ykZG/9pPQwzLDD/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP85Mjb/TEdM/zMsMP9qPA4zLDD/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/OTI2/zkyNv9MR0z/Myww/2s8DjMsMP9MR0z/rair/62oq/+tqKv/rair/0xHTP9MR0z/TEdM/0xHTP85Mjb/OTI2/zkyNv8zLDD/bDsPMyww/zMsMP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP85Mjb/OTI2/zkyNv8zLDD/bTsPMyww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/bjsOMyww/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/zkyNv85Mjb/OTI2/zMsMP9vOw4zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/w==",
          "clothMask": "XUAI//////////////////////////////////////////9eQAj//////////////////////////////////////////19ACP//////////////////////////////////////////YEAJ////////////////////////////////////////////////YUAJ////////////////////////////////////////////////YkAJ////////////////////////////////////////////////Y0AJ////////////////////////////////////////////////ZEAJ////////////////////////////////////////////////ZUAJ////////////////////////////////////////////////ZkAJ////////////////////////////////////////////////Z0AJ////////////////////////////////////////////////aEgB/////w==",
          "skinMask": ""
        },
        {
          "pixels": "XTsIKRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/9eOwgpGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/15ECCkZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/XzsIKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9fRAgpGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2A7CCkZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/YEQIKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9hOwgpGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2FECCkZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/YjsIKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9iRAgpGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2M7CCkZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/Y0QIKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9kOwgpGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2RECCkZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/ZTsIKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9lRAgpGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2Y7CCkZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/ZkQIKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9nOwgpGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2dECCkZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/aDsIKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/9oRAgpGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/2k7ESkZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8pGRv/ajgUMyww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP85Mjb/TEdM/zMsMP9rNxYzLDD/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/zMsMP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP85Mjb/OTI2/0xHTP8zLDD/bDYXMyww/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/Myww/0xHTP+tqKv/rair/62oq/+tqKv/TEdM/0xHTP9MR0z/TEdM/zkyNv85Mjb/OTI2/zMsMP9tNhczLDD/TEdM/62oq/+tqKv/rair/62oq/9MR0z/TEdM/0xHTP8zLDD/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/OTI2/zkyNv85Mjb/Myww/242FzMsMP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/zMsMP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP85Mjb/OTI2/zkyNv8zLDD/bzYXMyww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8=",
          "clothMask": "XTsI//////////////////////////////////////////9eOwj//////////////////////////////////////////15ECP//////////////////////////////////////////XzsI//////////////////////////////////////////9fRAj//////////////////////////////////////////2A7CP//////////////////////////////////////////YEQI//////////////////////////////////////////9hOwj//////////////////////////////////////////2FECP//////////////////////////////////////////YjsI//////////////////////////////////////////9iRAj//////////////////////////////////////////2M7CP//////////////////////////////////////////Y0QI//////////////////////////////////////////9kOwj//////////////////////////////////////////2RECP//////////////////////////////////////////ZTsI//////////////////////////////////////////9lRAj//////////////////////////////////////////2Y7CP//////////////////////////////////////////ZkQI//////////////////////////////////////////9nOwj//////////////////////////////////////////2dECP//////////////////////////////////////////aDsI//////////////////////////////////////////9oRAj//////////////////////////////////////////2k7Bv///////////////////////////////2lLAf////8=",
          "skinMask": ""
        },
        {
          "pixels": "XT8IKRkb/ykZG/8pGRv/KRkb/ykZG/8pGRv/KRkb/ykZG/9ePwopGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/ykZG/8pGRv/Xz8KKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/80Ki7/KRkb/2A/CikZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/NCou/ykZG/9hPwopGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/zQqLv8pGRv/Yj8KKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/80Ki7/KRkb/2M/CikZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/NCou/ykZG/9kPwopGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/zQqLv8pGRv/ZT8KKRkb/0s/RP9LP0T/Sz9E/0s/RP80Ki7/NCou/ykZG/80Ki7/KRkb/2Y/CikZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/NCou/ykZG/9nPwopGRv/Sz9E/0s/RP9LP0T/Sz9E/zQqLv80Ki7/KRkb/zQqLv8pGRv/aD4LMyww/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/Myww/ykZG/9pPQwzLDD/TEdM/ykZG/9LP0T/Sz9E/0s/RP9LP0T/NCou/zQqLv8pGRv/TEdM/zMsMP9qPA4zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/KRkb/zkyNv9MR0z/Myww/2s7DzMsMP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/zkyNv9MR0z/Myww/zkyNv85Mjb/Myww/2w6EDMsMP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP85Mjb/OTI2/0xHTP8zLDD/OTI2/zMsMP9tOhAzLDD/TEdM/62oq/+tqKv/rair/62oq/9MR0z/TEdM/0xHTP9MR0z/OTI2/zkyNv85Mjb/Myww/zkyNv8zLDD/bjoQMyww/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/0xHTP9MR0z/TEdM/zkyNv85Mjb/OTI2/zMsMP85Mjb/Myww/286EDMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8zLDD/Myww/zMsMP8=",
          "clothMask": "XT8I//////////////////////////////////////////9ePwr/////////////////////////////////////////////////////Xz8K/////////////////////////////////////////////////////2A/Cv////////////////////////////////////////////////////9hPwr/////////////////////////////////////////////////////Yj8K/////////////////////////////////////////////////////2M/Cv////////////////////////////////////////////////////9kPwr/////////////////////////////////////////////////////ZT8K/////////////////////////////////////////////////////2Y/Cv////////////////////////////////////////////////////9nPwr/////////////////////////////////////////////////////aD8I//////////////////////////////////////////9oSAH/////aT8I//////////////////////////////////////////9qRgH/////",
          "skinMask": ""
        }
      ]
    },
    "CF": {
      "layers": [
        {
          "slot": "hair",
          "pixels": ""
        },
        {
          "slot": "skin",
          "pixels": "PjsMjmVj/45lY/+OZWP/jmVj/45lY/+OZWP/jmVj/45lY/+OZWP/jmVj/45lY/+OZWP/PzsMjmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36SQ/9+kkP+OZWP/QDsMjmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36SQ/9+kkP+OZWP/QTsMjmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36SQ/9+kkP+OZWP/QjsMjmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36SQ/9+kkP+OZWP/QzsMjmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36SQ/9+kkP+OZWP/RDoOjmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+kkP/fpJD/36SQ/45lY/9FOg6OZWP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36SQ/9+kkP/fpJD/jmVj/0Y6Do5lY//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/fpJD/36SQ/9+kkP+OZWP/RzoOjmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+kkP/fpJD/36SQ/45lY/9IOg6OZWP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36SQ/9+kkP/fpJD/jmVj/0k6Do5lY/+OZWP/jmVj/45lY/+OZWP/jmVj/45lY/+OZWP/jmVj/45lY/+OZWP/jmVj/45lY/+OZWP/"
        },
        {
          "slot": "cloth",
          "pixels": "Qz8GaT5t/2k+bf9pPm3/aT5t/2k+bf9pPm3/RDoNaT5t/2k+bf9pPm3/aT5t/2k+bf/bu97/27ve/9u73v/bu97/27ve/9u73v9pPm3/aT5t/0U5EGk+bf/bu97/aT5t//LV8//y1fP/27ve/9u73v/bu97/aT5t/9u73v/bu97/27ve/9u73v/bu97/aT5t/2k+bf9GORFpPm3/8tXz//LV8/9pPm3/8tXz/9u73v/bu97/aT5t/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/aT5t/0c4Emk+bf/bu97/8tXz//LV8/9pPm3/8tXz/9u73v/bu97/aT5t/9u73v/bu97/27ve/9u73v/bu97/27ve/7OVuf/bu97/aT5t/0g3FGk+bf/bu97/27ve//LV8//y1fP/8tXz/2k+bf/bu97/aT5t/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v+zlbn/s5W5/9u73v9pPm3/STcUaT5t/9u73v/bu97/8tXz//LV8//y1fP/8tXz/2k+bf/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/7OVuf+zlbn/s5W5/2k+bf9KNhVpPm3/27ve/9u73v/bu97/8tXz//LV8//y1fP/8tXz/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/s5W5/7OVuf+zlbn/s5W5/2k+bf9LNhZpPm3/27ve/9u73v/bu97/8tXz//LV8//y1fP/8tXz/7OVuf/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/s5W5/7OVuf+zlbn/s5W5/7OVuf9pPm3/TDYWaT5t/9u73v/bu97/27ve//LV8//y1fP/8tXz//LV8/+zlbn/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/7OVuf+zlbn/s5W5/7OVuf+zlbn/aT5t/002Fmk+bf/bu97/27ve/9u73v/y1fP/8tXz//LV8//bu97/s5W5/2k+bf/bu97/27ve/9u73v/bu97/27ve/9u73v+zlbn/s5W5/7OVuf+zlbn/s5W5/2k+bf9ONhdpPm3/27ve/9u73v/bu97/8tXz//LV8//y1fP/27ve/7OVuf/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/s5W5/7OVuf+zlbn/s5W5/7OVuf/bu97/aT5t/082F2k+bf/bu97/27ve//LV8//y1fP/8tXz//LV8//bu97/s5W5/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v+zlbn/s5W5/7OVuf+zlbn/s5W5/9u73v9pPm3/UDYXaT5t/9u73v/bu97/8tXz//LV8//y1fP/8tXz/9u73v+zlbn/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/7OVuf+zlbn/s5W5/7OVuf+zlbn/27ve/2k+bf9RNhdpPm3/27ve/9u73v/y1fP/8tXz//LV8//y1fP/27ve/7OVuf9pPm3/27ve/9u73v/bu97/27ve/9u73v/bu97/s5W5/7OVuf+zlbn/s5W5/7OVuf/bu97/aT5t/1I2F2k+bf/bu97/27ve//LV8//y1fP/8tXz//LV8//bu97/s5W5/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v+zlbn/s5W5/7OVuf+zlbn/s5W5/9u73v9pPm3/UzYXaT5t/9u73v/bu97/8tXz//LV8//y1fP/8tXz/9u73v+zlbn/27ve/9u73v/bu97/27ve/9u73v/bu97/s5W5/7OVuf+zlbn/s5W5/7OVuf+zlbn/27ve/2k+bf9UNhdpPm3/27ve/9u73v/y1fP/8tXz//LV8//y1fP/27ve/7OVuf/bu97/27ve/9u73v/bu97/27ve/9u73v+zlbn/s5W5/7OVuf+zlbn/s5W5/7OVuf/bu97/aT5t/1U2Fmk+bf/bu97/27ve//LV8//y1fP/8tXz//LV8//bu97/s5W5/2k+bf/bu97/27ve/9u73v/bu97/27ve/7OVuf+zlbn/s5W5/7OVuf+zlbn/s5W5/2k+bf9WNhZpPm3/27ve/9u73v/y1fP/8tXz//LV8//bu97/27ve/7OVuf/bu97/27ve/9u73v/bu97/27ve/9u73v+zlbn/s5W5/7OVuf+zlbn/s5W5/7OVuf9pPm3/VzYWaT5t/9u73v/bu97/8tXz//LV8//bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/s5W5/7OVuf+zlbn/s5W5/7OVuf+zlbn/aT5t/1g3FWk+bf/bu97/8tXz/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/s5W5/7OVuf+zlbn/s5W5/7OVuf+zlbn/aT5t/1k3FWk+bf/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/7OVuf+zlbn/s5W5/7OVuf+zlbn/aT5t/1o3FWk+bf/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/7OVuf+zlbn/s5W5/7OVuf/bu97/aT5t/1s3FGk+bf/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/7OVuf+zlbn/s5W5/9u73v9pPm3/XDgSaT5t/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/s5W5/9u73v9pPm3/XTgRaT5t/2k+bf9pPm3/aT5t/2k+bf9pPm3/aT5t/2k+bf/bu97/27ve/9u73v/bu97/27ve/9u73v/bu97/27ve/2k+bf9eQAhpPm3/aT5t/2k+bf9pPm3/aT5t/2k+bf9pPm3/aT5t/w=="
        },
        {
          "slot": "skin",
          "pixels": "U0YGjmVj/45lY/+OZWP/jmVj/45lY/+OZWP/VEYGjmVj//zMtP/8zLT//My0//zMtP+OZWP/VUUHjmVj//zMtP//2sf//9rH//zMtP/fpJD/jmVj/1ZFCI5lY//8zLT//9rH///ax//8zLT/36SQ/9+kkP+OZWP/V0UIjmVj//zMtP//2sf//9rH//zMtP/fpJD/36SQ/45lY/9YRQiOZWP//My0//zMtP/8zLT//My0/9+kkP/fpJD/jmVj/1lGB45lY//8zLT//My0//zMtP/fpJD//My0/45lY/9aRwWOZWP/jmVj//zMtP/8zLT/jmVj/1tJAo5lY/+OZWP/"
        },
        {
          "slot": "cloth",
          "pixels": "R0UCaT5t/2k+bf9IRQRpPm3/27ve/2k+bf9pPm3/SUUFaT5t/9u73v/bu97/27ve/2k+bf9KPwFpPm3/SkUFaT5t//LV8//bu97/27ve/2k+bf9LRAdpPm3/27ve//LV8//y1fP/27ve/9u73v9pPm3/TEQHaT5t/9u73v/y1fP/8tXz/9u73v+zlbn/aT5t/01ECGk+bf/bu97/8tXz//LV8//bu97/s5W5/9u73v9pPm3/TkQIaT5t/9u73v/bu97/8tXz//LV8/+zlbn/s5W5/2k+bf9PRAlpPm3/27ve/9u73v/y1fP/8tXz/7OVuf+zlbn/s5W5/2k+bf9QRAlpPm3/27ve/9u73v/y1fP/8tXz/7OVuf+zlbn/s5W5/2k+bf9ROAGzlbn/UUUIaT5t/9u73v/bu97/27ve/7OVuf+zlbn/s5W5/2k+bf9SOAGzlbn/UkUHaT5t/9u73v/bu97/27ve/7OVuf+zlbn/aT5t/1M4AvLV8/+zlbn/U0UHaT5t/9u73v/bu97/27ve/7OVuf+zlbn/aT5t/1Q5AfLV8/9URgZpPm3/aT5t/2k+bf9pPm3/aT5t/2k+bf9VOQSzlbn/8tXz//LV8//y1fP/VjsCs5W5/7OVuf8="
        },
        {
          "slot": "skin",
          "pixels": "HUEDjmVj/45lY/+OZWP/Hj0JjmVj/45lY/+OZWP/jmVj//zMtP/8zLT//My0/45lY/+OZWP/HzkQjmVj/45lY/+OZWP/jmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/45lY/+OZWP/jmVj/yA2FY5lY/+OZWP/jmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+OZWP/jmVj/yE1F45lY//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+OZWP/IjQZjmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/jmVj/yMzGo5lY//8zLT//My0//zMtP/8zLT//9rH///ax///2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+OZWP/JDMbjmVj//zMtP/8zLT//My0///ax///2sf//9rH///ax///2sf//9rH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+OZWP/JTIcjmVj//zMtP/8zLT//My0///ax///2sf//9rH///ax///2sf//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/jmVj/yYxHo5lY//8zLT//My0//zMtP//2sf//9rH///ax///2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/jmVj/ycxHo5lY//8zLT//My0///ax///2sf//9rH///ax///2sf//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+kkP/8zLT/jmVj/ygwII5lY//8zLT//My0//zMtP//2sf//9rH///ax///2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/fpJD/36SQ//zMtP+OZWP/KTAgjmVj//zMtP/8zLT//My0///ax///2sf//9rH///ax///2sf//9rH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+kkP/fpJD/36SQ/45lY/8qMCCOZWP//My0//zMtP/8zLT//9rH///ax///2sf//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36SQ/9+kkP/fpJD/jmVj/yswII5lY//8zLT//My0//zMtP//2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/fpJD/36SQ/9+kkP+OZWP/LDAgjmVj//zMtP/8zLT//My0///ax///2sf//9rH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+kkP/fpJD/36SQ/45lY/8tMCCOZWP//My0//zMtP/8zLT//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36SQ/9+kkP/fpJD/jmVj/y4wII5lY//8zLT//My0//zMtP//2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+kkP/fpJD/36SQ/9+kkP+OZWP/LzAgjmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36SQ/9+kkP+OZWP/jmVj/45lY/8wMCCOZWP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+OZWP/jmVj//zMtP/8zLT/jmVj/zEwIY5lY//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/45lY//8zLT//My0//zMtP/8zLT/jmVj/zIwIY5lY//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/45lY//8zLT//My0/9+kkP/8zLT/jmVj/zMvIo5lY//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+OZWP//My0//zMtP/fpJD/36SQ/45lY/80LyKOZWP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/jmVj//zMtP/8zLT/36SQ/9+kkP+OZWP/NTAgjmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/jmVj//zMtP/fpJD/36SQ/45lY/82MCCOZWP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+OZWP//My0/9+kkP/fpJD/jmVj/zcwII5lY//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36SQ/45lY//8zLT/36SQ//zMtP+OZWP/ODAfjmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+kkP/fpJD/36SQ/45lY//8zLT/jmVj/zkwH45lY//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+kkP/fpJD/36SQ/9+kkP/fpJD/jmVj/45lY/86MB6OZWP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+kkP/fpJD/36SQ/9+kkP/fpJD/36SQ/45lY/87MB6OZWP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36SQ/9+kkP/fpJD/36SQ/9+kkP/fpJD//My0/45lY/88MRyOZWP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/fpJD/36SQ/9+kkP/fpJD/36SQ//zMtP+OZWP/PTIajmVj/45lY//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/fpJD/36SQ/9+kkP/fpJD//My0/45lY/8+NBeOZWP/jmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/fpJD/36SQ//zMtP+OZWP/jmVj/z82E45lY//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/fpJD//My0/45lY/9ANxGOZWP/jmVj//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/jmVj/0E5Do5lY/+OZWP/jmVj/45lY/+OZWP/jmVj/45lY/+OZWP/jmVj/45lY/+OZWP/jmVj/45lY/+OZWP/"
        },
        {
          "slot": "fixed",
          "pixels": "MDMMh0SS/4dCkf9YKGH/KhAy/6dwm/+0gqf/tH6h/7iCn/+ocpD/fk5r/1EgWP+HQ5H/MTMDhEKP/2ozc/89GUP/MTgHzpem/6Bamf96Oob/cjJ8/349iP9IGUv/g0KL/zIzA4lFlP9oLm//SCBP/zI9AnAye/9QH1X/MzQJEgcT/xAID/8eCRv/EQUR/xgIFv8RBRH/FgYV/xsHGf8TBhL/Mz4BSh1N/zQzDJZQpv8aBxf/GAYV/xYFEv8YBhb/GgcX/xgIFv8XBhT/HQcZ/xEFDv8sHST/GAYc/zUvAd+kkP81MwyPSZ//Hgoc/x8IG//KxMn/9ezs/x0JGv8ZCBb/FQYT/+3s7f+inqD/HAkZ/wwEDv82MwGMSJr/NjUJHgsZ/83L0P/59fr/FwYU/xoIFv8fCRr/9/j4/6mlpv8aCRX/NzMCiEaX/35TZf83Ngj98uv//////yELHv8dCRn/GggY/xsJGf8dChn/HQsZ/zgzAoM/jf9BF0L/ODYI/fLo//38/f9EJEb/FQQQ/xwJGf8ZBxb/HQoa/x0IGf85Mwv9p6j//aeo//2nqP/9p6j/+/n4/04nU/9FIkf/RSNG/0QjRf9EIkT/OBg8/zozBP2nqP/9p6j//aeo//2nqP89MQSvXVX/r11V/69dVf+vXVX/"
        },
        {
          "slot": "hair",
          "pixels": "FjkNPxlE/z8ZRP8/GUT/PxlE/z8ZRP8/GUT/PxlE/z8ZRP8/GUT/PxlE/z8ZRP8/GUT/PxlE/xc1FD8ZRP8/GUT/PxlE/z8ZRP+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/PxlE/z8ZRP8/GUT/GDMZPxlE/z8ZRP+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/z8ZRP8/GUT/PxlE/xkyGz8ZRP+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+7dr//u3a//7t2v/+7dr//u3a//4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/PxlE/xoxHT8ZRP+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+7dr//u3a//7t2v/+7dr//u3a//7t2v/+7dr//u3a//7t2v/+7dr//u3a//4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/8/GUT/GzEePxlE/4lEk/+JRJP/iUST/7t2v/+7dr//u3a//7t2v/+7dr//u3a//7t2v/+7dr//u3a//7t2v/+7dr//u3a//7t2v/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/9bJmj/iUST/4lEk/+JRJP/iUST/4lEk/8/GUT/HDAgPxlE/4lEk/+JRJP/iUST/7t2v/+7dr//u3a//7t2v/+7dr//u3a//7t2v/+7dr//u3a//7t2v/9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP+JRJP/iUST/4lEk/9bJmj/WyZo/1smaP9bJmj/iUST/4lEk/+JRJP/iUST/z8ZRP8dLyI/GUT/iUST/4lEk/+JRJP/u3a//7t2v/+7dr//u3a//7t2v/+7dr//u3a//7t2v/+7dr//WyZo/1smaP+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/iUST/4lEk/8/GUT/Hi8jPxlE/4lEk/+JRJP/u3a//7t2v/+7dr//u3a//7t2v/+7dr//u3a//7t2v/9bJmj/WyZo/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP+JRJP/iUST/z8ZRP8fLiQ/GUT/iUST/4lEk/+7dr//u3a//7t2v/+7dr//u3a//7t2v/+7dr//u3a//1smaP+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP+JRJP/iUST/z8ZRP8gLiU/GUT/iUST/4lEk/+7dr//u3a//7t2v/+7dr//u3a//7t2v/+7dr//iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/iUST/4lEk/8/GUT/IS0mPxlE/4lEk/+JRJP/iUST/7t2v/+7dr//u3a//7t2v/+7dr//u3a//4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/8/GUT/PxlE/4lEk/+JRJP/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP+JRJP/iUST/z8ZRP8iLBU/GUT/iUST/4lEk/+JRJP/u3a//7t2v/+7dr//u3a//7t2v/+7dr//iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/z8ZRP8iQxA/GUT/iUST/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/iUST/4lEk/8/GUT/IywUPxlE/4lEk/+JRJP/iUST/7t2v/+7dr//u3a//7t2v/+7dr//iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/z8ZRP8jRBA/GUT/iUST/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP+JRJP/iUST/4lEk/8/GUT/JCsUPxlE/z8ZRP8/GUT/PxlE/z8ZRP+7dr//u3a//7t2v/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/iUST/z8ZRP8kRQ8/GUT/iUST/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/4lEk/+JRJP/iUST/z8ZRP8lMA4/GUT/iUST/4lEk/+JRJP/iUST/z8ZRP+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/+JRJP/PxlE/yVGDz8ZRP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/iUST/4lEk/+JRJP/PxlE/yYvBj8ZRP+JRJP/iUST/4lEk/+JRJP/PxlE/yY2CD8ZRP+JRJP/iUST/4lEk/+JRJP/iUST/4lEk/8/GUT/JkcPPxlE/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/4lEk/+JRJP/iUST/4lEk/8/GUT/Jy4GPxlE/4lEk/+JRJP/iUST/4lEk/8/GUT/JzYHPxlE/4lEk/+JRJP/iUST/4lEk/+JRJP/PxlE/ydIDz8ZRP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/4lEk/+JRJP/iUST/4lEk/+JRJP/PxlE/ygtBj8ZRP+JRJP/iUST/4lEk/+JRJP/PxlE/yg2Bj8ZRP+JRJP/iUST/4lEk/+JRJP/PxlE/yhIDz8ZRP+JRJP/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/4lEk/+JRJP/iUST/4lEk/+JRJP/PxlE/yksBj8ZRP8/GUT/PxlE/z8ZRP8/GUT/PxlE/yk1Bj8ZRP+JRJP/iUST/4lEk/+JRJP/PxlE/ylJDT8ZRP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/iUST/4lEk/+JRJP/iUST/z8ZRP8qNQU/GUT/iUST/z8ZRP8/GUT/PxlE/ypKCz8ZRP9bJmj/WyZo/1smaP9bJmj/WyZo/1smaP+JRJP/iUST/4lEk/8/GUT/KzUCPxlE/z8ZRP8rSgs/GUT/WyZo/1smaP9bJmj/WyZo/1smaP+JRJP/iUST/4lEk/+JRJP/PxlE/yxKCj8ZRP9bJmj/WyZo/1smaP9bJmj/WyZo/4lEk/+JRJP/iUST/z8ZRP8tSwk/GUT/WyZo/1smaP9bJmj/WyZo/4lEk/+JRJP/iUST/z8ZRP8uSwo/GUT/WyZo/1smaP9bJmj/WyZo/4lEk/+JRJP/iUST/4lEk/8/GUT/L0sKPxlE/1smaP9bJmj/WyZo/1smaP+JRJP/iUST/4lEk/+JRJP/PxlE/zBMCj8ZRP9bJmj/WyZo/1smaP+JRJP/iUST/4lEk/+JRJP/iUST/z8ZRP8xTAo/GUT/WyZo/1smaP9bJmj/iUST/4lEk/+JRJP/iUST/4lEk/8/GUT/MkwJPxlE/1smaP9bJmj/WyZo/1smaP+JRJP/iUST/4lEk/8/GUT/M0sJPxlE/4lEk/9bJmj/WyZo/1smaP9bJmj/iUST/4lEk/8/GUT/NEsIPxlE/4lEk/9bJmj/WyZo/1smaP9bJmj/iUST/z8ZRP81Swc/GUT/WyZo/1smaP9bJmj/WyZo/1smaP8/GUT/NksIPxlE/1smaP9bJmj/WyZo/1smaP9bJmj/WyZo/z8ZRP83Swg/GUT/WyZo/1smaP9bJmj/WyZo/1smaP9bJmj/PxlE/zhLCT8ZRP9bJmj/WyZo/1smaP9bJmj/WyZo/4lEk/+JRJP/PxlE/zlLCT8ZRP9bJmj/WyZo/1smaP9bJmj/WyZo/4lEk/+JRJP/PxlE/zpLCD8ZRP9bJmj/WyZo/1smaP9bJmj/iUST/4lEk/8/GUT/O0oJPxlE/1smaP9bJmj/WyZo/1smaP9bJmj/iUST/4lEk/8/GUT/PEoIPxlE/1smaP9bJmj/WyZo/1smaP+JRJP/PxlE/z8ZRP89SQc/GUT/iUST/1smaP9bJmj/WyZo/4lEk/8/GUT/PkkGPxlE/4lEk/9bJmj/WyZo/1smaP8/GUT/P0gHPxlE/4lEk/+JRJP/WyZo/1smaP9bJmj/PxlE/0BICD8ZRP+JRJP/iUST/1smaP9bJmj/WyZo/1smaP8/GUT/QUgIPxlE/4lEk/+JRJP/WyZo/1smaP9bJmj/WyZo/z8ZRP9CSQY/GUT/iUST/1smaP9bJmj/iUST/z8ZRP9DSQU/GUT/PxlE/4lEk/+JRJP/PxlE/0RLAj8ZRP8/GUT/"
        },
        {
          "slot": "fixed",
          "pixels": "IUwBPxlE/yJLBD8ZRP+JRJP/PxlE/z8ZRP8jSgY/GUT/iUST/4lEk/+JRJP/iUST/z8ZRP8kSgY/GUT/iUST/7t2v/+7dr//iUST/z8ZRP8lSgY/GUT/iUST/7t2v/+7dr//iUST/z8ZRP8mSgI/GUT/PxlE/yZOAj8ZRP8/GUT/J0oBPxlE/w=="
        }
      ],
      "legs": [
        {
          "pixels": "XT0OKSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/9ePQ4pIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/8pIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/189DikgM/96cqr/enKq/2VemP9lXpj/RDtr/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/YD0OKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/KSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9hPQ4pIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/8pIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2I9DikgM/96cqr/enKq/2VemP9lXpj/RDtr/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/Yz0OKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/KSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9kPQ4pIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/8pIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2U9DikgM/96cqr/enKq/2VemP9lXpj/RDtr/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/Zj0OKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/KSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9nPQ4pIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/8pIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2g9DikgM/96cqr/enKq/2VemP9lXpj/RDtr/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/aT0OKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/KSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9qOhEzJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8pIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2s5EjMmPv9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/KSAz/2w4EzMmPv9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf8zJj7/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9JNFD/YkZp/zMmPv9tOBQzJj7/YkZp/4JViv+CVYr/glWK/4JViv8zJj7/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/STRQ/0k0UP9iRmn/MyY+/244FDMmPv9iRmn/YkZp/2JGaf9iRmn/YkZp/zMmPv9iRmn/glWK/4JViv+CVYr/glWK/2JGaf9iRmn/YkZp/2JGaf9JNFD/STRQ/0k0UP8zJj7/bzgUMyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8=",
          "clothMask": "XT0O//////////////////////////////////////////////////////////////////////////9ePQ7//////////////////////////////////////////////////////////////////////////189Dv//////////////////////////////////////////////////////////////////////////YD0O//////////////////////////////////////////////////////////////////////////9hPQ7//////////////////////////////////////////////////////////////////////////2I9Dv//////////////////////////////////////////////////////////////////////////Yz0O//////////////////////////////////////////////////////////////////////////9kPQ7//////////////////////////////////////////////////////////////////////////2U9Dv//////////////////////////////////////////////////////////////////////////Zj0O//////////////////////////////////////////////////////////////////////////9nPQ7//////////////////////////////////////////////////////////////////////////2g9Dv//////////////////////////////////////////////////////////////////////////aT0O//////////////////////////////////////////////////////////////////////////9qQwj//////////////////////////////////////////2tKAf////8=",
          "skinMask": ""
        },
        {
          "pixels": "XUIIKSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/9eOhApIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/XzoQKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/8pIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2A6ECkgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/KSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9hOhApIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/YjoQKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/8pIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2M6ECkgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/KSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9kOhApIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/ZToQKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/8pIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2Y6ECkgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/KSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9nOhApIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/aDoQKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/8pIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2k3EzMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8pIDP/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/ykgM/9qNhQzJj7/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9JNFD/YkZp/zMmPv9iRmn/YkZp/2JGaf9iRmn/YkZp/0k0UP9iRmn/MyY+/2s1FjMmPv9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9JNFD/STRQ/2JGaf8zJj7/YkZp/2JGaf9iRmn/YkZp/0k0UP9JNFD/YkZp/zMmPv9sNRYzJj7/YkZp/4JViv+CVYr/glWK/4JViv9iRmn/YkZp/2JGaf9iRmn/STRQ/0k0UP9JNFD/MyY+/2JGaf9iRmn/YkZp/2JGaf9JNFD/STRQ/0k0UP8zJj7/bTUWMyY+/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/0k0UP9JNFD/STRQ/zMmPv9iRmn/YkZp/2JGaf9iRmn/STRQ/0k0UP9JNFD/MyY+/241FjMmPv9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9JNFD/STRQ/0k0UP8zJj7/YkZp/2JGaf9iRmn/YkZp/0k0UP9JNFD/STRQ/zMmPv9vNRYzJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/",
          "clothMask": "XUII//////////////////////////////////////////9eOhD/////////////////////////////////////////////////////////////////////////////////////XzoQ/////////////////////////////////////////////////////////////////////////////////////2A6EP////////////////////////////////////////////////////////////////////////////////////9hOhD/////////////////////////////////////////////////////////////////////////////////////YjoQ/////////////////////////////////////////////////////////////////////////////////////2M6EP////////////////////////////////////////////////////////////////////////////////////9kOhD/////////////////////////////////////////////////////////////////////////////////////ZToQ/////////////////////////////////////////////////////////////////////////////////////2Y6EP////////////////////////////////////////////////////////////////////////////////////9nOhD/////////////////////////////////////////////////////////////////////////////////////aDoQ/////////////////////////////////////////////////////////////////////////////////////2lBAf////9pSQH/////",
          "skinMask": ""
        },
        {
          "pixels": "XUAIKSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/9eQAgpIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/19ACCkgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/YEAJKSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/YUAJKSAz/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/YkAJKSAz/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/Y0AJKSAz/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/ZEAJKSAz/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/ZUAJKSAz/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/ZkAJKSAz/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/Z0AJKSAz/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/aD4LMyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/ykgM/9pPQwzJj7/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9JNFD/YkZp/zMmPv9qPA4zJj7/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/STRQ/0k0UP9iRmn/MyY+/2s8DjMmPv9iRmn/glWK/4JViv+CVYr/glWK/2JGaf9iRmn/YkZp/2JGaf9JNFD/STRQ/0k0UP8zJj7/bDsPMyY+/zMmPv9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9JNFD/STRQ/0k0UP8zJj7/bTsPMyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/bjsOMyY+/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/0k0UP9JNFD/STRQ/zMmPv9vOw4zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/w==",
          "clothMask": "XUAI//////////////////////////////////////////9eQAj//////////////////////////////////////////19ACP//////////////////////////////////////////YEAJ////////////////////////////////////////////////YUAJ////////////////////////////////////////////////YkAJ////////////////////////////////////////////////Y0AJ////////////////////////////////////////////////ZEAJ////////////////////////////////////////////////ZUAJ////////////////////////////////////////////////ZkAJ////////////////////////////////////////////////Z0AJ////////////////////////////////////////////////aEgB/////w==",
          "skinMask": ""
        },
        {
          "pixels": "XTsIKSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/9eOwgpIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/15ECCkgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/XzsIKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9fRAgpIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2A7CCkgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/YEQIKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9hOwgpIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2FECCkgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/YjsIKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9iRAgpIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2M7CCkgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/Y0QIKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9kOwgpIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2RECCkgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/ZTsIKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9lRAgpIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2Y7CCkgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/ZkQIKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9nOwgpIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2dECCkgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/aDsIKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9oRAgpIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/2k7ESkgM/96cqr/enKq/2VemP9lXpj/RDtr/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8pIDP/ajgUMyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9JNFD/YkZp/zMmPv9rNxYzJj7/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/zMmPv9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9JNFD/STRQ/2JGaf8zJj7/bDYXMyY+/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/MyY+/2JGaf+CVYr/glWK/4JViv+CVYr/YkZp/2JGaf9iRmn/YkZp/0k0UP9JNFD/STRQ/zMmPv9tNhczJj7/YkZp/4JViv+CVYr/glWK/4JViv9iRmn/YkZp/2JGaf8zJj7/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/STRQ/0k0UP9JNFD/MyY+/242FzMmPv9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/zMmPv9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9JNFD/STRQ/0k0UP8zJj7/bzYXMyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8=",
          "clothMask": "XTsI//////////////////////////////////////////9eOwj//////////////////////////////////////////15ECP//////////////////////////////////////////XzsI//////////////////////////////////////////9fRAj//////////////////////////////////////////2A7CP//////////////////////////////////////////YEQI//////////////////////////////////////////9hOwj//////////////////////////////////////////2FECP//////////////////////////////////////////YjsI//////////////////////////////////////////9iRAj//////////////////////////////////////////2M7CP//////////////////////////////////////////Y0QI//////////////////////////////////////////9kOwj//////////////////////////////////////////2RECP//////////////////////////////////////////ZTsI//////////////////////////////////////////9lRAj//////////////////////////////////////////2Y7CP//////////////////////////////////////////ZkQI//////////////////////////////////////////9nOwj//////////////////////////////////////////2dECP//////////////////////////////////////////aDsI//////////////////////////////////////////9oRAj//////////////////////////////////////////2k7Bv///////////////////////////////2lLAf////8=",
          "skinMask": ""
        },
        {
          "pixels": "XT8IKSAz/ykgM/8pIDP/KSAz/ykgM/8pIDP/KSAz/ykgM/9ePwopIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/ykgM/8pIDP/Xz8KKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9EO2v/KSAz/2A/CikgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/RDtr/ykgM/9hPwopIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/0Q7a/8pIDP/Yj8KKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9EO2v/KSAz/2M/CikgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/RDtr/ykgM/9kPwopIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/0Q7a/8pIDP/ZT8KKSAz/3pyqv96cqr/ZV6Y/2VemP9EO2v/RDtr/ykgM/9EO2v/KSAz/2Y/CikgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/RDtr/ykgM/9nPwopIDP/enKq/3pyqv9lXpj/ZV6Y/0Q7a/9EO2v/KSAz/0Q7a/8pIDP/aD4LMyY+/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/MyY+/ykgM/9pPQwzJj7/YkZp/ykgM/96cqr/enKq/2VemP9lXpj/RDtr/0Q7a/8pIDP/YkZp/zMmPv9qPA4zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/KSAz/0k0UP9iRmn/MyY+/2s7DzMmPv9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/0k0UP9iRmn/MyY+/0k0UP9JNFD/MyY+/2w6EDMmPv9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9JNFD/STRQ/2JGaf8zJj7/STRQ/zMmPv9tOhAzJj7/YkZp/4JViv+CVYr/glWK/4JViv9iRmn/YkZp/2JGaf9iRmn/STRQ/0k0UP9JNFD/MyY+/0k0UP8zJj7/bjoQMyY+/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/2JGaf9iRmn/YkZp/0k0UP9JNFD/STRQ/zMmPv9JNFD/MyY+/286EDMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8zJj7/MyY+/zMmPv8=",
          "clothMask": "XT8I//////////////////////////////////////////9ePwr/////////////////////////////////////////////////////Xz8K/////////////////////////////////////////////////////2A/Cv////////////////////////////////////////////////////9hPwr/////////////////////////////////////////////////////Yj8K/////////////////////////////////////////////////////2M/Cv////////////////////////////////////////////////////9kPwr/////////////////////////////////////////////////////ZT8K/////////////////////////////////////////////////////2Y/Cv////////////////////////////////////////////////////9nPwr/////////////////////////////////////////////////////aD8I//////////////////////////////////////////9oSAH/////aT8I//////////////////////////////////////////9qRgH/////",
          "skinMask": ""
        }
      ]
    },
    "PL": {
      "layers": [
        {
          "slot": "hair",
          "pixels": "KUoCGi8X/xovF/8qSgYaLxf/TG02/xovF/8aLxf/Gi8X/xovF/8rSggaLxf/TG02/0xtNv9MbTb/TG02/0xtNv8aLxf/Gi8X/yxKCBovF/9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv8aLxf/LUoIGi8X/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/xovF/8uSggaLxf/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/Gi8X/y9KCBovF/9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv8aLxf/MEoJGi8X/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv8aLxf/MUoJGi8X/0xtNv+qwHj/TG02/0xtNv9MbTb/TG02/0xtNv8aLxf/MkoJGi8X/0xtNv+qwHj/qsB4/0xtNv9MbTb/TG02/0xtNv8aLxf/M0oJGi8X/0xtNv+qwHj/qsB4/0xtNv9MbTb/TG02/0xtNv8aLxf/NEoJGi8X/0xtNv+qwHj/qsB4/0xtNv9MbTb/LEgf/0xtNv8aLxf/NUoJGi8X/0xtNv+qwHj/qsB4/0xtNv9MbTb/LEgf/0xtNv8aLxf/NkoJGi8X/0xtNv+qwHj/qsB4/0xtNv9MbTb/LEgf/0xtNv8aLxf/N0oJGi8X/0xtNv+qwHj/qsB4/0xtNv8sSB//LEgf/0xtNv8aLxf/OEoJGi8X/0xtNv+qwHj/qsB4/0xtNv8sSB//LEgf/0xtNv8aLxf/OUoKGi8X/0xtNv+qwHj/qsB4/0xtNv8sSB//LEgf/0xtNv9MbTb/Gi8X/zpKChovF/9MbTb/qsB4/6rAeP9MbTb/LEgf/yxIH/9MbTb/TG02/xovF/87SwkaLxf/qsB4/6rAeP9MbTb/LEgf/yxIH/8sSB//TG02/xovF/88SwkaLxf/qsB4/6rAeP9MbTb/LEgf/yxIH/8sSB//TG02/xovF/89SwkaLxf/qsB4/6rAeP9MbTb/LEgf/yxIH/8sSB//TG02/xovF/8+SwkaLxf/qsB4/6rAeP9MbTb/LEgf/yxIH/8sSB//TG02/xovF/8/SwkaLxf/qsB4/6rAeP9MbTb/LEgf/yxIH/8sSB//TG02/xovF/9ASwkaLxf/qsB4/6rAeP+qwHj/LEgf/yxIH/8sSB//TG02/xovF/9BSwkaLxf/qsB4/6rAeP+qwHj/LEgf/yxIH/8sSB//TG02/xovF/9CSwkaLxf/qsB4/6rAeP+qwHj/LEgf/yxIH/9MbTb/TG02/xovF/9DSwkaLxf/qsB4/6rAeP+qwHj/LEgf/yxIH/9MbTb/TG02/xovF/9ESwkaLxf/qsB4/6rAeP+qwHj/LEgf/yxIH/9MbTb/TG02/xovF/9FSwgaLxf/qsB4/6rAeP+qwHj/LEgf/yxIH/9MbTb/Gi8X/0ZLCBovF/+qwHj/qsB4/6rAeP8sSB//LEgf/0xtNv8aLxf/R0sIGi8X/6rAeP+qwHj/qsB4/yxIH/8sSB//TG02/xovF/9ISwgaLxf/qsB4/6rAeP+qwHj/LEgf/yxIH/9MbTb/Gi8X/0lLCBovF/+qwHj/qsB4/6rAeP8sSB//LEgf/0xtNv8aLxf/SksIGi8X/6rAeP+qwHj/qsB4/yxIH/8sSB//TG02/xovF/9LSwgaLxf/qsB4/6rAeP+qwHj/LEgf/0xtNv9MbTb/Gi8X/0xLCBovF/+qwHj/qsB4/6rAeP8sSB//TG02/0xtNv8aLxf/TUoJGi8X/6rAeP+qwHj/qsB4/6rAeP8sSB//TG02/0xtNv8aLxf/TkoKGi8X/6rAeP+qwHj/qsB4/yxIH/8sSB//TG02/0xtNv9MbTb/Gi8X/09KChovF/+qwHj/qsB4/6rAeP8sSB//LEgf/0xtNv9MbTb/TG02/xovF/9QSQsaLxf/TG02/6rAeP+qwHj/qsB4/yxIH/8sSB//LEgf/0xtNv9MbTb/Gi8X/1FJDBovF/9MbTb/TG02/6rAeP8sSB//LEgf/yxIH/8sSB//TG02/0xtNv9MbTb/Gi8X/1JJDBovF/9MbTb/TG02/6rAeP8sSB//LEgf/yxIH/8sSB//TG02/0xtNv9MbTb/Gi8X/1NIDhovF/9MbTb/TG02/0xtNv+qwHj/LEgf/yxIH/8sSB//LEgf/yxIH/9MbTb/TG02/0xtNv8aLxf/VEgOGi8X/0xtNv9MbTb/TG02/0xtNv9MbTb/LEgf/yxIH/8sSB//LEgf/0xtNv9MbTb/TG02/xovF/9VSA4aLxf/TG02/0xtNv9MbTb/TG02/0xtNv8sSB//LEgf/yxIH/8sSB//TG02/0xtNv9MbTb/Gi8X/1ZHEBovF/9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv8sSB//LEgf/yxIH/8sSB//LEgf/0xtNv9MbTb/TG02/xovF/9XRxAaLxf/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/yxIH/8sSB//LEgf/yxIH/9MbTb/TG02/0xtNv8aLxf/WEcQGi8X/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv8sSB//LEgf/yxIH/8sSB//TG02/0xtNv9MbTb/Gi8X/1lIDhovF/9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/LEgf/yxIH/8sSB//LEgf/0xtNv8aLxf/WkgOGi8X/0xtNv8aLxf/Gi8X/0xtNv9MbTb/TG02/0xtNv8sSB//LEgf/yxIH/9MbTb/TG02/xovF/9bSAIaLxf/Gi8X/1tMChovF/9MbTb/TG02/0xtNv8sSB//LEgf/0xtNv9MbTb/TG02/xovF/9cSQEaLxf/XE0JGi8X/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv8aLxf/XU4HGi8X/xovF/8aLxf/Gi8X/0xtNv9MbTb/Gi8X/15SAxovF/8aLxf/Gi8X/w=="
        },
        {
          "slot": "skin",
          "pixels": "PjsMh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/PzsMh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+HZVj/QDsMh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+HZVj/QTsMh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+HZVj/QjsMh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+HZVj/QzsMh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+HZVj/RDoOh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/4dlWP9FOg6HZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/h2VY/0Y6DodlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf+HZVj/RzoOh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/4dlWP9IOg6HZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/h2VY/0k6DodlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/"
        },
        {
          "slot": "cloth",
          "pixels": "Qz8GUWs7/1FrO/9Razv/UWs7/1FrO/9Razv/RDoNUWs7/1FrO/9Razv/UWs7/1FrO//J0aH/ydGh/8nRof/J0aH/ydGh/8nRof9Razv/UWs7/0U5EFFrO//J0aH/ydGh//3x1v/98db/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/UWs7/1FrO/9GORFRazv//fHW//3x1v/98db//fHW/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/UWs7/0c4ElFrO//J0aH//fHW//3x1v/98db//fHW/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/5Sibf/J0aH/UWs7/0g3FFFrO//J0aH/ydGh//3x1v/98db//fHW//3x1v/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof+Uom3/lKJt/8nRof9Razv/STcUUWs7/8nRof/J0aH//fHW//3x1v/98db//fHW//DEZf/wxGX/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/5Sibf+Uom3/lKJt/1FrO/9KNhVRazv/ydGh/8nRof/J0aH//fHW//3x1v/98db//fHW//DEZf/wxGX/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/lKJt/5Sibf+Uom3/lKJt/1FrO/9LNhZRazv/ydGh/8nRof/J0aH//fHW//3x1v/98db//fHW//DEZf/wxGX/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/lKJt/5Sibf+Uom3/lKJt/5Sibf9Razv/TDYWUWs7/8nRof/J0aH/ydGh//3x1v/98db//fHW//3x1v/wxGX/8MRl/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/5Sibf+Uom3/lKJt/5Sibf+Uom3/UWs7/002FlFrO//J0aH/ydGh/8nRof/98db//fHW//3x1v/J0aH/8MRl//DEZf/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof+Uom3/lKJt/5Sibf+Uom3/lKJt/1FrO/9ONhdRazv/ydGh/8nRof/J0aH//fHW//3x1v/98db/ydGh//DEZf/wxGX/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/lKJt/5Sibf+Uom3/lKJt/5Sibf/J0aH/UWs7/082F1FrO//J0aH/ydGh//3x1v/98db//fHW//3x1v/J0aH/8MRl//DEZf/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof+Uom3/lKJt/5Sibf+Uom3/lKJt/8nRof9Razv/UDYXUWs7/8nRof/J0aH//fHW//3x1v/98db//fHW/8nRof/wxGX/8MRl/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/5Sibf+Uom3/lKJt/5Sibf+Uom3/ydGh/1FrO/9RNhdRazv/ydGh/8nRof/98db//fHW//3x1v/98db/ydGh//DEZf/wxGX/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/lKJt/5Sibf+Uom3/lKJt/5Sibf/J0aH/UWs7/1I2F1FrO//J0aH/ydGh//3x1v/98db//fHW//3x1v/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof+Uom3/lKJt/5Sibf+Uom3/lKJt/8nRof9Razv/UzYXUWs7/8nRof/J0aH//fHW//3x1v/98db//fHW/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/lKJt/5Sibf+Uom3/lKJt/5Sibf+Uom3/ydGh/1FrO/9UNhdWQCb/VkAm/1ZAJv9WQCb/VkAm/1ZAJv9WQCb/VkAm/1ZAJv9WQCb/VkAm/1ZAJv9WQCb/VkAm/1ZAJv9WQCb/VkAm/1ZAJv9WQCb/VkAm/5Sibf/J0aH/UWs7/1U2FlZAJv9WQCb/VkAm/1ZAJv9WQCb/VkAm/1ZAJv9WQCb/VkAm/1ZAJv9WQCb/VkAm/1ZAJv9WQCb/VkAm/1ZAJv9WQCb/VkAm/1ZAJv9WQCb/lKJt/1FrO/9WNhZRazv/UWs7/8nRof/J0aH//fHW//3x1v/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/lKJt/8nRof/J0aH/UWs7/5Sibf9Razv/VzYWUWs7/8nRof/98db//fHW//3x1v/98db/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/5Sibf+Uom3/lKJt/8nRof9Razv/UWs7/1g2FlFrO//J0aH//fHW//3x1v/98db/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/5Sibf+Uom3/lKJt/5Sibf+Uom3/UWs7/1FrO/9ZNRdRazv/ydGh//3x1v/98db//fHW//3x1v/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/lKJt/5Sibf+Uom3/lKJt/5Sibf/J0aH/UWs7/1o1F1FrO//J0aH//fHW//3x1v/98db//fHW/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof+Uom3/lKJt/5Sibf+Uom3/lKJt/5Sibf9Razv/WzUYUWs7/8nRof/98db//fHW//3x1v/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/5Sibf+Uom3/lKJt/5Sibf+Uom3/lKJt/8nRof9Razv/XDQaUWs7/8nRof/98db//fHW//3x1v/98db/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/lKJt/5Sibf+Uom3/lKJt/5Sibf+Uom3/ydGh/1FrO/9dNBpRazv/ydGh//3x1v/98db//fHW//3x1v/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof+Uom3/lKJt/5Sibf+Uom3/lKJt/5Sibf/J0aH/UWs7/14zHFFrO//J0aH/ydGh//3x1v/98db//fHW//3x1v/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/lKJt/5Sibf+Uom3/lKJt/5Sibf+Uom3/ydGh/1FrO/9fMxxRazv/ydGh//3x1v/98db//fHW//3x1v/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof+Uom3/lKJt/5Sibf+Uom3/lKJt/8nRof9Razv/YDIeUWs7/8nRof/J0aH//fHW//3x1v/98db//fHW/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/5Sibf+Uom3/lKJt/5Sibf+Uom3/lKJt/8nRof9Razv/YTIdUWs7/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof/J0aH/ydGh/8nRof+Uom3/lKJt/8nRof/J0aH/ydGh/1FrO/9iMxtRazv/ydGh//3x1v/98db//fHW//3x1v/98db//fHW//3x1v/98db//fHW//3x1v/98db//fHW//3x1v/98db//fHW//3x1v/98db//fHW//3x1v/98db//fHW//3x1v/98db//fHW/1FrO/9jNBlRazv/UWs7/1FrO/9Razv/UWs7/1FrO/9Razv/UWs7/1FrO/9Razv/UWs7/1FrO/9Razv/UWs7/1FrO/9Razv/UWs7/1FrO/9Razv/UWs7/1FrO/9Razv/UWs7/1FrO/9Razv/"
        },
        {
          "slot": "skin",
          "pixels": "U0YGh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/VEYGh2VY//zMtP/8zLT//My0//zMtP+HZVj/VUUHh2VY//zMtP//28f//9vH//zMtP/foY3/h2VY/1ZFCIdlWP/8zLT//9vH///bx//8zLT/36GN/9+hjf+HZVj/V0UIh2VY//zMtP//28f//9vH//zMtP/foY3/36GN/4dlWP9YRQiHZVj//My0//zMtP/8zLT//My0/9+hjf/foY3/h2VY/1lGB4dlWP/8zLT//My0//zMtP/foY3//My0/4dlWP9aRwWHZVj/h2VY//zMtP/8zLT/h2VY/1tJAodlWP+HZVj/"
        },
        {
          "slot": "cloth",
          "pixels": "R0UCUWs7/1FrO/9INwH98db/SEUEUWs7/8nRof9Razv/UWs7/0k4Af3x1v9JPgH98db/SUUFUWs7/8nRof/J0aH/ydGh/1FrO/9KOQH98db/SjwC/fHW//3x1v9KRQVRazv//fHW/8nRof/J0aH/UWs7/0s6Av3x1v/98db/S0QHUWs7/8nRof/98db//fHW/8nRof/J0aH/UWs7/0xEB1FrO//J0aH//fHW//3x1v/J0aH/lKJt/1FrO/9NRAhRazv/ydGh//3x1v/98db/ydGh/5Sibf/J0aH/UWs7/05ECFFrO//J0aH/ydGh//3x1v/98db/lKJt/5Sibf9Razv/T0QJUWs7/8nRof/J0aH//fHW//3x1v+Uom3/lKJt/5Sibf9Razv/UEQJUWs7/8nRof/J0aH//fHW//3x1v+Uom3/lKJt/5Sibf9Razv/UUUIUWs7/8nRof/J0aH/ydGh/5Sibf+Uom3/lKJt/1FrO/9SRQdRazv/ydGh/8nRof/J0aH/lKJt/5Sibf9Razv/U0UHUWs7/8nRof/J0aH/ydGh/5Sibf+Uom3/UWs7/1RGBlFrO/9Razv/UWs7/1FrO/9Razv/UWs7/1s6AZSibf9bRAGUom3/XDoBlKJt/1xFAZSibf9dOQGUom3/XUUBlKJt/145AZSibf9eRgGUom3/XzgBlKJt/19GAZSibf9gOAGUom3/YEcBlKJt/2E3AZSibf9hOwGUom3/YT8BlKJt/2FDAZSibf9hRwGUom3/YUsBlKJt/2I2A/3x1v/98db//fHW/2I6A/3x1v/98db//fHW/2I+A/3x1v/98db//fHW/2JCA/3x1v/98db//fHW/2JGA/3x1v/98db//fHW/2JKA/3x1v/98db//fHW/2M3Av3x1v/98db/YzsC/fHW//3x1v9jPwL98db//fHW/2NDAv3x1v/98db/Y0cC/fHW//3x1v9jSwL98db//fHW/w=="
        },
        {
          "slot": "skin",
          "pixels": "HUEDh2VY/4dlWP+HZVj/Hj0Jh2VY/4dlWP+HZVj/h2VY//zMtP/8zLT//My0/4dlWP+HZVj/HzkQh2VY/4dlWP+HZVj/h2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/4dlWP+HZVj/h2VY/yA2FYdlWP+HZVj/h2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj/h2VY/yE1F4dlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj/IjQZh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/h2VY/yMzGodlWP/8zLT//My0//zMtP/8zLT//9vH///bx///28f//9vH///bx///28f//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj/JDMbh2VY//zMtP/8zLT//My0///bx///28f//9vH///bx///28f//9vH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj/JTIch2VY//zMtP/8zLT//My0///bx///28f//9vH///bx///28f//9vH///bx//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/h2VY/yYxHodlWP/8zLT//My0//zMtP//28f//9vH///bx///28f//9vH///bx///28f//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/h2VY/ycxHodlWP/8zLT//My0///bx///28f//9vH///bx///28f//9vH///bx//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/8zLT/h2VY/ygwIIdlWP/8zLT//My0//zMtP//28f//9vH///bx///28f//9vH///bx///28f//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN//zMtP+HZVj/KTAgh2VY//zMtP/8zLT//My0///bx///28f//9vH///bx///28f//9vH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/4dlWP8qMCCHZVj//My0//zMtP/8zLT//9vH///bx///28f//9vH///bx//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/h2VY/yswIIdlWP/8zLT//My0//zMtP//28f//9vH///bx///28f//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf+HZVj/LDAgh2VY//zMtP/8zLT//My0///bx///28f//9vH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/4dlWP8tMCCHZVj//My0//zMtP/8zLT//9vH///bx//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/h2VY/y4wIIdlWP/8zLT//My0//zMtP//28f//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf+HZVj/LzAgh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+HZVj/h2VY/4dlWP8wMCCHZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj/h2VY//zMtP/8zLT/h2VY/zEwIYdlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/4dlWP/8zLT//My0//zMtP/8zLT/h2VY/zIwIYdlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/4dlWP/8zLT//My0/9+hjf/8zLT/h2VY/zMvIodlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj//My0//zMtP/foY3/36GN/4dlWP80LyKHZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/h2VY//zMtP/8zLT/36GN/9+hjf+HZVj/NTAgh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/h2VY//zMtP/foY3/36GN/4dlWP82MCCHZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj//My0/9+hjf/foY3/h2VY/zcwIIdlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/4dlWP/8zLT/36GN//zMtP+HZVj/ODAfh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/4dlWP/8zLT/h2VY/zkwH4dlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf/foY3/h2VY/4dlWP86MB6HZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf/foY3/36GN/4dlWP87MB6HZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/36GN/9+hjf/foY3//My0/4dlWP88MRyHZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf/foY3/36GN//zMtP+HZVj/PTIah2VY/4dlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf/foY3//My0/4dlWP8+NBeHZVj/h2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN//zMtP+HZVj/h2VY/z82E4dlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3//My0/4dlWP9ANxGHZVj/h2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/h2VY/0E5DodlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/"
        },
        {
          "slot": "fixed",
          "pixels": "LjoBKTsb/y86BVN0Pf9QcTv/VHk+/1NzPf9ScT7/MTgBMEIj/zI2CFBqN/8eFxH/GQ4L/xwQC/8bEAv/HxIN/xIMCP//9uP/MzYJGQ8M/x4QDv8eFhH/FCcP/xktFv/b4dz/NVA3/xwSDv9gSjv/NDYJHB8R/77Btv+3uK//GjMW/yI6Hv/8+/3/OU43/x01G/8cEg3/NS8B36GN/zU2CB8kFf//////+Pf3/xs0GP8ZMxf/ER8O/xs0GP8dNxr/NjYIJjYe///////09PP/NWMq/0ONNv8TJRD/SZE9/0GEN/83NgEoOh//NzgG/////1akQP9Qrjz/Npky/1K6P/9NrT3/ODgG/////x1FFv/G+4T/wfl6/7/5gP80dSz/OTME/aqx//2qsf/9qrH//aqx/zk6AzZkKv82Wyb/OWEr/zozBP2qsf/9qrH//aqx//2qsf89MQSsc1j/rHNY/6xzWP+sc1j/"
        },
        {
          "slot": "hair",
          "pixels": "GzsHGi8X/xovF/8aLxf/Gi8X/xovF/8aLxf/Gi8X/xw3ERovF/8aLxf/Gi8X/xovF/9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/Gi8X/xovF/8aLxf/Gi8X/xovF/8aLxf/HTUVGi8X/xovF/9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/xovF/8aLxf/HjQXGi8X/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/yxIH/8sSB//LEgf/yxIH/8sSB//LEgf/yxIH/9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/xovF/8fMxoaLxf/TG02/0xtNv9MbTb/TG02/0xtNv8sSB//LEgf/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv8aLxf/Gi8X/yAyHBovF/9MbTb/TG02/0xtNv9MbTb/LEgf/yxIH/+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/xovF/8hMR4aLxf/TG02/0xtNv9MbTb/TG02/yxIH/+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/xovF/8iMR4aLxf/TG02/0xtNv9MbTb/qsB4/6rAeP+qwHj/qsB4/6rAeP+qwHj/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/xovF/8jMR8aLxf/TG02/0xtNv+qwHj/qsB4/6rAeP+qwHj/qsB4/6rAeP9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/LEgf/0xtNv8aLxf/JDEgGi8X/0xtNv9MbTb/qsB4/6rAeP+qwHj/qsB4/6rAeP9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/Gi8X/xovF/9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/yxIH/9MbTb/TG02/xovF/8lMQ8aLxf/TG02/0xtNv+qwHj/qsB4/6rAeP+qwHj/TG02/0xtNv9MbTb/TG02/0xtNv8aLxf/Gi8X/xovF/8lQg8aLxf/Gi8X/xovF/9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/yxIH/8sSB//TG02/xovF/8mMQwaLxf/TG02/6rAeP+qwHj/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/Gi8X/xovF/8mRQ0aLxf/Gi8X/xovF/9MbTb/TG02/0xtNv9MbTb/TG02/yxIH/8sSB//TG02/0xtNv8aLxf/JzEKGi8X/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/Gi8X/ydIChovF/9MbTb/TG02/0xtNv9MbTb/LEgf/yxIH/8sSB//TG02/xovF/8oMQkaLxf/TG02/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/xovF/8oSQkaLxf/TG02/0xtNv9MbTb/LEgf/yxIH/8sSB//TG02/xovF/8pMQgaLxf/Gi8X/xovF/9MbTb/TG02/0xtNv9MbTb/Gi8X/ylJCRovF/9MbTb/TG02/0xtNv8sSB//LEgf/yxIH/9MbTb/Gi8X/yo0BBovF/8aLxf/Gi8X/xovF/8qSQkaLxf/TG02/0xtNv9MbTb/LEgf/yxIH/8sSB//TG02/xovF/8rSggaLxf/TG02/0xtNv8sSB//LEgf/yxIH/9MbTb/Gi8X/yxKCBovF/9MbTb/TG02/yxIH/8sSB//LEgf/0xtNv8aLxf/LUoIGi8X/0xtNv9MbTb/LEgf/yxIH/8sSB//TG02/xovF/8uSgkaLxf/TG02/0xtNv8sSB//LEgf/yxIH/9MbTb/TG02/xovF/8vSgkaLxf/TG02/0xtNv8sSB//LEgf/yxIH/9MbTb/TG02/xovF/8wSgkaLxf/TG02/0xtNv8sSB//LEgf/yxIH/9MbTb/TG02/xovF/8xSwgaLxf/TG02/yxIH/8sSB//LEgf/0xtNv9MbTb/Gi8X/zJLCBovF/9MbTb/LEgf/yxIH/8sSB//TG02/0xtNv8aLxf/M0sIGi8X/0xtNv8sSB//LEgf/yxIH/9MbTb/TG02/xovF/80SwgaLxf/TG02/yxIH/8sSB//LEgf/0xtNv9MbTb/Gi8X/zVLCBovF/9MbTb/LEgf/yxIH/8sSB//TG02/0xtNv8aLxf/NksIGi8X/0xtNv8sSB//LEgf/yxIH/9MbTb/TG02/xovF/83SwkaLxf/TG02/yxIH/+qwHj/LEgf/0xtNv9MbTb/TG02/xovF/84SwkaLxf/TG02/yxIH/+qwHj/LEgf/0xtNv9MbTb/TG02/xovF/85SwkaLxf/TG02/yxIH/+qwHj/LEgf/0xtNv9MbTb/TG02/xovF/86SgoaLxf/TG02/0xtNv8sSB//qsB4/yxIH/8sSB//TG02/0xtNv8aLxf/O0oKGi8X/0xtNv9MbTb/LEgf/6rAeP8sSB//LEgf/0xtNv9MbTb/Gi8X/zxKCxovF/9MbTb/TG02/yxIH/8sSB//qsB4/yxIH/9MbTb/TG02/0xtNv8aLxf/PUoLGi8X/0xtNv9MbTb/LEgf/yxIH/+qwHj/LEgf/0xtNv9MbTb/TG02/xovF/8+SgsaLxf/TG02/0xtNv8sSB//LEgf/6rAeP8sSB//TG02/0xtNv9MbTb/Gi8X/z9KCxovF/9MbTb/TG02/yxIH/8sSB//qsB4/yxIH/8sSB//TG02/0xtNv8aLxf/QEoLGi8X/0xtNv9MbTb/LEgf/yxIH/+qwHj/LEgf/yxIH/9MbTb/TG02/xovF/9BSgwaLxf/TG02/0xtNv9MbTb/LEgf/6rAeP8sSB//LEgf/0xtNv9MbTb/TG02/xovF/9CSgwaLxf/TG02/0xtNv9MbTb/LEgf/6rAeP8sSB//LEgf/0xtNv9MbTb/TG02/xovF/9DSgwaLxf/TG02/0xtNv9MbTb/LEgf/6rAeP8sSB//LEgf/yxIH/9MbTb/TG02/xovF/9ESgwaLxf/TG02/0xtNv9MbTb/LEgf/6rAeP8sSB//LEgf/yxIH/9MbTb/TG02/xovF/9FSgwaLxf/TG02/0xtNv9MbTb/LEgf/6rAeP8sSB//LEgf/yxIH/9MbTb/TG02/xovF/9GSgwaLxf/TG02/0xtNv9MbTb/qsB4/yxIH/8sSB//LEgf/yxIH/9MbTb/TG02/xovF/9HSgwaLxf/TG02/0xtNv9MbTb/qsB4/yxIH/8sSB//LEgf/yxIH/9MbTb/TG02/xovF/9ISgwaLxf/TG02/0xtNv9MbTb/qsB4/yxIH/8sSB//LEgf/yxIH/9MbTb/TG02/xovF/9JSgsaLxf/TG02/0xtNv9MbTb/qsB4/yxIH/8sSB//LEgf/yxIH/9MbTb/Gi8X/0pKCxovF/9MbTb/TG02/0xtNv+qwHj/LEgf/yxIH/8sSB//LEgf/0xtNv8aLxf/S0oLGi8X/0xtNv9MbTb/TG02/6rAeP8sSB//LEgf/yxIH/8sSB//TG02/xovF/9MSgsaLxf/TG02/0xtNv9MbTb/qsB4/yxIH/8sSB//LEgf/yxIH/9MbTb/Gi8X/01KCxovF/9MbTb/TG02/0xtNv8sSB//qsB4/yxIH/8sSB//LEgf/0xtNv8aLxf/TkoLGi8X/0xtNv9MbTb/TG02/yxIH/+qwHj/LEgf/yxIH/8sSB//TG02/xovF/9PSgsaLxf/TG02/0xtNv8sSB//LEgf/6rAeP8sSB//LEgf/0xtNv9MbTb/Gi8X/1BJDBovF/9MbTb/TG02/0xtNv8sSB//LEgf/6rAeP8sSB//LEgf/0xtNv9MbTb/Gi8X/1FJDRovF/9MbTb/TG02/0xtNv8sSB//LEgf/yxIH/+qwHj/LEgf/0xtNv9MbTb/TG02/xovF/9SSQ0aLxf/TG02/0xtNv9MbTb/LEgf/yxIH/8sSB//qsB4/yxIH/9MbTb/TG02/0xtNv8aLxf/U0gOGi8X/0xtNv9MbTb/TG02/0xtNv8sSB//LEgf/yxIH/+qwHj/LEgf/0xtNv9MbTb/TG02/xovF/9USA8aLxf/TG02/0xtNv9MbTb/TG02/yxIH/8sSB//LEgf/6rAeP8sSB//TG02/0xtNv9MbTb/TG02/xovF/9VSA8aLxf/TG02/0xtNv9MbTb/TG02/yxIH/8sSB//LEgf/6rAeP8sSB//LEgf/0xtNv9MbTb/TG02/xovF/9WRxEaLxf/TG02/0xtNv9MbTb/TG02/0xtNv8sSB//LEgf/6rAeP8sSB//LEgf/yxIH/9MbTb/TG02/0xtNv9MbTb/Gi8X/1dHERovF/9MbTb/TG02/0xtNv9MbTb/TG02/0xtNv8sSB//qsB4/yxIH/8sSB//LEgf/0xtNv9MbTb/TG02/0xtNv8aLxf/WEcRGi8X/0xtNv9MbTb/TG02/0xtNv9MbTb/TG02/yxIH/+qwHj/LEgf/yxIH/8sSB//LEgf/0xtNv9MbTb/TG02/xovF/9ZRxAaLxf/TG02/0xtNv9MbTb/TG02/xovF/9MbTb/TG02/yxIH/8sSB//LEgf/yxIH/8sSB//TG02/0xtNv8aLxf/WkgEGi8X/0xtNv9MbTb/Gi8X/1pNChovF/9MbTb/TG02/yxIH/8sSB//LEgf/yxIH/8sSB//TG02/xovF/9bSAMaLxf/TG02/xovF/9bTgkaLxf/TG02/yxIH/8sSB//LEgf/yxIH/9MbTb/TG02/xovF/9cSAIaLxf/Gi8X/1xOCBovF/9MbTb/TG02/yxIH/9MbTb/TG02/0xtNv8aLxf/XU8HGi8X/0xtNv9MbTb/TG02/xovF/8aLxf/Gi8X/15QAxovF/8aLxf/Gi8X/w=="
        },
        {
          "slot": "fixed",
          "pixels": "HjUBuIc2/x8xAbiHNv8fNAO4hzb/8MRl/7iHNv8gMAi4hzb/8MRl/7iHNv+4hzb/8MRl//DEZf/wxGX/uIc2/yEvDLiHNv/wxGX/8MRl///wpP//8KT/8MRl//DEZf/wxGX/8MRl/7iHNv+4hzb/uIc2/yIuDbiHNv/wxGX/8MRl///wpP//8KT///Ck///wpP/wxGX/8MRl//DEZf/wxGX/8MRl/7iHNv8jLg24hzb/8MRl//DEZf//8KT///Ck///wpP/wxGX/8MRl//DEZf/wxGX/8MRl//DEZf+4hzb/JC8NuIc2//DEZf/wxGX///Ck//DEZf+4hzb///Ck///wpP+4hzb/uIc2//DEZf/wxGX/uIc2/yUwDbiHNv/wxGX/8MRl//DEZf+4hzb///Ck///wpP+4hzb/uIc2/7iHNv+4hzb/8MRl/7iHNv8mMA24hzb/8MRl//DEZf/wxGX/uIc2/7iHNv+4hzb/uIc2/7iHNv+4hzb/uIc2//DEZf+4hzb/Jy8NuIc2//DEZf/wxGX/8MRl//DEZf+4hzb/uIc2/7iHNv+4hzb/uIc2/7iHNv/wxGX/uIc2/ygvDLiHNv+4hzb/uIc2/7iHNv/wxGX/8MRl//DEZf/wxGX/8MRl/7iHNv+4hzb/uIc2/ykzCLiHNv/wxGX/8MRl/7iHNv+4hzb/uIc2//DEZf+4hzb/KjMDuIc2//DEZf+4hzb/KjkCuIc2/7iHNv8rNAG4hzb/"
        }
      ],
      "legs": [
        {
          "pixels": "XT0Oh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP9ePQ6HZVj//9vH///bx//8zLT//My0/9+hjf+HZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/189DodlWP//28f//9vH//zMtP/8zLT/36GN/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/YD0Oh2VY///bx///28f//My0//zMtP/foY3/h2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9hPQ6HZVj//9vH///bx//8zLT//My0/9+hjf+HZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2I9DodlWP//28f//9vH//zMtP/8zLT/36GN/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/Yz0Oh2VY///bx///28f//My0//zMtP/foY3/h2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9kPQ6HZVj//9vH///bx//8zLT//My0/9+hjf+HZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2U9DodlWP//28f//9vH//zMtP/8zLT/36GN/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/Zj0Oh2VY///bx///28f//My0//zMtP/foY3/h2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9nPQ6HZVj//9vH///bx//8zLT//My0/9+hjf+HZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2g9DodlWP//28f//9vH//zMtP/8zLT/36GN/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/aT0Oh2VY///bx///28f//My0//zMtP/foY3/h2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9qOhE+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv+HZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2s5Ej4qIv+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/h2VY/2w4Ez4qIv+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP8+KiL/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP9YNij/glE8/z4qIv9tOBQ+KiL/glE8/6xzWP+sc1j/rHNY/6xzWP8+KiL/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/WDYo/1g2KP+CUTz/Pioi/244FD4qIv+CUTz/glE8/4JRPP+CUTz/glE8/z4qIv+CUTz/rHNY/6xzWP+sc1j/rHNY/4JRPP+CUTz/glE8/4JRPP9YNij/WDYo/1g2KP8+KiL/bzgUPioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8=",
          "clothMask": "",
          "skinMask": "XT0O//////////////////////////////////////////////////////////////////////////9ePQ7//////////////////////////////////////////////////////////////////////////189Dv//////////////////////////////////////////////////////////////////////////YD0O//////////////////////////////////////////////////////////////////////////9hPQ7//////////////////////////////////////////////////////////////////////////2I9Dv//////////////////////////////////////////////////////////////////////////Yz0O//////////////////////////////////////////////////////////////////////////9kPQ7//////////////////////////////////////////////////////////////////////////2U9Dv//////////////////////////////////////////////////////////////////////////Zj0O//////////////////////////////////////////////////////////////////////////9nPQ7//////////////////////////////////////////////////////////////////////////2g9Dv//////////////////////////////////////////////////////////////////////////aT0O//////////////////////////////////////////////////////////////////////////9qQwj//////////////////////////////////////////2tKAf////8="
        },
        {
          "pixels": "XUIIh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP9eOhCHZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/XzoQh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP+HZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2A6EIdlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/h2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9hOhCHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/YjoQh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP+HZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2M6EIdlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/h2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9kOhCHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/ZToQh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP+HZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2Y6EIdlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/h2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9nOhCHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/aDoQh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP+HZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2k3Ez4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv+HZVj/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/4dlWP9qNhQ+KiL/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP9YNij/glE8/z4qIv+CUTz/glE8/4JRPP+CUTz/glE8/1g2KP+CUTz/Pioi/2s1Fj4qIv+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP9YNij/WDYo/4JRPP8+KiL/glE8/4JRPP+CUTz/glE8/1g2KP9YNij/glE8/z4qIv9sNRY+KiL/glE8/6xzWP+sc1j/rHNY/6xzWP+CUTz/glE8/4JRPP+CUTz/WDYo/1g2KP9YNij/Pioi/4JRPP+CUTz/glE8/4JRPP9YNij/WDYo/1g2KP8+KiL/bTUWPioi/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/1g2KP9YNij/WDYo/z4qIv+CUTz/glE8/4JRPP+CUTz/WDYo/1g2KP9YNij/Pioi/241Fj4qIv+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP9YNij/WDYo/1g2KP8+KiL/glE8/4JRPP+CUTz/glE8/1g2KP9YNij/WDYo/z4qIv9vNRY+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/",
          "clothMask": "",
          "skinMask": "XUII//////////////////////////////////////////9eOhD/////////////////////////////////////////////////////////////////////////////////////XzoQ/////////////////////////////////////////////////////////////////////////////////////2A6EP////////////////////////////////////////////////////////////////////////////////////9hOhD/////////////////////////////////////////////////////////////////////////////////////YjoQ/////////////////////////////////////////////////////////////////////////////////////2M6EP////////////////////////////////////////////////////////////////////////////////////9kOhD/////////////////////////////////////////////////////////////////////////////////////ZToQ/////////////////////////////////////////////////////////////////////////////////////2Y6EP////////////////////////////////////////////////////////////////////////////////////9nOhD/////////////////////////////////////////////////////////////////////////////////////aDoQ/////////////////////////////////////////////////////////////////////////////////////2lBAf////9pSQH/////"
        },
        {
          "pixels": "XUAIh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP9eQAiHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/19ACIdlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/YEAJh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/YUAJh2VY/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/YkAJh2VY/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/Y0AJh2VY/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/ZEAJh2VY/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/ZUAJh2VY/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/ZkAJh2VY/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/Z0AJh2VY/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/aD4LPioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/4dlWP9pPQw+KiL/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP9YNij/glE8/z4qIv9qPA4+KiL/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/WDYo/1g2KP+CUTz/Pioi/2s8Dj4qIv+CUTz/rHNY/6xzWP+sc1j/rHNY/4JRPP+CUTz/glE8/4JRPP9YNij/WDYo/1g2KP8+KiL/bDsPPioi/z4qIv+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP9YNij/WDYo/1g2KP8+KiL/bTsPPioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/bjsOPioi/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/1g2KP9YNij/WDYo/z4qIv9vOw4+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/w==",
          "clothMask": "",
          "skinMask": "XUAI//////////////////////////////////////////9eQAj//////////////////////////////////////////19ACP//////////////////////////////////////////YEAJ////////////////////////////////////////////////YUAJ////////////////////////////////////////////////YkAJ////////////////////////////////////////////////Y0AJ////////////////////////////////////////////////ZEAJ////////////////////////////////////////////////ZUAJ////////////////////////////////////////////////ZkAJ////////////////////////////////////////////////Z0AJ////////////////////////////////////////////////aEgB/////w=="
        },
        {
          "pixels": "XTsIh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP9eOwiHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/15ECIdlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/XzsIh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9fRAiHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2A7CIdlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/YEQIh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9hOwiHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2FECIdlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/YjsIh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9iRAiHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2M7CIdlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/Y0QIh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9kOwiHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2RECIdlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/ZTsIh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9lRAiHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2Y7CIdlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/ZkQIh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9nOwiHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2dECIdlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/aDsIh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP9oRAiHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/2k7EYdlWP//28f//9vH//zMtP/8zLT/36GN/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv+HZVj/ajgUPioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP9YNij/glE8/z4qIv9rNxY+KiL/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/z4qIv+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP9YNij/WDYo/4JRPP8+KiL/bDYXPioi/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/Pioi/4JRPP+sc1j/rHNY/6xzWP+sc1j/glE8/4JRPP+CUTz/glE8/1g2KP9YNij/WDYo/z4qIv9tNhc+KiL/glE8/6xzWP+sc1j/rHNY/6xzWP+CUTz/glE8/4JRPP8+KiL/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/WDYo/1g2KP9YNij/Pioi/242Fz4qIv+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/z4qIv+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP9YNij/WDYo/1g2KP8+KiL/bzYXPioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8=",
          "clothMask": "",
          "skinMask": "XTsI//////////////////////////////////////////9eOwj//////////////////////////////////////////15ECP//////////////////////////////////////////XzsI//////////////////////////////////////////9fRAj//////////////////////////////////////////2A7CP//////////////////////////////////////////YEQI//////////////////////////////////////////9hOwj//////////////////////////////////////////2FECP//////////////////////////////////////////YjsI//////////////////////////////////////////9iRAj//////////////////////////////////////////2M7CP//////////////////////////////////////////Y0QI//////////////////////////////////////////9kOwj//////////////////////////////////////////2RECP//////////////////////////////////////////ZTsI//////////////////////////////////////////9lRAj//////////////////////////////////////////2Y7CP//////////////////////////////////////////ZkQI//////////////////////////////////////////9nOwj//////////////////////////////////////////2dECP//////////////////////////////////////////aDsI//////////////////////////////////////////9oRAj//////////////////////////////////////////2k7Bv///////////////////////////////2lLAf////8="
        },
        {
          "pixels": "XT8Ih2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP9ePwqHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/4dlWP+HZVj/Xz8Kh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP/foY3/h2VY/2A/CodlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/36GN/4dlWP9hPwqHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/9+hjf+HZVj/Yj8Kh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP/foY3/h2VY/2M/CodlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/36GN/4dlWP9kPwqHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/9+hjf+HZVj/ZT8Kh2VY///bx///28f//My0//zMtP/foY3/36GN/4dlWP/foY3/h2VY/2Y/CodlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/36GN/4dlWP9nPwqHZVj//9vH///bx//8zLT//My0/9+hjf/foY3/h2VY/9+hjf+HZVj/aD4LPioi/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/Pioi/4dlWP9pPQw+KiL/glE8/4dlWP//28f//9vH//zMtP/8zLT/36GN/9+hjf+HZVj/glE8/z4qIv9qPA4+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/h2VY/1g2KP+CUTz/Pioi/2s7Dz4qIv+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/1g2KP+CUTz/Pioi/1g2KP9YNij/Pioi/2w6ED4qIv+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP9YNij/WDYo/4JRPP8+KiL/WDYo/z4qIv9tOhA+KiL/glE8/6xzWP+sc1j/rHNY/6xzWP+CUTz/glE8/4JRPP+CUTz/WDYo/1g2KP9YNij/Pioi/1g2KP8+KiL/bjoQPioi/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/4JRPP+CUTz/glE8/1g2KP9YNij/WDYo/z4qIv9YNij/Pioi/286ED4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8+KiL/Pioi/z4qIv8=",
          "clothMask": "",
          "skinMask": "XT8I//////////////////////////////////////////9ePwr/////////////////////////////////////////////////////Xz8K/////////////////////////////////////////////////////2A/Cv////////////////////////////////////////////////////9hPwr/////////////////////////////////////////////////////Yj8K/////////////////////////////////////////////////////2M/Cv////////////////////////////////////////////////////9kPwr/////////////////////////////////////////////////////ZT8K/////////////////////////////////////////////////////2Y/Cv////////////////////////////////////////////////////9nPwr/////////////////////////////////////////////////////aD8I//////////////////////////////////////////9oSAH/////aT8I//////////////////////////////////////////9qRgH/////"
        }
      ]
    },
    "ME": {
      "layers": [
        {
          "slot": "hair",
          "pixels": ""
        },
        {
          "slot": "skin",
          "pixels": "PjsMh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/PzsMh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+HZVj/QDsMh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+HZVj/QTsMh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+HZVj/QjsMh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+HZVj/QzsMh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+HZVj/RDoOh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/4dlWP9FOg6HZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/h2VY/0Y6DodlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf+HZVj/RzoOh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/4dlWP9IOg6HZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/h2VY/0k6DodlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/"
        },
        {
          "slot": "cloth",
          "pixels": "Qz8GTFR+/0xUfv9MVH7/TFR+/0xUfv9MVH7/RDoNTFR+/0xUfv9MVH7/TFR+/0xUfv+ttdv/rbXb/6212/+ttdv/rbXb/6212/9MVH7/TFR+/0U5EExUfv+ttdv/TFR+/8bO8P/GzvD/rbXb/6212/+ttdv/rbXb/0xUfv+ttdv/rbXb/6212/+ttdv/TFR+/0xUfv9GORFMVH7/xs7w/8bO8P9MVH7/xs7w/6212/+ttdv/rbXb/0xUfv+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/TFR+/0c4EkxUfv+ttdv/xs7w/8bO8P/GzvD/TFR+/6212/+ttdv/TFR+/6212/+ttdv/rbXb/6212/+ttdv/rbXb/3iFtv+ttdv/TFR+/0g3FExUfv+ttdv/rbXb/8bO8P/GzvD/xs7w/0xUfv+ttdv/TFR+/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/94hbb/eIW2/6212/9MVH7/STcUTFR+/6212/+ttdv/xs7w/8bO8P/GzvD/xs7w/0xUfv+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/3iFtv94hbb/eIW2/0xUfv9KNhVMVH7/rbXb/6212/+ttdv/xs7w/8bO8P/GzvD/xs7w/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/eIW2/3iFtv94hbb/eIW2/0xUfv9LNhZMVH7/rbXb/6212/+ttdv/xs7w/8bO8P/GzvD/xs7w/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/eIW2/3iFtv94hbb/eIW2/3iFtv9MVH7/TDYWTFR+/6212/+ttdv/rbXb/8bO8P/GzvD/xs7w/8bO8P+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/3iFtv94hbb/eIW2/3iFtv94hbb/TFR+/002FkxUfv+ttdv/rbXb/6212//GzvD/xs7w/8bO8P+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/94hbb/eIW2/3iFtv94hbb/eIW2/0xUfv9ONhdMVH7/rbXb/6212/+ttdv/eIW2/3iFtv94hbb/eIW2/3iFtv94hbb/rbXb/6212/+ttdv/rbXb/6212/+ttdv/eIW2/3iFtv94hbb/eIW2/3iFtv+ttdv/TFR+/082F0xUfv+ttdv/rbXb/8bO8P94hbb/xs7w/8bO8P/GzvD/xs7w/3iFtv+ttdv/rbXb/6212/+ttdv/rbXb/6212/94hbb/eIW2/3iFtv94hbb/eIW2/6212/9MVH7/UDYXTFR+/6212/+ttdv/xs7w/3iFtv94hbb/eIW2/3iFtv94hbb/eIW2/6212/+ttdv/rbXb/6212/+ttdv/rbXb/3iFtv94hbb/eIW2/3iFtv94hbb/rbXb/0xUfv9RNhdMVH7/rbXb/6212//GzvD/eIW2/3iFtv94hbb/eIW2/3iFtv94hbb/rbXb/6212/+ttdv/rbXb/6212/+ttdv/eIW2/3iFtv94hbb/eIW2/3iFtv+ttdv/TFR+/1I2F0xUfv+ttdv/rbXb/8bO8P/GzvD/xs7w/8bO8P+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/94hbb/eIW2/3iFtv94hbb/eIW2/6212/9MVH7/UzYXTFR+/6212/+ttdv/xs7w/8bO8P/GzvD/xs7w/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/eIW2/3iFtv94hbb/eIW2/3iFtv94hbb/rbXb/0xUfv9UNhdMVH7/rbXb/6212//GzvD/xs7w/8bO8P/GzvD/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/94hbb/eIW2/3iFtv94hbb/eIW2/3iFtv+ttdv/TFR+/1U2FkxUfv+ttdv/rbXb/8bO8P/GzvD/xs7w/8bO8P+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/3iFtv94hbb/eIW2/3iFtv94hbb/eIW2/0xUfv9WNhZMVH7/rbXb/6212//GzvD/xs7w/8bO8P+ttdv/rbXb/6212/+ttdv/rbXb/6212/+ttdv/rbXb/6212/94hbb/eIW2/3iFtv94hbb/eIW2/3iFtv9MVH7/VzYWTFR+/xcYJ/8XGCf/Fxgn/xcYJ//sr0n/7K9J/+yvSf8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/TFR+/1g3FRcYJ/8XGCf/Fxgn/xcYJ//sr0n/7K9J/+yvSf8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/TFR+/1k3FRcYJ/8XGCf/Fxgn/xcYJ//sr0n/7K9J/+yvSf8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/TFR+/1o3FRcYJ/83PWv/O0Bu/ztAbv87QG7/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/KS1S/xcYJ/+ttdv/TFR+/1s3FBcYJ/83PWv/O0Bu/ztAbv87QG7/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/KS1S/yktUv8XGCf/XDcUFxgn/zc9a/87QG7/O0Bu/ztAbv83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/xcYJ/9dNhUXGCf/Nz1r/ztAbv87QG7/O0Bu/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/xcYJ/9eNhYXGCf/Nz1r/ztAbv87QG7/O0Bu/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/KS1S/yktUv8XGCf/XzYWFxgn/zc9a/87QG7/O0Bu/ztAbv83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8pLVL/Fxgn/2A2FxcYJ/87QG7/O0Bu/ztAbv83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/zc9a/8XGCf/YTYXFxgn/ztAbv87QG7/O0Bu/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8pLVL/KS1S/xcYJ/9iNRgXGCf/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8pLVL/KS1S/xcYJ/9jNRkXGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/"
        },
        {
          "slot": "skin",
          "pixels": "U0YGh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/VEYGh2VY//zMtP/8zLT//My0//zMtP+HZVj/VUUHh2VY//zMtP/+2MP//tjD//zMtP/foY3/h2VY/1ZFCIdlWP/8zLT//tjD//7Yw//8zLT/36GN/9+hjf+HZVj/V0UIh2VY//zMtP/+2MP//tjD//zMtP/foY3/36GN/4dlWP9YRQiHZVj//My0//zMtP/8zLT//My0/9+hjf/foY3/h2VY/1lGB4dlWP/8zLT//My0//zMtP/foY3//My0/4dlWP9aRwWHZVj/h2VY//zMtP/8zLT/h2VY/1tJAodlWP+HZVj/"
        },
        {
          "slot": "cloth",
          "pixels": "R0UCTFR+/0xUfv9IRQRMVH7/rbXb/0xUfv9MVH7/SUUFTFR+/6212/+ttdv/rbXb/0xUfv9KRQVMVH7/xs7w/6212/+ttdv/TFR+/0tEB0xUfv+ttdv/xs7w/8bO8P+ttdv/rbXb/0xUfv9MRAdMVH7/rbXb/8bO8P/GzvD/rbXb/3iFtv9MVH7/TUQITFR+/6212//GzvD/xs7w/6212/94hbb/rbXb/0xUfv9ORAhMVH7/rbXb/6212//GzvD/xs7w/8bO8P94hbb/TFR+/09ECUxUfv+ttdv/rbXb/8bO8P/GzvD/eIW2/8bO8P94hbb/TFR+/1BECUxUfv+ttdv/rbXb/8bO8P/GzvD/eIW2/8bO8P94hbb/TFR+/1FFCExUfv+ttdv/rbXb/6212/94hbb/eIW2/8bO8P9MVH7/UkUHTFR+/6212/+ttdv/rbXb/3iFtv94hbb/TFR+/1NFB0xUfv+ttdv/rbXb/6212/94hbb/eIW2/0xUfv9URgZMVH7/TFR+/0xUfv9MVH7/TFR+/0xUfv9bPgEpLVL/W0UBKS1S/1w+ASktUv9cRQEpLVL/XT0BKS1S/11GASktUv9ePQEpLVL/XkYBKS1S/189ASktUv9fRwEpLVL/YD0BKS1S/2BHASktUv9hPAEpLVL/YUcBKS1S/2I8ASktUv9iSAEpLVL/Y0gBKS1S/w=="
        },
        {
          "slot": "skin",
          "pixels": "HUEDh2VY/4dlWP+HZVj/Hj0Jh2VY/4dlWP+HZVj/h2VY//zMtP/8zLT//My0/4dlWP+HZVj/HzkQh2VY/4dlWP+HZVj/h2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/4dlWP+HZVj/h2VY/yA2FYdlWP+HZVj/h2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj/h2VY/yE1F4dlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj/IjQZh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/h2VY/yMzGodlWP/8zLT//My0//zMtP/8zLT//tjD//7Yw//+2MP//tjD//7Yw//+2MP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj/JDMbh2VY//zMtP/8zLT//My0//7Yw//+2MP//tjD//7Yw//+2MP//tjD//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj/JTIch2VY//zMtP/8zLT//My0//7Yw//+2MP//tjD//7Yw//+2MP//tjD//7Yw//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/h2VY/yYxHodlWP/8zLT//My0//zMtP/+2MP//tjD//7Yw//+2MP//tjD//7Yw//+2MP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/h2VY/ycxHodlWP/8zLT//My0//7Yw//+2MP//tjD//7Yw//+2MP//tjD//7Yw//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/8zLT/h2VY/ygwIIdlWP/8zLT//My0//zMtP/+2MP//tjD//7Yw//+2MP//tjD//7Yw//+2MP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN//zMtP+HZVj/KTAgh2VY//zMtP/8zLT//My0//7Yw//+2MP//tjD//7Yw//+2MP//tjD//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/4dlWP8qMCCHZVj//My0//zMtP/8zLT//tjD//7Yw//+2MP//tjD//7Yw//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/h2VY/yswIIdlWP/8zLT//My0//zMtP/+2MP//tjD//7Yw//+2MP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf+HZVj/LDAgh2VY//zMtP/8zLT//My0//7Yw//+2MP//tjD//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/4dlWP8tMCCHZVj//My0//zMtP/8zLT//tjD//7Yw//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/h2VY/y4wIIdlWP/8zLT//My0//zMtP/+2MP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf+HZVj/LzAgh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+HZVj/h2VY/4dlWP8wMCCHZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj/h2VY//zMtP/8zLT/h2VY/zEwIYdlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/4dlWP/8zLT//My0//zMtP/8zLT/h2VY/zIwIYdlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/4dlWP/8zLT//My0/9+hjf/8zLT/h2VY/zMvIodlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj//My0//zMtP/foY3/36GN/4dlWP80LyKHZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/h2VY//zMtP/8zLT/36GN/9+hjf+HZVj/NTAgh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/h2VY//zMtP/foY3/36GN/4dlWP82MCCHZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+HZVj//My0/9+hjf/foY3/h2VY/zcwIIdlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/4dlWP/8zLT/36GN//zMtP+HZVj/ODAfh2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/4dlWP/8zLT/h2VY/zkwH4dlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf/foY3/h2VY/4dlWP86MB6HZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf/foY3/36GN/4dlWP87MB6HZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/36GN/9+hjf/foY3//My0/4dlWP88MRyHZVj//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf/foY3/36GN//zMtP+HZVj/PTIah2VY/4dlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf/foY3//My0/4dlWP8+NBeHZVj/h2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN//zMtP+HZVj/h2VY/z82E4dlWP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3//My0/4dlWP9ANxGHZVj/h2VY//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/h2VY/0E5DodlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/"
        },
        {
          "slot": "fixed",
          "pixels": "LDUDHjWH/x41h/84VqH/LTcDHjWH/x41h/8eNYf/LjoCHjWH/zhWof8vPAIeNYf/HjWH/zA0ByAhO/8gITv/ICE7/yAhO/8gITv/ICE7/yAhO/8xNAogITv/ICE7/yAhO/8gITv/ICE7/yAhO/8gITv/ICE7/yAhO/8gITv/MjQKICE7/yAhO/8gITv/GkKr/xpCq//8+////Pv//yAhO/8gITv/ICE7/zM0C//07f//9O3/ICE7/xpCq/8aQqv//Pv///z7//8aQqv/GkKr/yAhO/8gITv/NDQK//Tt///07f8gITv/GkKr/xpCq/8nmef/GkKr/xpCq/8aQqv///Tt/zUvAd+hjf81NQj/9O3/ICE7/xpCq/8nmef/J5nn/yeZ5/8nmef/GkKr/zY1CP/07f//9O3/GkKr/2nH9f8nmef/acf1/yeZ5///9O3/NzcG//Tt/xpCq/8aQqv/J5nn/xpCq///9O3/OTMG/6m6//+puv//qbr//6m6//+puv//qbr/OjME/6m6//+puv//qbr//6m6/z0xBLtoXP+7aFz/u2hc/7toXP8="
        },
        {
          "slot": "hair",
          "pixels": "GTkOHR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8dHiz/HR4s/x0eLP8aNxIdHiz/HR4s/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/HR4s/x0eLP8bNBcdHiz/HR4s/x0eLP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8dHiz/HR4s/xwyGx0eLP8dHiz/Nz1r/zc9a/83PWv/Nz1r/zc9a/9IToD/SE6A/0hOgP9IToD/SE6A/0hOgP9IToD/SE6A/0hOgP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8dHiz/HR4s/x0xHR0eLP83PWv/Nz1r/zc9a/83PWv/SE6A/0hOgP9IToD/SE6A/0hOgP9IToD/SE6A/0hOgP9IToD/SE6A/0hOgP9IToD/SE6A/0hOgP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8dHiz/HjEeHR4s/zc9a/83PWv/SE6A/0hOgP9IToD/SE6A/0hOgP9IToD/SE6A/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8dHiz/HzEeHR4s/zc9a/83PWv/SE6A/0hOgP9IToD/SE6A/0hOgP8pLVL/KS1S/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8dHiz/IDEfHR4s/zc9a/83PWv/Nz1r/zc9a/9IToD/KS1S/yktUv83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/zc9a/83PWv/HR4s/yExHx0eLP83PWv/Nz1r/zc9a/83PWv/KS1S/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv83PWv/Nz1r/x0eLP8iMCEdHiz/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/HR4s/x0eLP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv83PWv/Nz1r/x0eLP8jMBAdHiz/Nz1r/zc9a/83PWv/Nz1r/x0eLP8dHiz/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8dHiz/I0IPHR4s/x0eLP8dHiz/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/KS1S/zc9a/8dHiz/JDAFHR4s/zc9a/83PWv/Nz1r/x0eLP8kNwgdHiz/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/HR4s/yRFDB0eLP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv83PWv/HR4s/yUwBB0eLP83PWv/Nz1r/x0eLP8lNwgdHiz/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/HR4s/yVGCx0eLP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/zc9a/8dHiz/JjAEHR4s/zc9a/83PWv/HR4s/yY4Bx0eLP83PWv/Nz1r/zc9a/83PWv/Nz1r/x0eLP8mRwodHiz/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/zc9a/8dHiz/JzECHR4s/x0eLP8nOQUdHiz/Nz1r/zc9a/83PWv/HR4s/ydICR0eLP83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv83PWv/HR4s/yg6BB0eLP83PWv/Nz1r/x0eLP8oSQgdHiz/Nz1r/zc9a/83PWv/KS1S/yktUv83PWv/HR4s/yk7Ax0eLP83PWv/HR4s/ylKBx0eLP83PWv/Nz1r/yktUv83PWv/Nz1r/x0eLP8qPAEdHiz/KksGHR4s/zc9a/8pLVL/KS1S/zc9a/8dHiz/K0sGHR4s/zc9a/8pLVL/KS1S/zc9a/8dHiz/LEsGHR4s/zc9a/8pLVL/KS1S/zc9a/8dHiz/LUsGHR4s/zc9a/8pLVL/KS1S/zc9a/8dHiz/LksGHR4s/zc9a/8pLVL/KS1S/zc9a/8dHiz/L0sGHR4s/zc9a/8pLVL/KS1S/zc9a/8dHiz/MEsGHR4s/yktUv8pLVL/KS1S/zc9a/8dHiz/MUoHHR4s/zc9a/8pLVL/KS1S/yktUv83PWv/HR4s/zJKCB0eLP83PWv/KS1S/yktUv8pLVL/Nz1r/zc9a/8dHiz/M0oIHR4s/zc9a/8pLVL/KS1S/yktUv83PWv/Nz1r/x0eLP80SggdHiz/Nz1r/yktUv8pLVL/KS1S/yktUv83PWv/HR4s/zVKCB0eLP83PWv/KS1S/yktUv8pLVL/KS1S/zc9a/8dHiz/NkoIHR4s/zc9a/8pLVL/KS1S/yktUv8pLVL/Nz1r/x0eLP83SgkdHiz/Nz1r/yktUv8pLVL/KS1S/yktUv83PWv/Nz1r/x0eLP84SgkdHiz/Nz1r/yktUv8pLVL/KS1S/yktUv8pLVL/Nz1r/x0eLP85SgkdHiz/Nz1r/zc9a/8pLVL/KS1S/yktUv8pLVL/Nz1r/x0eLP86SggdHiz/Nz1r/zc9a/8pLVL/KS1S/yktUv83PWv/HR4s/ztLBx0eLP83PWv/KS1S/yktUv83PWv/Nz1r/x0eLP88SwcdHiz/Nz1r/zc9a/83PWv/Nz1r/zc9a/8dHiz/PUsGHR4s/x0eLP8dHiz/Nz1r/zc9a/8dHiz/Pk4DHR4s/x0eLP8dHiz/"
        },
        {
          "slot": "fixed",
          "pixels": "DUICFxgn/xcYJ/8OPwcXGCf/Fxgn/xcYJ/83PWv/Nz1r/xcYJ/8XGCf/Dz0LFxgn/xcYJ/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Fxgn/xcYJ/8QPA4XGCf/Nz1r/zc9a/83PWv/Nz1r/0hNgP9ITYD/Nz1r/zc9a/83PWv/Nz1r/zc9a/8XGCf/Fxgn/xE6EhcYJ/8XGCf/Nz1r/zc9a/9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8XGCf/Fxgn/xI5FBcYJ/83PWv/Nz1r/zc9a/9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8XGCf/EzcXFxgn/xcYJ/83PWv/Nz1r/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/xcYJ/8UNhkXGCf/Nz1r/zc9a/83PWv/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/zc9a/8XGCf/FTUbFxgn/zc9a/83PWv/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/zc9a/8XGCf/FjMeFxgn/xcYJ/83PWv/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/KS1S/zc9a/8XGCf/FzIgFxgn/zc9a/83PWv/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8pLVL/Nz1r/xcYJ/8YMCMXGCf/Fxgn/zc9a/9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/yktUv83PWv/Fxgn/xkvJRcYJ/83PWv/Nz1r/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/Nz1r/xcYJ/8aLiYXGCf/Nz1r/zc9a/83PWv/Nz1r/0hNgP9ITYD/SE2A/0hNgP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/yktUv83PWv/Fxgn/xstJxcYJ/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/Fxgn/xwtKBcYJ/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv//89o///PaP//z2j/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/Nz1r/xcYJ/8dLiYXGCf/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv//89o///PaP//z2j/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/zc9a/83PWv/Fxgn/x4uJRcYJ/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a///z2j//89o///PaP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/Nz1r/zc9a/83PWv/Nz1r/xcYJ/8fLCYXGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ///z2j/7K9J///PaP8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/yArJhcYJ/83PWv/Nz1r/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8XGCf/ISonFxgn/zc9a/83PWv/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8XGCf/IiomFxgn/zc9a/9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP9ITYD/SE2A/0hNgP83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/xcYJ/8jKiYXGCf/Fxgn/xcYJ/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/KS1S/yktUv8pLVL/KS1S/yktUv8pLVL/Fxgn/yQtIxcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/Fxgn/xcYJ/8XGCf/"
        }
      ],
      "legs": [
        {
          "pixels": "XT0Oh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP9ePQ6HZVj//tjD//7Yw//8zLT//My0/9+hjf+HZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/189DodlWP/+2MP//tjD//zMtP/8zLT/36GN/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/YD0Oh2VY//7Yw//+2MP//My0//zMtP/foY3/h2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9hPQ6HZVj//tjD//7Yw//8zLT//My0/9+hjf+HZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2I9DodlWP/+2MP//tjD//zMtP/8zLT/36GN/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/Yz0Oh2VY//7Yw//+2MP//My0//zMtP/foY3/h2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9kPQ6HZVj//tjD//7Yw//8zLT//My0/9+hjf+HZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2U9DodlWP/+2MP//tjD//zMtP/8zLT/36GN/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/Zj0Oh2VY//7Yw//+2MP//My0//zMtP/foY3/h2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9nPQ6HZVj//tjD//7Yw//8zLT//My0/9+hjf+HZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2g9DodlWP/+2MP//tjD//zMtP/8zLT/36GN/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/aT0Oh2VY//7Yw//+2MP//My0//zMtP/foY3/h2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9qOhEjJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf+HZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2s5EiMnRf83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/h2VY/2w4EyMnRf83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8jJ0X/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/Nz1r/yMnRf9tOBQjJ0X/Nz1r/3d9qf93fan/d32p/3d9qf8jJ0X/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv83PWv/IydF/244FCMnRf83PWv/Nz1r/zc9a/83PWv/Nz1r/yMnRf83PWv/d32p/3d9qf93fan/d32p/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8jJ0X/bzgUIydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8=",
          "clothMask": "",
          "skinMask": "XT0O//////////////////////////////////////////////////////////////////////////9ePQ7//////////////////////////////////////////////////////////////////////////189Dv//////////////////////////////////////////////////////////////////////////YD0O//////////////////////////////////////////////////////////////////////////9hPQ7//////////////////////////////////////////////////////////////////////////2I9Dv//////////////////////////////////////////////////////////////////////////Yz0O//////////////////////////////////////////////////////////////////////////9kPQ7//////////////////////////////////////////////////////////////////////////2U9Dv//////////////////////////////////////////////////////////////////////////Zj0O//////////////////////////////////////////////////////////////////////////9nPQ7//////////////////////////////////////////////////////////////////////////2g9Dv//////////////////////////////////////////////////////////////////////////aT0O//////////////////////////////////////////////////////////////////////////9qQwj//////////////////////////////////////////2tKAf////8="
        },
        {
          "pixels": "XUIIh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP9eOhCHZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/XzoQh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP+HZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2A6EIdlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/h2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9hOhCHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/YjoQh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP+HZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2M6EIdlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/h2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9kOhCHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/ZToQh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP+HZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2Y6EIdlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/h2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9nOhCHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/aDoQh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP+HZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2k3EyMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf+HZVj/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/4dlWP9qNhQjJ0X/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/Nz1r/yMnRf83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv83PWv/IydF/2s1FiMnRf83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/zc9a/8jJ0X/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/Nz1r/yMnRf9sNRYjJ0X/Nz1r/3d9qf93fan/d32p/3d9qf83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/IydF/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8jJ0X/bTUWIydF/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/KS1S/yMnRf83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/IydF/241FiMnRf83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8jJ0X/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/KS1S/yMnRf9vNRYjJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/",
          "clothMask": "",
          "skinMask": "XUII//////////////////////////////////////////9eOhD/////////////////////////////////////////////////////////////////////////////////////XzoQ/////////////////////////////////////////////////////////////////////////////////////2A6EP////////////////////////////////////////////////////////////////////////////////////9hOhD/////////////////////////////////////////////////////////////////////////////////////YjoQ/////////////////////////////////////////////////////////////////////////////////////2M6EP////////////////////////////////////////////////////////////////////////////////////9kOhD/////////////////////////////////////////////////////////////////////////////////////ZToQ/////////////////////////////////////////////////////////////////////////////////////2Y6EP////////////////////////////////////////////////////////////////////////////////////9nOhD/////////////////////////////////////////////////////////////////////////////////////aDoQ/////////////////////////////////////////////////////////////////////////////////////2lBAf////9pSQH/////"
        },
        {
          "pixels": "XUAIh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP9eQAiHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/19ACIdlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/YEAJh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/YUAJh2VY/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/YkAJh2VY/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/Y0AJh2VY/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/ZEAJh2VY/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/ZUAJh2VY/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/ZkAJh2VY/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/Z0AJh2VY/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/aD4LIydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/4dlWP9pPQwjJ0X/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/Nz1r/yMnRf9qPA4jJ0X/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv83PWv/IydF/2s8DiMnRf83PWv/d32p/3d9qf93fan/d32p/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8jJ0X/bDsPIydF/yMnRf83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8jJ0X/bTsPIydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/bjsOIydF/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/KS1S/yMnRf9vOw4jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/w==",
          "clothMask": "",
          "skinMask": "XUAI//////////////////////////////////////////9eQAj//////////////////////////////////////////19ACP//////////////////////////////////////////YEAJ////////////////////////////////////////////////YUAJ////////////////////////////////////////////////YkAJ////////////////////////////////////////////////Y0AJ////////////////////////////////////////////////ZEAJ////////////////////////////////////////////////ZUAJ////////////////////////////////////////////////ZkAJ////////////////////////////////////////////////Z0AJ////////////////////////////////////////////////aEgB/////w=="
        },
        {
          "pixels": "XTsIh2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP9eOwiHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/15ECIdlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/XzsIh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9fRAiHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2A7CIdlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/YEQIh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9hOwiHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2FECIdlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/YjsIh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9iRAiHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2M7CIdlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/Y0QIh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9kOwiHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2RECIdlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/ZTsIh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9lRAiHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2Y7CIdlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/ZkQIh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9nOwiHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2dECIdlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/aDsIh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP9oRAiHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/2k7EYdlWP/+2MP//tjD//zMtP/8zLT/36GN/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf+HZVj/ajgUIydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/Nz1r/yMnRf9rNxYjJ0X/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yMnRf83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/zc9a/8jJ0X/bDYXIydF/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/IydF/zc9a/93fan/d32p/3d9qf93fan/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/KS1S/yMnRf9tNhcjJ0X/Nz1r/3d9qf93fan/d32p/3d9qf83PWv/Nz1r/zc9a/8jJ0X/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/IydF/242FyMnRf83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yMnRf83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/yktUv8jJ0X/bzYXIydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8=",
          "clothMask": "",
          "skinMask": "XTsI//////////////////////////////////////////9eOwj//////////////////////////////////////////15ECP//////////////////////////////////////////XzsI//////////////////////////////////////////9fRAj//////////////////////////////////////////2A7CP//////////////////////////////////////////YEQI//////////////////////////////////////////9hOwj//////////////////////////////////////////2FECP//////////////////////////////////////////YjsI//////////////////////////////////////////9iRAj//////////////////////////////////////////2M7CP//////////////////////////////////////////Y0QI//////////////////////////////////////////9kOwj//////////////////////////////////////////2RECP//////////////////////////////////////////ZTsI//////////////////////////////////////////9lRAj//////////////////////////////////////////2Y7CP//////////////////////////////////////////ZkQI//////////////////////////////////////////9nOwj//////////////////////////////////////////2dECP//////////////////////////////////////////aDsI//////////////////////////////////////////9oRAj//////////////////////////////////////////2k7Bv///////////////////////////////2lLAf////8="
        },
        {
          "pixels": "XT8Ih2VY/4dlWP+HZVj/h2VY/4dlWP+HZVj/h2VY/4dlWP9ePwqHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/4dlWP+HZVj/Xz8Kh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP/foY3/h2VY/2A/CodlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/36GN/4dlWP9hPwqHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/9+hjf+HZVj/Yj8Kh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP/foY3/h2VY/2M/CodlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/36GN/4dlWP9kPwqHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/9+hjf+HZVj/ZT8Kh2VY//7Yw//+2MP//My0//zMtP/foY3/36GN/4dlWP/foY3/h2VY/2Y/CodlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/36GN/4dlWP9nPwqHZVj//tjD//7Yw//8zLT//My0/9+hjf/foY3/h2VY/9+hjf+HZVj/aD4LIydF/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/IydF/4dlWP9pPQwjJ0X/Nz1r/4dlWP/+2MP//tjD//zMtP/8zLT/36GN/9+hjf+HZVj/Nz1r/yMnRf9qPA4jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/h2VY/yktUv83PWv/IydF/2s7DyMnRf83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv83PWv/IydF/yktUv8pLVL/IydF/2w6ECMnRf83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/8pLVL/KS1S/zc9a/8jJ0X/KS1S/yMnRf9tOhAjJ0X/Nz1r/3d9qf93fan/d32p/3d9qf83PWv/Nz1r/zc9a/83PWv/KS1S/yktUv8pLVL/IydF/yktUv8jJ0X/bjoQIydF/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/zc9a/83PWv/Nz1r/yktUv8pLVL/KS1S/yMnRf8pLVL/IydF/286ECMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8jJ0X/IydF/yMnRf8=",
          "clothMask": "",
          "skinMask": "XT8I//////////////////////////////////////////9ePwr/////////////////////////////////////////////////////Xz8K/////////////////////////////////////////////////////2A/Cv////////////////////////////////////////////////////9hPwr/////////////////////////////////////////////////////Yj8K/////////////////////////////////////////////////////2M/Cv////////////////////////////////////////////////////9kPwr/////////////////////////////////////////////////////ZT8K/////////////////////////////////////////////////////2Y/Cv////////////////////////////////////////////////////9nPwr/////////////////////////////////////////////////////aD8I//////////////////////////////////////////9oSAH/////aT8I//////////////////////////////////////////9qRgH/////"
        }
      ]
    },
    "SP": {
      "layers": [
        {
          "slot": "hair",
          "pixels": "N1ICMCEh/zAhIf84TwcwISH/MCEh/zAhIf+ldVj/pXVY/zAhIf8wISH/OU4KMCEh/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/MCEh/zpOCzAhIf+ldVj/pXVY/6V1WP+ldVj/wo9x/8KPcf+ldVj/pXVY/6V1WP8wISH/O04MMCEh/6V1WP+ldVj/wo9x/8KPcf/Cj3H/wo9x/8KPcf+ldVj/pXVY/6V1WP8wISH/PE4MMCEh/6V1WP+ldVj/wo9x/8KPcf/Cj3H/wo9x/8KPcf+LXkf/i15H/6V1WP8wISH/PU0OMCEh/6V1WP+ldVj/pXVY/8KPcf/Cj3H/wo9x/6V1WP+ldVj/i15H/4teR/+LXkf/pXVY/zAhIf8+TQ4wISH/pXVY/6V1WP+ldVj/wo9x/6V1WP+ldVj/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/MCEh/z9NDzAhIf+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/i15H/4teR/+LXkf/i15H/4teR/+ldVj/MCEh/0BNDzAhIf+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+LXkf/i15H/4teR/+LXkf/i15H/4teR/+ldVj/MCEh/0FNDzAhIf+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+LXkf/i15H/4teR/+LXkf/i15H/6V1WP+ldVj/MCEh/0JODTAhIf+ldVj/pXVY/6V1WP+ldVj/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/pXVY/zAhIf9DTg0wISH/pXVY/6V1WP+ldVj/pXVY/6V1WP+LXkf/i15H/4teR/+LXkf/i15H/6V1WP8wISH/RE8MMCEh/6V1WP+ldVj/pXVY/6V1WP+LXkf/i15H/4teR/+LXkf/pXVY/6V1WP8wISH/RVAKMCEh/6V1WP+ldVj/pXVY/4teR/+ldVj/pXVY/6V1WP8wISH/MCEh/0ZRBzAhIf8wISH/MCEh/6V1WP+ldVj/pXVY/zAhIf9HVAMwISH/MCEh/zAhIf8="
        },
        {
          "slot": "skin",
          "pixels": "PjsMkGJL/5BiS/+QYkv/kGJL/5BiS/+QYkv/kGJL/5BiS/+QYkv/kGJL/5BiS/+QYkv/PzsMkGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/26mK/9upiv+QYkv/QDsMkGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/26mK/9upiv+QYkv/QTsMkGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/26mK/9upiv+QYkv/QjsMkGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/26mK/9upiv+QYkv/QzsMkGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/26mK/9upiv+QYkv/RDoOkGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9upiv/bqYr/26mK/5BiS/9FOg6QYkv//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/26mK/9upiv/bqYr/kGJL/0Y6DpBiS//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/bqYr/26mK/9upiv+QYkv/RzoOkGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9upiv/bqYr/26mK/5BiS/9IOg6QYkv//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/26mK/9upiv/bqYr/kGJL/0k6DpBiS/+QYkv/kGJL/5BiS/+QYkv/kGJL/5BiS/+QYkv/kGJL/5BiS/+QYkv/kGJL/5BiS/+QYkv/"
        },
        {
          "slot": "cloth",
          "pixels": "Qz8GfHB9/3xwff98cH3/fHB9/3xwff98cH3/RDoNfHB9/3xwff98cH3/fHB9/3xwff/u6e//7unv/+7p7//u6e//7unv/+7p7/98cH3/fHB9/0U5EHxwff/u6e//7unv///5+///+fv/7unv/+7p7//u6e//7unv/+7p7//u6e//fHB9/+7p7/98cH3/fHB9/3xwff9GORF8cH3/fHB9/3xwff//+fv/jWpO/41qTv/u6e//7unv/+7p7/98cH3/fHB9/+7p7//u6e//7unv/3xwff/u6e//fHB9/0c4Enxwff98cH3/7unv/3xwff98cH3/jWpO/+LGnf+Nak7/jWpO/41qTv/u6e//7unv/+7p7//u6e//7unv/+7p7/98cH3/fHB9/0g3FHxwff98cH3/7unv/+7p7/98cH3/7unv/41qTv/ixp3/4sad/+LGnf+Nak7/7unv/+7p7//u6e//1MvX/+7p7//u6e//7unv/3xwff98cH3/STcUfHB9/3xwff//+fv/7unv/+7p7/98cH3/jWpO/+LGnf/ixp3/4sad/41qTv/u6e//7unv/+7p7//Uy9f/7unv/+7p7//u6e//fHB9/3xwff9KNhV8cH3/7unv/3xwff//+fv///n7/+7p7/98cH3/jWpO//bjvf/2473/4sad/41qTv/u6e//7unv/9TL1//u6e//7unv/+7p7//Uy9f/fHB9/3xwff9LNhZ8cH3/7unv/3xwff//+fv///n7///5+/98cH3/jWpO//bjvf/2473/4sad/41qTv/u6e//7unv/9TL1//u6e//7unv/9TL1//Uy9f/fHB9/9TL1/98cH3/TDYWfHB9/+7p7/98cH3///n7///5+///+fv/7unv/3xwff/2473/9uO9/+LGnf+Nak7/7unv/+7p7//Uy9f/7unv/+7p7//Uy9f/1MvX/9TL1/98cH3/fHB9/002Fnxwff/u6e//fHB9///5+///+fv///n7/+7p7/98cH3/9uO9//bjvf/ixp3/4sad/41qTv/Uy9f/7unv/+7p7//u6e//1MvX/9TL1//Uy9f/fHB9/3xwff9ONhd8cH3/fHB9///5+///+fv///n7///5+/98cH3/jWpO//bjvf/2473/4sad/+LGnf+Nak7/1MvX/+7p7//u6e//7unv/9TL1//Uy9f/1MvX/3xwff/u6e//fHB9/082F3xwff98cH3///n7///5+///+fv///n7/3xwff+Nak7/9uO9//bjvf/ixp3/4sad/41qTv/u6e//1MvX/+7p7//Uy9f/1MvX/9TL1//Uy9f/fHB9/+7p7/98cH3/UDYXfHB9/3xwff//+fv///n7///5+/98cH3/7unv/41qTv/2473/9uO9/+LGnf/ixp3/jWpO/+7p7//u6e//1MvX/9TL1//Uy9f/1MvX/9TL1/98cH3/7unv/3xwff9RNhd8cH3/fHB9///5+///+fv///n7/3xwff/u6e//jWpO//bjvf/2473/4sad/+LGnf+Nak7/7unv/+7p7//Uy9f/1MvX/9TL1//Uy9f/1MvX/3xwff/u6e//fHB9/1I2F3xwff98cH3///n7///5+///+fv/7unv/3xwff/u6e//jWpO//bjvf/2473/4sad/41qTv/u6e//7unv/+7p7//Uy9f/1MvX/9TL1//Uy9f/fHB9/+7p7/98cH3/UzYXfHB9/3xwff//+fv///n7///5+//u6e//fHB9/+7p7/+Nak7/9uO9//bjvf/ixp3/jWpO/+7p7//u6e//7unv/9TL1//Uy9f/1MvX/9TL1//Uy9f/fHB9/3xwff9UNhd8cH3/fHB9///5+///+fv///n7/+7p7//u6e//fHB9/41qTv/2473/9uO9/+LGnf+Nak7/7unv/+7p7//Uy9f/1MvX/9TL1//Uy9f/1MvX/9TL1/98cH3/fHB9/1U2Fnxwff/u6e////n7///5+///+fv/7unv/+7p7/98cH3/jWpO//bjvf/2473/4sad/41qTv/u6e//7unv/9TL1//Uy9f/1MvX/9TL1//Uy9f/1MvX/3xwff9WNhZ8cH3/7unv///5+///+fv///n7/+7p7//u6e//7unv/41qTv/2473/9uO9/+LGnf+Nak7/7unv/9TL1//Uy9f/1MvX/9TL1//Uy9f/1MvX/9TL1/98cH3/VzYWfHB9/+7p7///+fv///n7///5+//u6e//7unv/+7p7/+Nak7/9uO9//bjvf/ixp3/jWpO/+7p7//Uy9f/1MvX/9TL1//Uy9f/1MvX/9TL1//Uy9f/fHB9/1g2Fnxwff/u6e////n7///5+///+fv/7unv/+7p7//u6e//jWpO//bjvf/2473/4sad/+LGnf+Nak7/7unv/9TL1//Uy9f/1MvX/9TL1//Uy9f/1MvX/3xwff9ZNhZ8cH3///n7///5+///+fv///n7/+7p7//u6e//7unv/41qTv/ixp3/4sad/+LGnf/ixp3/jWpO/+7p7//Uy9f///n7///5+///+fv/1MvX/9TL1/98cH3/WjYXfHB9///5+///+fv///n7/+7p7//u6e//7unv/+7p7/+Nak7/4sad/+LGnf/ixp3/4sad/41qTv/u6e//1MvX/9TL1//Uy9f/1MvX/9TL1//Uy9f/1MvX/3xwff9bNRh8cH3/7unv///5+///+fv///n7/+7p7//u6e//7unv/+7p7/+Nak7/4sad/+LGnf/ixp3/4sad/41qTv/u6e//1MvX/9TL1//Uy9f/1MvX/9TL1//Uy9f/1MvX/3xwff9cNRh8cH3/7unv///5+///+fv///n7/+7p7//u6e//7unv/+7p7/+Nak7/4sad/+LGnf/ixp3/4sad/41qTv/u6e//7unv/+7p7//Uy9f/1MvX/9TL1//Uy9f/1MvX/3xwff9dNRh8cH3/7unv///5+///+fv///n7/+7p7//u6e//7unv/+7p7/+Nak7/jWpO/41qTv+Nak7/jWpO/41qTv/u6e//7unv/+7p7//Uy9f/1MvX/9TL1//Uy9f/1MvX/3xwff9eNQp8cH3/7unv///5+///+fv///n7/+7p7//u6e//7unv/+7p7/98cH3/XkANfHB9/3xwff98cH3/7unv/+7p7//u6e//7unv/9TL1//Uy9f/1MvX/9TL1//Uy9f/fHB9/182CXxwff/u6e//7unv/+7p7//u6e//7unv/+7p7//u6e//fHB9/19CCnxwff/u6e//7unv/+7p7//u6e//7unv/9TL1//Uy9f/1MvX/3xwff9gNgl8cH3/7unv/+7p7//u6e//7unv/+7p7//u6e//7unv/3xwff9gQwh8cH3/7unv/+7p7//u6e//7unv/9TL1//u6e//fHB9/2E2CHxwff/u6e//7unv/+7p7//u6e//7unv/+7p7/98cH3/YUMIfHB9/+7p7//u6e//7unv/+7p7//u6e//7unv/3xwff9iNwd8cH3/fHB9/3xwff98cH3/fHB9/3xwff98cH3/YkMHfHB9/3xwff98cH3/fHB9/3xwff98cH3/fHB9/w=="
        },
        {
          "slot": "skin",
          "pixels": "U0YGkGJL/5BiS/+QYkv/kGJL/5BiS/+QYkv/VEYGkGJL//zMtP/8zLT//My0//zMtP+QYkv/VUUHkGJL//zMtP//1sD//9bA//zMtP/bqYr/kGJL/1ZFCJBiS//8zLT//9bA///WwP/8zLT/26mK/9upiv+QYkv/V0UIkGJL//zMtP//1sD//9bA//zMtP/bqYr/26mK/5BiS/9YRQiQYkv//My0//zMtP/8zLT//My0/9upiv/bqYr/kGJL/1lGB5BiS//8zLT//My0//zMtP/bqYr//My0/5BiS/9aRwWQYkv/kGJL//zMtP/8zLT/kGJL/1tJApBiS/+QYkv/"
        },
        {
          "slot": "cloth",
          "pixels": "R0UCfHB9/3xwff9IRQR8cH3/7unv/3xwff98cH3/SUUFfHB9/+7p7//u6e//7unv/3xwff9KRQV8cH3///n7/+7p7//u6e//fHB9/0tEB3xwff/u6e////n7///5+//u6e//7unv/3xwff9MRAd8cH3/7unv///5+///+fv/7unv/9TL1/98cH3/TUQIfHB9/+7p7///+fv///n7/+7p7//Uy9f/7unv/3xwff9ORAh8cH3/7unv/+7p7///+fv///n7/9TL1//Uy9f/fHB9/09ECXxwff/u6e//7unv///5+///+fv/1MvX/9TL1//Uy9f/fHB9/1A/AY1qTv9QRAl8cH3/7unv/+7p7///+fv///n7/9TL1//Uy9f/1MvX/3xwff9RRQh8cH3/7unv/+7p7//u6e//1MvX/9TL1//Uy9f/fHB9/1JFB3xwff/u6e//7unv/+7p7//Uy9f/1MvX/3xwff9TRQd8cH3/7unv/+7p7//u6e//1MvX/9TL1/98cH3/VEYGfHB9/3xwff98cH3/fHB9/3xwff98cH3/WUYE//n7///5+///+fv///n7/1pGBNTL1//Uy9f/1MvX/9TL1/9bSQHUy9f/XEkB1MvX/2A3Bf/5+///+fv///n7///5+///+fv/"
        },
        {
          "slot": "skin",
          "pixels": "HUEDkGJL/5BiS/+QYkv/Hj0JkGJL/5BiS/+QYkv/kGJL//zMtP/8zLT//My0/5BiS/+QYkv/HzkQkGJL/5BiS/+QYkv/kGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/5BiS/+QYkv/kGJL/yA2FZBiS/+QYkv/kGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+QYkv/kGJL/yE1F5BiS//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+QYkv/IjQZkGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/kGJL/yMzGpBiS//8zLT//My0//zMtP/8zLT//9bA///WwP//1sD//9bA///WwP//1sD//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+QYkv/JDMbkGJL//zMtP/8zLT//My0///WwP//1sD//9bA///WwP//1sD//9bA//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+QYkv/JTIckGJL//zMtP/8zLT//My0///WwP//1sD//9bA///WwP//1sD//9bA///WwP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/kGJL/yYxHpBiS//8zLT//My0//zMtP//1sD//9bA///WwP//1sD//9bA///WwP//1sD//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/kGJL/ycxHpBiS//8zLT//My0///WwP//1sD//9bA///WwP//1sD//9bA///WwP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9upiv/8zLT/kGJL/ygwIJBiS//8zLT//My0//zMtP//1sD//9bA///WwP//1sD//9bA///WwP//1sD//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/bqYr/26mK//zMtP+QYkv/KTAgkGJL//zMtP/8zLT//My0///WwP//1sD//9bA///WwP//1sD//9bA//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9upiv/bqYr/26mK/5BiS/8qMCCQYkv//My0//zMtP/8zLT//9bA///WwP//1sD//9bA///WwP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/26mK/9upiv/bqYr/kGJL/yswIJBiS//8zLT//My0//zMtP//1sD//9bA///WwP//1sD//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/bqYr/26mK/9upiv+QYkv/LDAgkGJL//zMtP/8zLT//My0///WwP//1sD//9bA//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9upiv/bqYr/26mK/5BiS/8tMCCQYkv//My0//zMtP/8zLT//9bA///WwP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/26mK/9upiv/bqYr/kGJL/y4wIJBiS//8zLT//My0//zMtP//1sD//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9upiv/bqYr/26mK/9upiv+QYkv/LzAgkGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/26mK/9upiv+QYkv/kGJL/5BiS/8wMCCQYkv//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+QYkv/kGJL//zMtP/8zLT/kGJL/zEwIZBiS//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/5BiS//8zLT//My0//zMtP/8zLT/kGJL/zIwIZBiS//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/5BiS//8zLT//My0/9upiv/8zLT/kGJL/zMvIpBiS//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+QYkv//My0//zMtP/bqYr/26mK/5BiS/80LyKQYkv//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/kGJL//zMtP/8zLT/26mK/9upiv+QYkv/NTAgkGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/kGJL//zMtP/bqYr/26mK/5BiS/82MCCQYkv//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+QYkv//My0/9upiv/bqYr/kGJL/zcwIJBiS//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/26mK/5BiS//8zLT/26mK//zMtP+QYkv/ODAfkGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9upiv/bqYr/26mK/5BiS//8zLT/kGJL/zkwH5BiS//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9upiv/bqYr/26mK/9upiv/bqYr/kGJL/5BiS/86MB6QYkv//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9upiv/bqYr/26mK/9upiv/bqYr/26mK/5BiS/87MB6QYkv//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/26mK/9upiv/bqYr/26mK/9upiv/bqYr//My0/5BiS/88MRyQYkv//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/bqYr/26mK/9upiv/bqYr/26mK//zMtP+QYkv/PTIakGJL/5BiS//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/bqYr/26mK/9upiv/bqYr//My0/5BiS/8+NBeQYkv/kGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/bqYr/26mK//zMtP+QYkv/kGJL/z82E5BiS//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/bqYr//My0/5BiS/9ANxGQYkv/kGJL//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/kGJL/0E5DpBiS/+QYkv/kGJL/5BiS/+QYkv/kGJL/5BiS/+QYkv/kGJL/5BiS/+QYkv/kGJL/5BiS/+QYkv/"
        },
        {
          "slot": "fixed",
          "pixels": "LjYGd1A9/3dQPf93UD3/d1A9/3dQPf93UD3/LzwDd1A9/3dQPf93UD3/MTsBNiIj/zI1CTYiI/82IiP/NiIj/zYiI/82IiP/NiIj/zYiI/82IiP/NiIj/zM1CTYiI/82IiP/NiIj/zYiI/82IiP///r6///6+v82IiP/NiIj/zQ1CjYiI/82IiP/NiIj/zYiI/82IiP///r6/3lLN/82IiP/NiIj/zYiI/81LwHbqYr/NTUK//fw///38P82IiP/eUs3/3lLN/95Szf/eUs3/3lLN/82IiP///fw/zY1Cf/38P//9/D/NiIj/3lLN/95Szf/nmdK/3lLN/95Szf/NiIj/zc2CP/38P82IiP/nmdK/55nSv+eZ0r/nmdK/55nSv82IiP/ODYH//fw///38P82IiP/2rCV/9qwlf/asJX/eUs3/zkzCf+puv//qbr//6m6//+puv//9/D///fw/55nSv+eZ0r/nmdK/zozBP+puv//qbr//6m6//+puv89MQSjclb/o3JW/6NyVv+jclb/"
        },
        {
          "slot": "hair",
          "pixels": "Fj8DMCEh/zAhIf8wISH/FzwIMCEh/zAhIf8wISH/pXVY/6V1WP+ldVj/MCEh/zAhIf8YOQ4wISH/MCEh/zAhIf+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/zAhIf8wISH/MCEh/xk3EjAhIf8wISH/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/MCEh/xo2FTAhIf+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/wo9x/8KPcf/Cj3H/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/MCEh/xs0GDAhIf8wISH/pXVY/6V1WP+ldVj/pXVY/8KPcf/Cj3H/wo9x/8KPcf/Cj3H/wo9x/8KPcf/Cj3H/pXVY/6V1WP+ldVj/pXVY/6V1WP+LXkf/pXVY/6V1WP+ldVj/MCEh/xwzGzAhIf+ldVj/pXVY/6V1WP/Cj3H/wo9x/8KPcf/Cj3H/wo9x/8KPcf/Cj3H/wo9x/8KPcf/Cj3H/wo9x/6V1WP+ldVj/pXVY/6V1WP+ldVj/i15H/4teR/+LXkf/pXVY/6V1WP8wISH/MCEh/x0yHTAhIf+ldVj/pXVY/6V1WP/Cj3H/wo9x/8KPcf/Cj3H/wo9x/8KPcf/Cj3H/wo9x/8KPcf+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/4teR/+LXkf/i15H/4teR/+ldVj/pXVY/6V1WP8wISH/HjEfMCEh/6V1WP+ldVj/wo9x/8KPcf/Cj3H/wo9x/8KPcf/Cj3H/wo9x/4teR/+LXkf/i15H/4teR/+LXkf/i15H/4teR/+ldVj/pXVY/6V1WP+ldVj/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/i15H/6V1WP+ldVj/MCEh/x8wITAhIf+ldVj/pXVY/8KPcf/Cj3H/wo9x/8KPcf/Cj3H/wo9x/4teR/+LXkf/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/6V1WP+ldVj/MCEh/yAwITAhIf+ldVj/wo9x/8KPcf/Cj3H/wo9x/8KPcf+LXkf/i15H/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/4teR/+ldVj/MCEh/yEvIzAhIf+ldVj/wo9x/8KPcf/Cj3H/wo9x/8KPcf+LXkf/wo9x/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/pXVY/6V1WP8wISH/Ii4lMCEh/6V1WP+ldVj/wo9x/8KPcf/Cj3H/wo9x/8KPcf/Cj3H/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/zAhIf8wISH/pXVY/6V1WP+ldVj/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/6V1WP+ldVj/MCEh/yMuEzAhIf+ldVj/pXVY/8KPcf/Cj3H/wo9x/8KPcf/Cj3H/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/zAhIf8jQxAwISH/pXVY/6V1WP+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/pXVY/6V1WP8wISH/JC0TMCEh/6V1WP+ldVj/pXVY/8KPcf/Cj3H/wo9x/8KPcf+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/MCEh/yREDzAhIf+ldVj/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/4teR/+ldVj/MCEh/yUtEjAhIf+ldVj/pXVY/6V1WP/Cj3H/wo9x/8KPcf+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/MCEh/yVFDjAhIf+ldVj/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/6V1WP8wISH/Ji0RMCEh/6V1WP+ldVj/pXVY/8KPcf/Cj3H/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/zAhIf8mRg0wISH/pXVY/6V1WP+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/i15H/6V1WP8wISH/Jy0QMCEh/6V1WP+ldVj/pXVY/8KPcf+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/MCEh/ydGDTAhIf+ldVj/pXVY/6V1WP+LXkf/i15H/4teR/+LXkf/i15H/4teR/+LXkf/pXVY/zAhIf8oLRAwISH/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/KEcMMCEh/6V1WP+ldVj/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/i15H/6V1WP8wISH/KS0PMCEh/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/KUcMMCEh/6V1WP+ldVj/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/i15H/6V1WP8wISH/KiwPMCEh/6V1WP+ldVj/MCEh/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/KkcMMCEh/6V1WP+ldVj/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/pXVY/6V1WP8wISH/KywDMCEh/6V1WP8wISH/KzAKMCEh/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/MCEh/ytICzAhIf+ldVj/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/pXVY/6V1WP8wISH/LCwCMCEh/zAhIf8sMAkwISH/pXVY/6V1WP+ldVj/pXVY/6V1WP+ldVj/pXVY/zAhIf8sSAswISH/pXVY/6V1WP+LXkf/i15H/4teR/+LXkf/i15H/6V1WP+ldVj/MCEh/y0sATAhIf8tMAgwISH/pXVY/6V1WP+ldVj/pXVY/6V1WP8wISH/MCEh/y1ICzAhIf+ldVj/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/pXVY/6V1WP8wISH/LjAGMCEh/6V1WP+ldVj/pXVY/6V1WP8wISH/LkkJMCEh/6V1WP+LXkf/i15H/4teR/+LXkf/i15H/6V1WP8wISH/LzAFMCEh/zAhIf8wISH/MCEh/zAhIf8vSQkwISH/pXVY/4teR/+LXkf/i15H/4teR/+LXkf/pXVY/zAhIf8wSQkwISH/pXVY/4teR/+LXkf/i15H/4teR/+ldVj/pXVY/zAhIf8xSQkwISH/pXVY/4teR/+LXkf/i15H/4teR/+ldVj/pXVY/zAhIf8ySQgwISH/pXVY/4teR/+LXkf/i15H/6V1WP+ldVj/MCEh/zNJCDAhIf+ldVj/i15H/4teR/+LXkf/pXVY/6V1WP8wISH/NEoHMCEh/4teR/+LXkf/i15H/6V1WP+ldVj/MCEh/zVKBjAhIf+ldVj/i15H/6V1WP+ldVj/MCEh/zZKBjAhIf+ldVj/pXVY/6V1WP+ldVj/MCEh/zdKBTAhIf+ldVj/pXVY/6V1WP8wISH/OEoFMCEh/zAhIf+ldVj/pXVY/zAhIf85TAIwISH/MCEh/w=="
        },
        {
          "slot": "fixed",
          "pixels": "MzEKQSsp/0ErKf9BKyn/QSsp/0ErKf9BKyn/QSsp/0ErKf9BKyn/QSsp/zNJBU01Mv9NNTL/TTUy/001Mv9NNTL/NDEBQSsp/zQzAaJ2ZP80OwFBKyn/NEEITTUy/001Mv9NNTL/TTUy/001Mv9NNTL/TTUy/001Mv81MQFBKyn/NTwFTTUy/001Mv9NNTL/TTUy/001Mv82MQFBKyn/NjwBQSsp/zcxAUErKf83PAFBKyn/ODEBQSsp/zg7AUErKf85MQFBKyn/OTsBQSsp/zoyAUErKf86OARBKyn/QSsp/0ErKf9BKyn/OzMFQSsp/0ErKf9BKyn/QSsp/0ErKf8="
        }
      ],
      "legs": [
        {
          "pixels": "XT0Oim5R/4puUf+KblH/im5R/4puUf+KblH/im5R/4puUf+KblH/im5R/4puUf+KblH/im5R/4puUf9ePQ6KblH/vaF8/72hfP+9oXz/vaF8/5h4U/+KblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/189DopuUf+9oXz/vaF8/72hfP+9oXz/mHhT/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/YD0Oim5R/72hfP+9oXz/vaF8/72hfP+YeFP/im5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9hPQ6KblH/vaF8/72hfP+9oXz/vaF8/5h4U/+KblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2I9DopuUf+9oXz/vaF8/72hfP+9oXz/mHhT/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/Yz0Oim5R/72hfP+9oXz/vaF8/72hfP+YeFP/im5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9kPQ6KblH/vaF8/72hfP+9oXz/vaF8/5h4U/+KblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2U9DopuUf+9oXz/vaF8/72hfP+9oXz/mHhT/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/Zj0Oim5R/72hfP+9oXz/vaF8/72hfP+YeFP/im5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9nPQ6KblH/vaF8/72hfP+9oXz/vaF8/5h4U/+KblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2g9DopuUf+9oXz/vaF8/72hfP+9oXz/mHhT/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/aT0Oim5R/72hfP+9oXz/vaF8/72hfP+YeFP/im5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9qOhFQNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/+KblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2s5ElA2K/94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/im5R/2w4E1A2K/94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv9QNiv/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv9kQjX/eFNG/1A2K/9tOBRQNiv/eFNG/6N4ZP+jeGT/o3hk/6N4ZP9QNiv/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/ZEI1/2RCNf94U0b/UDYr/244FFA2K/94U0b/eFNG/3hTRv94U0b/eFNG/1A2K/94U0b/o3hk/6N4ZP+jeGT/o3hk/3hTRv94U0b/eFNG/3hTRv9kQjX/ZEI1/2RCNf9QNiv/bzgUUDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/8=",
          "clothMask": "XT0O//////////////////////////////////////////////////////////////////////////9ePQ7//////////////////////////////////////////////////////////////////////////189Dv//////////////////////////////////////////////////////////////////////////YD0O//////////////////////////////////////////////////////////////////////////9hPQ7//////////////////////////////////////////////////////////////////////////2I9Dv//////////////////////////////////////////////////////////////////////////Yz0O//////////////////////////////////////////////////////////////////////////9kPQ7//////////////////////////////////////////////////////////////////////////2U9Dv//////////////////////////////////////////////////////////////////////////Zj0O//////////////////////////////////////////////////////////////////////////9nPQ7//////////////////////////////////////////////////////////////////////////2g9Dv//////////////////////////////////////////////////////////////////////////aT0O//////////////////////////////////////////////////////////////////////////9qQwj//////////////////////////////////////////2tKAf////8=",
          "skinMask": ""
        },
        {
          "pixels": "XUIIim5R/4puUf+KblH/im5R/4puUf+KblH/im5R/4puUf9eOhCKblH/im5R/4puUf+KblH/im5R/4puUf+KblH/im5R/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/XzoQim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf+KblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2A6EIpuUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/im5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9hOhCKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/YjoQim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf+KblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2M6EIpuUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/im5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9kOhCKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/ZToQim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf+KblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2Y6EIpuUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/im5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9nOhCKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/aDoQim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf+KblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2k3E1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/+KblH/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/4puUf9qNhRQNiv/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv9kQjX/eFNG/1A2K/94U0b/eFNG/3hTRv94U0b/eFNG/2RCNf94U0b/UDYr/2s1FlA2K/94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv9kQjX/ZEI1/3hTRv9QNiv/eFNG/3hTRv94U0b/eFNG/2RCNf9kQjX/eFNG/1A2K/9sNRZQNiv/eFNG/6N4ZP+jeGT/o3hk/6N4ZP94U0b/eFNG/3hTRv94U0b/ZEI1/2RCNf9kQjX/UDYr/3hTRv94U0b/eFNG/3hTRv9kQjX/ZEI1/2RCNf9QNiv/bTUWUDYr/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/2RCNf9kQjX/ZEI1/1A2K/94U0b/eFNG/3hTRv94U0b/ZEI1/2RCNf9kQjX/UDYr/241FlA2K/94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv9kQjX/ZEI1/2RCNf9QNiv/eFNG/3hTRv94U0b/eFNG/2RCNf9kQjX/ZEI1/1A2K/9vNRZQNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/",
          "clothMask": "XUII//////////////////////////////////////////9eOhD/////////////////////////////////////////////////////////////////////////////////////XzoQ/////////////////////////////////////////////////////////////////////////////////////2A6EP////////////////////////////////////////////////////////////////////////////////////9hOhD/////////////////////////////////////////////////////////////////////////////////////YjoQ/////////////////////////////////////////////////////////////////////////////////////2M6EP////////////////////////////////////////////////////////////////////////////////////9kOhD/////////////////////////////////////////////////////////////////////////////////////ZToQ/////////////////////////////////////////////////////////////////////////////////////2Y6EP////////////////////////////////////////////////////////////////////////////////////9nOhD/////////////////////////////////////////////////////////////////////////////////////aDoQ/////////////////////////////////////////////////////////////////////////////////////2lBAf////9pSQH/////",
          "skinMask": ""
        },
        {
          "pixels": "XUAIim5R/4puUf+KblH/im5R/4puUf+KblH/im5R/4puUf9eQAiKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/19ACIpuUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/YEAJim5R/4puUf+KblH/im5R/4puUf+KblH/im5R/4puUf+KblH/YUAJim5R/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/YkAJim5R/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/Y0AJim5R/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/ZEAJim5R/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/ZUAJim5R/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/ZkAJim5R/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/Z0AJim5R/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/aD4LUDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/4puUf9pPQxQNiv/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv9kQjX/eFNG/1A2K/9qPA5QNiv/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/ZEI1/2RCNf94U0b/UDYr/2s8DlA2K/94U0b/o3hk/6N4ZP+jeGT/o3hk/3hTRv94U0b/eFNG/3hTRv9kQjX/ZEI1/2RCNf9QNiv/bDsPUDYr/1A2K/94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv9kQjX/ZEI1/2RCNf9QNiv/bTsPUDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/bjsOUDYr/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/2RCNf9kQjX/ZEI1/1A2K/9vOw5QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/w==",
          "clothMask": "XUAI//////////////////////////////////////////9eQAj//////////////////////////////////////////19ACP//////////////////////////////////////////YEAJ////////////////////////////////////////////////YUAJ////////////////////////////////////////////////YkAJ////////////////////////////////////////////////Y0AJ////////////////////////////////////////////////ZEAJ////////////////////////////////////////////////ZUAJ////////////////////////////////////////////////ZkAJ////////////////////////////////////////////////Z0AJ////////////////////////////////////////////////aEgB/////w==",
          "skinMask": ""
        },
        {
          "pixels": "XTsIim5R/4puUf+KblH/im5R/4puUf+KblH/im5R/4puUf9eOwiKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/15ECIpuUf+KblH/im5R/4puUf+KblH/im5R/4puUf+KblH/XzsIim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9fRAiKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2A7CIpuUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/YEQIim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9hOwiKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2FECIpuUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/YjsIim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9iRAiKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2M7CIpuUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/Y0QIim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9kOwiKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2RECIpuUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/ZTsIim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9lRAiKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2Y7CIpuUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/ZkQIim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9nOwiKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2dECIpuUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/aDsIim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf9oRAiKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/2k7EYpuUf+9oXz/vaF8/72hfP+9oXz/mHhT/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/+KblH/ajgUUDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv9kQjX/eFNG/1A2K/9rNxZQNiv/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/1A2K/94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv9kQjX/ZEI1/3hTRv9QNiv/bDYXUDYr/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/UDYr/3hTRv+jeGT/o3hk/6N4ZP+jeGT/eFNG/3hTRv94U0b/eFNG/2RCNf9kQjX/ZEI1/1A2K/9tNhdQNiv/eFNG/6N4ZP+jeGT/o3hk/6N4ZP94U0b/eFNG/3hTRv9QNiv/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/ZEI1/2RCNf9kQjX/UDYr/242F1A2K/94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/1A2K/94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv9kQjX/ZEI1/2RCNf9QNiv/bzYXUDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/8=",
          "clothMask": "XTsI//////////////////////////////////////////9eOwj//////////////////////////////////////////15ECP//////////////////////////////////////////XzsI//////////////////////////////////////////9fRAj//////////////////////////////////////////2A7CP//////////////////////////////////////////YEQI//////////////////////////////////////////9hOwj//////////////////////////////////////////2FECP//////////////////////////////////////////YjsI//////////////////////////////////////////9iRAj//////////////////////////////////////////2M7CP//////////////////////////////////////////Y0QI//////////////////////////////////////////9kOwj//////////////////////////////////////////2RECP//////////////////////////////////////////ZTsI//////////////////////////////////////////9lRAj//////////////////////////////////////////2Y7CP//////////////////////////////////////////ZkQI//////////////////////////////////////////9nOwj//////////////////////////////////////////2dECP//////////////////////////////////////////aDsI//////////////////////////////////////////9oRAj//////////////////////////////////////////2k7Bv///////////////////////////////2lLAf////8=",
          "skinMask": ""
        },
        {
          "pixels": "XT8Iim5R/4puUf+KblH/im5R/4puUf+KblH/im5R/4puUf9ePwqKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/4puUf+KblH/Xz8Kim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf+YeFP/im5R/2A/CopuUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/mHhT/4puUf9hPwqKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/5h4U/+KblH/Yj8Kim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf+YeFP/im5R/2M/CopuUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/mHhT/4puUf9kPwqKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/5h4U/+KblH/ZT8Kim5R/72hfP+9oXz/vaF8/72hfP+YeFP/mHhT/4puUf+YeFP/im5R/2Y/CopuUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/mHhT/4puUf9nPwqKblH/vaF8/72hfP+9oXz/vaF8/5h4U/+YeFP/im5R/5h4U/+KblH/aD4LUDYr/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/UDYr/4puUf9pPQxQNiv/eFNG/4puUf+9oXz/vaF8/72hfP+9oXz/mHhT/5h4U/+KblH/eFNG/1A2K/9qPA5QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/im5R/2RCNf94U0b/UDYr/2s7D1A2K/94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/2RCNf94U0b/UDYr/2RCNf9kQjX/UDYr/2w6EFA2K/94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv9kQjX/ZEI1/3hTRv9QNiv/ZEI1/1A2K/9tOhBQNiv/eFNG/6N4ZP+jeGT/o3hk/6N4ZP94U0b/eFNG/3hTRv94U0b/ZEI1/2RCNf9kQjX/UDYr/2RCNf9QNiv/bjoQUDYr/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/3hTRv94U0b/eFNG/2RCNf9kQjX/ZEI1/1A2K/9kQjX/UDYr/286EFA2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/9QNiv/UDYr/1A2K/8=",
          "clothMask": "XT8I//////////////////////////////////////////9ePwr/////////////////////////////////////////////////////Xz8K/////////////////////////////////////////////////////2A/Cv////////////////////////////////////////////////////9hPwr/////////////////////////////////////////////////////Yj8K/////////////////////////////////////////////////////2M/Cv////////////////////////////////////////////////////9kPwr/////////////////////////////////////////////////////ZT8K/////////////////////////////////////////////////////2Y/Cv////////////////////////////////////////////////////9nPwr/////////////////////////////////////////////////////aD8I//////////////////////////////////////////9oSAH/////aT8I//////////////////////////////////////////9qRgH/////",
          "skinMask": ""
        }
      ]
    },
    "CO": {
      "layers": [
        {
          "slot": "hair",
          "pixels": ""
        },
        {
          "slot": "skin",
          "pixels": "PjsMmGlX/5hpV/+YaVf/mGlX/5hpV/+YaVf/mGlX/5hpV/+YaVf/mGlX/5hpV/+YaVf/PzsMmGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+YaVf/QDsMmGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+YaVf/QTsMmGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+YaVf/QjsMmGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+YaVf/QzsMmGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+YaVf/RDoOmGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/5hpV/9FOg6YaVf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/mGlX/0Y6DphpV//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf+YaVf/RzoOmGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/5hpV/9IOg6YaVf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/mGlX/0k6DphpV/+YaVf/mGlX/5hpV/+YaVf/mGlX/5hpV/+YaVf/mGlX/5hpV/+YaVf/mGlX/5hpV/+YaVf/"
        },
        {
          "slot": "cloth",
          "pixels": "Qz8Guq27/7qtu/+6rbv/uq27/7qtu/+6rbv/RDoNuq27/7qtu/+6rbv/uq27/7qtu//07fT/9O30//Tt9P/07fT/9O30//Tt9P+6rbv/uq27/0U5ELqtu//07fT/9O30///6/v//+v7/9O30//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/uq27/7qtu/9GORG6rbv///r+/507If//iCn/nTsh//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/DRiD/w0Yg/8NGIP/07fT/uq27/0c4Erqtu//07fT///r+/507If//iCn/nTsh//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/DRiD/w0Yg/8NGIP/07fT/uq27/0g3FLqtu//07fT/9O30///6/v+dOyH//4gp/507If/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/w0Yg/8NGIP/DRiD/yb3O//Tt9P+6rbv/STcUuq27//Tt9P/07fT///r+/507If//iCn/nTsh//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/DRiD/w0Yg/8NGIP/Jvc7/yb3O/7qtu/9KNhW6rbv/9O30//Tt9P/07fT///r+/507If//iCn/nTsh//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/DRiD/w0Yg/8NGIP/Jvc7/yb3O/7qtu/9LNha6rbv/9O30//Tt9P/07fT///r+/507If//iCn/nTsh//Tt9P/07fT/9O30//Tt9P/07fT/9O30//Tt9P/DRiD/w0Yg/8NGIP/Jvc7/yb3O/8m9zv+6rbv/TDYWuq27//Tt9P/07fT/9O30///6/v+dOyH//4gp/507If/07fT/9O30//Tt9P/07fT/9O30//Tt9P/07fT/w0Yg/8NGIP/DRiD/yb3O/8m9zv/Jvc7/uq27/002Frqtu//07fT/9O30//Tt9P+dOyH/nTsh//+IKf+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/8NGIP/DRiD/w0Yg/8m9zv/Jvc7/yb3O/7qtu/9ONhe6rbv/9O30//Tt9P/07fT/nTsh/507If//iCn/nTsh/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/DRiD/w0Yg/8NGIP/Jvc7/yb3O/8m9zv/07fT/uq27/082F7qtu//07fT/9O30/507If/saB3/nTsh///6/v+dOyH/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/8NGIP/DRiD/w0Yg/8m9zv/Jvc7/yb3O//Tt9P+6rbv/UDYXuq27//Tt9P/07fT/nTsh/+xoHf+dOyH/nTsh/507If/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/DRiD/w0Yg/8NGIP/DRiD/yb3O/8m9zv/Jvc7/9O30/7qtu/9RNhe6rbv/9O30//Tt9P+dOyH/7Ggd//+IKf//iCn//4gp/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/8NGIP/DRiD/nTsh/8m9zv/Jvc7/yb3O/8m9zv/07fT/uq27/1I2F7qtu//07fT/9O30/507If/saB3//4gp//+IKf//iCn/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/w0Yg/8NGIP/DRiD/nTsh/8m9zv/Jvc7/yb3O//Tt9P+6rbv/UzYXuq27//Tt9P/07fT/nTsh/+xoHf//iCn//4gp//+IKf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/DRiD/w0Yg/8NGIP+dOyH/yb3O/8m9zv/Jvc7/9O30/7qtu/9UNhe6rbv/9O30/507If/saB3/7Ggd//+IKf/DRiD/w0Yg/8NGIP/DRiD/w0Yg/8NGIP/DRiD/7Ggd/8NGIP/DRiD/w0Yg/507If/Jvc7/yb3O/8m9zv/07fT/uq27/1U2Frqtu//07fT/nTsh/+xoHf/saB3//4gp/8NGIP//iCn/7Ggd/+xoHf/saB3/7Ggd/8NGIP/saB3/w0Yg/8NGIP/DRiD/7Ggd/507If/Jvc7/yb3O/7qtu/9WNha6rbv/9O30/507If/saB3//4gp//+IKf/DRiD/7Ggd/+xoHf/saB3/7Ggd/+xoHf/DRiD/7Ggd/8NGIP/DRiD/w0Yg/+xoHf+dOyH/yb3O/8m9zv+6rbv/VzYWuq27//Tt9P+dOyH/7Ggd//+IKf//iCn/w0Yg/+xoHf/saB3/7Ggd/+xoHf/saB3/w0Yg/+xoHf/DRiD/w0Yg/8NGIP/saB3/nTsh/8m9zv/Jvc7/uq27/1g3Fbqtu/+dOyH/7Ggd//+IKf//iCn/w0Yg/8NGIP/DRiD/w0Yg/8NGIP/DRiD/w0Yg/+xoHf/DRiD/w0Yg/8NGIP/saB3/nTsh/8m9zv/Jvc7/uq27/1k3Fbqtu/+dOyH/7Ggd//+IKf//iCn//4gp/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/DRiD/w0Yg/8NGIP/saB3/nTsh/8m9zv/Jvc7/uq27/1o3Fbqtu/+dOyH/7Ggd//+IKf//iCn//4gp/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/DRiD/w0Yg/8NGIP/DRiD/nTsh/8m9zv/07fT/uq27/1s3FLqtu/+dOyH/7Ggd//+IKf//iCn//4gp/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/DRiD/w0Yg/8NGIP/DRiD/nTsh//Tt9P+6rbv/XDgSnTsh/+xoHf//iCn//4gp//+IKf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/w0Yg/8NGIP/DRiD/w0Yg/507If+6rbv/XTgRnTsh/+xoHf//iCn//4gp//+IKf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/w0Yg/8NGIP/DRiD/w0Yg/507If9eOBGdOyH/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/DRiD/w0Yg/8NGIP/DRiD/nTsh/184EZ07If/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/8NGIP/DRiD/w0Yg/8NGIP+dOyH/YDgRnTsh/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/7Ggd/+xoHf/saB3/w0Yg/8NGIP/DRiD/w0Yg/507If9hOBGdOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/w=="
        },
        {
          "slot": "skin",
          "pixels": "U0YGmGlX/5hpV/+YaVf/mGlX/5hpV/+YaVf/VEYGmGlX//zMtP/8zLT//My0//zMtP+YaVf/VUUHmGlX//zMtP//2sf//9rH//zMtP/foY3/mGlX/1ZFCJhpV//8zLT//9rH///ax//8zLT/36GN/9+hjf+YaVf/V0UImGlX//zMtP//2sf//9rH//zMtP/foY3/36GN/5hpV/9YRQiYaVf//My0//zMtP/8zLT//My0/9+hjf/foY3/mGlX/1lGB5hpV//8zLT//My0//zMtP/foY3//My0/5hpV/9aRwWYaVf/mGlX//zMtP/8zLT/mGlX/1tJAphpV/+YaVf/"
        },
        {
          "slot": "cloth",
          "pixels": "R0UCuq27/7qtu/9IRQS6rbv/9O30/7qtu/+6rbv/SUUFuq27//Tt9P/07fT/9O30/7qtu/9KRQW6rbv///r+//Tt9P/07fT/uq27/0tEB7qtu//07fT///r+///6/v/07fT/9O30/7qtu/9MRAe6rbv/9O30///6/v//+v7/9O30/8m9zv+6rbv/TUQIuq27//Tt9P//+v7///r+//Tt9P/Jvc7/9O30/7qtu/9ORAi6rbv/9O30//Tt9P//+v7///r+/8m9zv/Jvc7/uq27/09ECbqtu//07fT/9O30///6/v//+v7/yb3O/8m9zv/Jvc7/uq27/1BECbqtu//07fT/9O30///6/v//+v7/yb3O/8m9zv/Jvc7/uq27/1FFCLqtu//07fT/9O30//Tt9P/Jvc7/yb3O/8m9zv+6rbv/UkUHuq27//Tt9P//+v7///r+///6/v//+v7/uq27/1NFB7qtu//07fT///r+///6/v//+v7///r+/7qtu/9URga6rbv/uq27/7qtu/+6rbv/uq27/7qtu/9cPAPDRiD/w0Yg/8NGIP9dOQPDRiD/w0Yg/8NGIP8="
        },
        {
          "slot": "skin",
          "pixels": "HUEDmGlX/5hpV/+YaVf/Hj0JmGlX/5hpV/+YaVf/mGlX//zMtP/8zLT//My0/5hpV/+YaVf/HzkQmGlX/5hpV/+YaVf/mGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/5hpV/+YaVf/mGlX/yA2FZhpV/+YaVf/mGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+YaVf/mGlX/yE1F5hpV//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+YaVf/IjQZmGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/mGlX/yMzGphpV//8zLT//My0//zMtP/8zLT//9rH///ax///2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+YaVf/JDMbmGlX//zMtP/8zLT//My0///ax///2sf//9rH///ax///2sf//9rH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+YaVf/JTIcmGlX//zMtP/8zLT//My0///ax///2sf//9rH///ax///2sf//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/mGlX/yYxHphpV//8zLT//My0//zMtP//2sf//9rH///ax///2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/mGlX/ycxHphpV//8zLT//My0///ax///2sf//9rH///ax///2sf//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/8zLT/mGlX/ygwIJhpV//8zLT//My0//zMtP//2sf//9rH///ax///2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN//zMtP+YaVf/KTAgmGlX//zMtP/8zLT//My0///ax///2sf//9rH///ax///2sf//9rH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/5hpV/8qMCCYaVf//My0//zMtP/8zLT//9rH///ax///2sf//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/mGlX/yswIJhpV//8zLT//My0//zMtP//2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf+YaVf/LDAgmGlX//zMtP/8zLT//My0///ax///2sf//9rH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/5hpV/8tMCCYaVf//My0//zMtP/8zLT//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/mGlX/y4wIJhpV//8zLT//My0//zMtP//2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf+YaVf/LzAgmGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+YaVf/mGlX/5hpV/8wMCCYaVf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+YaVf/mGlX//zMtP/8zLT/mGlX/zEwIZhpV//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/5hpV//8zLT//My0//zMtP/8zLT/mGlX/zIwIZhpV//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/5hpV//8zLT//My0/9+hjf/8zLT/mGlX/zMvIphpV//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+YaVf//My0//zMtP/foY3/36GN/5hpV/80LyKYaVf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/mGlX//zMtP/8zLT/36GN/9+hjf+YaVf/NTAgmGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/mGlX//zMtP/foY3/36GN/5hpV/82MCCYaVf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+YaVf//My0/9+hjf/foY3/mGlX/zcwIJhpV//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/5hpV//8zLT/36GN//zMtP+YaVf/ODAfmGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/5hpV//8zLT/mGlX/zkwH5hpV//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf/foY3/mGlX/5hpV/86MB6YaVf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf/foY3/36GN/5hpV/87MB6YaVf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/36GN/9+hjf/foY3//My0/5hpV/88MRyYaVf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf/foY3/36GN//zMtP+YaVf/PTIamGlX/5hpV//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf/foY3//My0/5hpV/8+NBeYaVf/mGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN//zMtP+YaVf/mGlX/z82E5hpV//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3//My0/5hpV/9ANxGYaVf/mGlX//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/mGlX/0E5DphpV/+YaVf/mGlX/5hpV/+YaVf/mGlX/5hpV/+YaVf/mGlX/5hpV/+YaVf/mGlX/5hpV/+YaVf/"
        },
        {
          "slot": "fixed",
          "pixels": "LjYEtUsg/7VLIP+1SyD/tUsg/y81AbVLIP8vOgK1SyD/tUsg/zM3A1YmIP9WJiD/ViYg/zQ0CVYmIP9WJiD/ViYg///w2v+mSSn/pkkp/1YmIP9WJiD/ViYg/zUvAd+hjf81NARWJiD/ViYg/6ZJKf+mSSn/NToEpkkp/6ZJKf9WJiD/ViYg/zYzA1YmIP9WJiD/pkkp/zY8A6ZJKf9WJiD/ViYg/zkzBPS8pP/0vKT/9Lyk//S8pP86MwT0vKT/9Lyk//S8pP/0vKT/PTEEmGlX/5hpV/+YaVf/mGlX/w=="
        },
        {
          "slot": "hair",
          "pixels": "EzkBpzgc/xQ6A6c4HP+nOBz/pzgc/xU7Bac4HP/0dSD/pzgc/6c4HP+nOBz/FjwFpzgc//R1IP/0dSD/9HUg/6c4HP8XOQmnOBz/pzgc/6c4HP/0dSD/9HUg//R1IP/0dSD/9HUg/6c4HP8YNg2nOBz/pzgc/6c4HP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP+nOBz/GTUPpzgc//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP+nOBz/GjQWpzgc//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg/6c4HP+nOBz/pzgc/6c4HP+nOBz/pzgc/xsyGac4HP+nOBz/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//+SK///kiv//5Ir//+SK//0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg/6c4HP8cLx6nOBz/pzgc/6c4HP/0dSD/9HUg//R1IP/0dSD/9HUg//+SK///kiv//5Ir//+SK///kiv//5Ir//+SK///kiv//5Ir//+SK//0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/pzgc/6c4HP8dLx+nOBz/pzgc//R1IP/0dSD/9HUg//R1IP/0dSD//5Ir//+SK///kiv//5Ir//+SK///kiv//5Ir//+SK///kiv//5Ir//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg/9BLHv/0dSD/9HUg//R1IP+nOBz/HjEepzgc//R1IP/0dSD//5Ir//+SK///kiv//5Ir//+SK///kiv//5Ir/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/0Ese/9BLHv/0dSD/9HUg//R1IP+nOBz/HzAgpzgc//R1IP/0dSD//5Ir//+SK///kiv//5Ir//+SK///kiv/0Ese/9BLHv/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese//R1IP/0dSD/9HUg/6c4HP8gLyKnOBz/9HUg//R1IP//kiv//5Ir//+SK///kiv//5Ir/9BLHv/QSx7/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/9HUg//R1IP+nOBz/IS4lpzgc/6c4HP/0dSD//5Ir//+SK///kiv//5Ir//+SK//QSx7/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/9HUg//R1IP+nOBz/pzgc/yIwJqc4HP//kiv//5Ir//+SK///kiv/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/pzgc/6c4HP/0dSD/9HUg//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/9HUg//R1IP/0dSD/pzgc/6c4HP+nOBz/Iy8Spzgc//R1IP//kiv/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP+nOBz/I0MTpzgc//R1IP/0dSD/9HUg/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese//R1IP/0dSD/9HUg//R1IP+nOBz/pzgc/yQuE6c4HP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP+nOBz/pzgc//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg/6c4HP8kRBCnOBz/9HUg//R1IP/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/0dSD/9HUg//R1IP+nOBz/JS0Ipzgc//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg/6c4HP8lNwqnOBz/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/9HUg//R1IP+nOBz/JUUPpzgc//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/9HUg//R1IP+nOBz/JiwIpzgc/6c4HP+nOBz/9HUg//R1IP/0dSD/9HUg/6c4HP8mOAinOBz/9HUg//R1IP/0dSD/9HUg//R1IP/0dSD/pzgc/yZFEKc4HP/0dSD/9HUg//R1IP/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese//R1IP/0dSD/9HUg/6c4HP8nKwKnOBz/pzgc/ycvBac4HP/0dSD/9HUg//R1IP+nOBz/JzkHpzgc//R1IP/0dSD/9HUg//R1IP/0dSD/pzgc/ydGEKc4HP/0dSD/9HUg/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/9HUg//R1IP/0dSD/9HUg/6c4HP8oLwSnOBz/9HUg//R1IP+nOBz/KDoGpzgc//R1IP/0dSD/9HUg//R1IP+nOBz/KEcQpzgc//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese//R1IP/0dSD/9HUg//R1IP/0dSD/pzgc/ykvA6c4HP/0dSD/pzgc/yk6Bac4HP/0dSD/9HUg//R1IP+nOBz/KUcPpzgc//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/0Ese//R1IP/0dSD/9HUg/6c4HP+nOBz/Ki8Cpzgc/6c4HP8qOgSnOBz/9HUg/6c4HP+nOBz/KkgMpzgc//R1IP/0dSD/0Ese/9BLHv/QSx7/0Ese/9BLHv/QSx7/9HUg//R1IP+nOBz/Ky8Bpzgc/ys7Aac4HP8rSQynOBz/9HUg//R1IP/QSx7/0Ese/9BLHv/QSx7/0Ese//R1IP/0dSD/9HUg/6c4HP8sSgunOBz/9HUg/9BLHv/QSx7/0Ese/9BLHv/0dSD/9HUg//R1IP/0dSD/pzgc/y1KDKc4HP/0dSD/0Ese/9BLHv/QSx7/0Ese//R1IP/0dSD/9HUg//R1IP/0dSD/pzgc/y5KDac4HP/0dSD/0Ese/9BLHv/QSx7/0Ese//R1IP/0dSD/pzgc/6c4HP+nOBz/pzgc/6c4HP8vSginOBz/9HUg/9BLHv/QSx7/0Ese/9BLHv/0dSD/pzgc/zBKCac4HP/0dSD/0Ese/9BLHv/QSx7/0Ese//R1IP/0dSD/pzgc/zFKCac4HP/0dSD/0Ese/9BLHv/QSx7/0Ese//R1IP/0dSD/pzgc/zJKCac4HP/0dSD/0Ese/9BLHv/QSx7/9HUg//R1IP/0dSD/pzgc/zNKCqc4HP/0dSD/0Ese/9BLHv/QSx7/9HUg//R1IP/0dSD/pzgc/6c4HP80SginOBz/9HUg/9BLHv/QSx7/0Ese//R1IP+nOBz/pzgc/zVKBqc4HP/0dSD/0Ese/9BLHv/0dSD/pzgc/zZKBqc4HP/0dSD/0Ese/9BLHv/0dSD/pzgc/zdKBqc4HP/0dSD/0Ese//R1IP/0dSD/pzgc/zhKBqc4HP/0dSD/9HUg//R1IP/0dSD/pzgc/zlLBac4HP/0dSD/9HUg//R1IP+nOBz/OksFpzgc//R1IP/0dSD/9HUg/6c4HP87SwSnOBz/9HUg//R1IP+nOBz/PEwCpzgc/6c4HP89TAGnOBz/"
        },
        {
          "slot": "fixed",
          "pixels": "QTcOOCtj/zgrY/84K2P/OCtj/zgrY/84K2P/OCtj/zgrY/84K2P/OCtj/zgrY/84K2P/OCtj/zgrY/9CNw84K2P//5pD//+aQ///mkP//5pD//+aQ///mkP/6XAx/+lwMf/pcDH/6XAx/2s+gP/pcDH/6XAx/zgrY/9DNxA4K2P//5pD//+aQ///mkP//5pD//+aQ//pcDH/6XAx/+lwMf/pcDH/az6A/2s+gP9rPoD/az6A/+lwMf84K2P/RDYSOCtj/+lwMf/pcDH/6XAx/+lwMf/pcDH/6XAx/+lwMf/pcDH/6XAx/2s+gP9rPoD/az6A/2s+gP9rPoD/az6A/+lwMf84K2P/RTYSOCtj/+lwMf/pcDH/6XAx/+lwMf/pcDH/6XAx/+lwMf/pcDH/6XAx/2s+gP9rPoD/az6A/2s+gP9rPoD/6XAx/+lwMf84K2P/RjYROCtj/zgrY/84K2P/OCtj/+lwMf/pcDH/6XAx/+lwMf/pcDH/az6A/2s+gP9rPoD/az6A/zgrY/84K2P/6XAx/zgrY/9HOg44K2P/OCtj/zgrY/84K2P/OCtj/zgrY/84K2P/6XAx/+lwMf84K2P/6XAx/zgrY/84K2P/OCtj/0hBBzgrY/84K2P/OCtj//+aQ//pcDH/6XAx/zgrY/9JQwU4K2P//5pD/+lwMf/pcDH/OCtj/0pDBjgrY///mkP/6XAx/+lwMf/pcDH/OCtj/0tDBjgrY///mkP/6XAx/+lwMf/pcDH/OCtj/0xDBjgrY/9rPoD/az6A/2s+gP9rPoD/OCtj/01DBjgrY/9rPoD/az6A/2s+gP9rPoD/OCtj/05DBjgrY///mkP//5pD/2s+gP9rPoD/OCtj/09DBjgrY///mkP//5pD/2s+gP9rPoD/OCtj/1BDBjgrY///mkP//5pD/2s+gP9rPoD/OCtj/1FDBzgrY///mkP//5pD/2s+gP9rPoD/az6A/zgrY/9SQwc4K2P/6XAx/2s+gP9rPoD/az6A/2s+gP84K2P/U0MHOCtj/+lwMf9rPoD/az6A/2s+gP9rPoD/OCtj/1RDBzgrY//pcDH/6XAx/+lwMf9rPoD/6XAx/zgrY/9VRAU4K2P/6XAx/+lwMf/pcDH/OCtj/1ZFAzgrY//pcDH/OCtj/1dGATgrY/8="
        }
      ],
      "legs": [
        {
          "pixels": "XT0OnTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If9ePQ6dOyH//4gp//+IKf/saB3/7Ggd/8NGIP+dOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/189Dp07If//iCn//4gp/+xoHf/saB3/w0Yg/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/YD0OnTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/nTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9hPQ6dOyH//4gp//+IKf/saB3/7Ggd/8NGIP+dOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2I9Dp07If//iCn//4gp/+xoHf/saB3/w0Yg/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/Yz0OnTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/nTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9kPQ6dOyH//4gp//+IKf/saB3/7Ggd/8NGIP+dOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2U9Dp07If//iCn//4gp/+xoHf/saB3/w0Yg/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/Zj0OnTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/nTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9nPQ6dOyH//4gp//+IKf/saB3/7Ggd/8NGIP+dOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2g9Dp07If//iCn//4gp/+xoHf/saB3/w0Yg/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/aT0OnTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/nTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9qOhFPMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv+dOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2s5Ek8zLv+6rbv/uq27/7qtu/+6rbv/+e7n//nu5/9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/nTsh/2w4E08zLv+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/9PMy7/uq27/7qtu/+6rbv/uq27//nu5//57uf/+e7n//nu5/9qRTv/uq27/08zLv9tOBRPMy7/uq27//nu5//57uf/+e7n//nu5/9PMy7/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/akU7/2pFO/+6rbv/TzMu/244FE8zLv+6rbv/+e7n//nu5//57uf/+e7n/08zLv+6rbv/+e7n//nu5//57uf/+e7n//nu5//57uf/+e7n//nu5//57uf/+e7n/2pFO/9PMy7/bzgUTzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv8=",
          "clothMask": "XT0O//////////////////////////////////////////////////////////////////////////9ePQ7//////////////////////////////////////////////////////////////////////////189Dv//////////////////////////////////////////////////////////////////////////YD0O//////////////////////////////////////////////////////////////////////////9hPQ7//////////////////////////////////////////////////////////////////////////2I9Dv//////////////////////////////////////////////////////////////////////////Yz0O//////////////////////////////////////////////////////////////////////////9kPQ7//////////////////////////////////////////////////////////////////////////2U9Dv//////////////////////////////////////////////////////////////////////////Zj0O//////////////////////////////////////////////////////////////////////////9nPQ7//////////////////////////////////////////////////////////////////////////2g9Dv//////////////////////////////////////////////////////////////////////////aT0O//////////////////////////////////////////////////////////////////////////9qQwj//////////////////////////////////////////2tKAf////8=",
          "skinMask": ""
        },
        {
          "pixels": "XUIInTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If9eOhCdOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/XzoQnTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If+dOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2A6EJ07If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/nTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9hOhCdOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/YjoQnTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If+dOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2M6EJ07If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/nTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9kOhCdOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/ZToQnTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If+dOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2Y6EJ07If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/nTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9nOhCdOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/aDoQnTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If+dOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2k3E08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv+dOyH/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/507If9qNhRPMy7/uq27/7qtu/+6rbv/uq27//nu5//57uf/+e7n//nu5/9qRTv/uq27/08zLv+6rbv/+e7n//nu5//57uf/+e7n/2pFO/+6rbv/TzMu/2s1Fk8zLv+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/9qRTv/akU7/7qtu/9PMy7/uq27/7qtu/+6rbv/uq27/2pFO/9qRTv/uq27/08zLv9sNRZPMy7/uq27//nu5//57uf/+e7n//nu5/+6rbv/uq27/7qtu/+6rbv/akU7/2pFO/9qRTv/TzMu/7qtu/+6rbv/uq27/7qtu/9qRTv/akU7/2pFO/9PMy7/bTUWTzMu/7qtu/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/uq27/2pFO/9qRTv/akU7/08zLv+6rbv/uq27/7qtu/+6rbv/akU7/2pFO/9qRTv/TzMu/241Fk8zLv+6rbv/+e7n//nu5//57uf/+e7n//nu5//57uf/+e7n//nu5//57uf/+e7n/2pFO/9PMy7/+e7n//nu5//57uf/+e7n//nu5//57uf/akU7/08zLv9vNRZPMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/",
          "clothMask": "XUII//////////////////////////////////////////9eOhD/////////////////////////////////////////////////////////////////////////////////////XzoQ/////////////////////////////////////////////////////////////////////////////////////2A6EP////////////////////////////////////////////////////////////////////////////////////9hOhD/////////////////////////////////////////////////////////////////////////////////////YjoQ/////////////////////////////////////////////////////////////////////////////////////2M6EP////////////////////////////////////////////////////////////////////////////////////9kOhD/////////////////////////////////////////////////////////////////////////////////////ZToQ/////////////////////////////////////////////////////////////////////////////////////2Y6EP////////////////////////////////////////////////////////////////////////////////////9nOhD/////////////////////////////////////////////////////////////////////////////////////aDoQ/////////////////////////////////////////////////////////////////////////////////////2lBAf////9pSQH/////",
          "skinMask": ""
        },
        {
          "pixels": "XUAInTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If9eQAidOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/19ACJ07If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/YEAJnTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/YUAJnTsh/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/YkAJnTsh/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/Y0AJnTsh/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/ZEAJnTsh/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/ZUAJnTsh/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/ZkAJnTsh/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/Z0AJnTsh/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/aD4LTzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/507If9pPQxPMy7/uq27/7qtu/+6rbv/uq27//nu5//57uf/+e7n//nu5/9qRTv/uq27/08zLv9qPA5PMy7/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/akU7/2pFO/+6rbv/TzMu/2s8Dk8zLv+6rbv/+e7n//nu5//57uf/+e7n/7qtu/+6rbv/uq27/7qtu/9qRTv/akU7/2pFO/9PMy7/bDsPTzMu/08zLv+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/9qRTv/akU7/2pFO/9PMy7/bTsPTzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/bjsOTzMu/7qtu//57uf/+e7n//nu5//57uf/+e7n//nu5//57uf/+e7n//nu5//57uf/+e7n/08zLv9vOw5PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/w==",
          "clothMask": "XUAI//////////////////////////////////////////9eQAj//////////////////////////////////////////19ACP//////////////////////////////////////////YEAJ////////////////////////////////////////////////YUAJ////////////////////////////////////////////////YkAJ////////////////////////////////////////////////Y0AJ////////////////////////////////////////////////ZEAJ////////////////////////////////////////////////ZUAJ////////////////////////////////////////////////ZkAJ////////////////////////////////////////////////Z0AJ////////////////////////////////////////////////aEgB/////w==",
          "skinMask": ""
        },
        {
          "pixels": "XTsInTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If9eOwidOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/15ECJ07If+dOyH/nTsh/507If+dOyH/nTsh/507If+dOyH/XzsInTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9fRAidOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2A7CJ07If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/YEQInTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9hOwidOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2FECJ07If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/YjsInTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9iRAidOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2M7CJ07If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/Y0QInTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9kOwidOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2RECJ07If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/ZTsInTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9lRAidOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2Y7CJ07If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/ZkQInTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9nOwidOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2dECJ07If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/aDsInTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If9oRAidOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/2k7EZ07If//iCn//4gp/+xoHf/saB3/w0Yg/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv+dOyH/ajgUTzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/uq27/7qtu/+6rbv/uq27//nu5//57uf/+e7n//nu5/9qRTv/uq27/08zLv9rNxZPMy7/uq27/7qtu/+6rbv/uq27//nu5//57uf/+e7n/08zLv+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/9qRTv/akU7/7qtu/9PMy7/bDYXTzMu/7qtu/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/TzMu/7qtu//57uf/+e7n//nu5//57uf/uq27/7qtu/+6rbv/uq27/2pFO/9qRTv/akU7/08zLv9tNhdPMy7/uq27//nu5//57uf/+e7n//nu5/+6rbv/uq27/7qtu/9PMy7/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/akU7/2pFO/9qRTv/TzMu/242F08zLv+6rbv/+e7n//nu5//57uf/+e7n//nu5//57uf/+e7n/08zLv+6rbv/+e7n//nu5//57uf/+e7n//nu5//57uf/+e7n//nu5//57uf/+e7n/2pFO/9PMy7/bzYXTzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv8=",
          "clothMask": "XTsI//////////////////////////////////////////9eOwj//////////////////////////////////////////15ECP//////////////////////////////////////////XzsI//////////////////////////////////////////9fRAj//////////////////////////////////////////2A7CP//////////////////////////////////////////YEQI//////////////////////////////////////////9hOwj//////////////////////////////////////////2FECP//////////////////////////////////////////YjsI//////////////////////////////////////////9iRAj//////////////////////////////////////////2M7CP//////////////////////////////////////////Y0QI//////////////////////////////////////////9kOwj//////////////////////////////////////////2RECP//////////////////////////////////////////ZTsI//////////////////////////////////////////9lRAj//////////////////////////////////////////2Y7CP//////////////////////////////////////////ZkQI//////////////////////////////////////////9nOwj//////////////////////////////////////////2dECP//////////////////////////////////////////aDsI//////////////////////////////////////////9oRAj//////////////////////////////////////////2k7Bv///////////////////////////////2lLAf////8=",
          "skinMask": ""
        },
        {
          "pixels": "XT8InTsh/507If+dOyH/nTsh/507If+dOyH/nTsh/507If9ePwqdOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/507If+dOyH/Xz8KnTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If/DRiD/nTsh/2A/Cp07If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/w0Yg/507If9hPwqdOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/8NGIP+dOyH/Yj8KnTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If/DRiD/nTsh/2M/Cp07If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/w0Yg/507If9kPwqdOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/8NGIP+dOyH/ZT8KnTsh//+IKf//iCn/7Ggd/+xoHf/DRiD/w0Yg/507If/DRiD/nTsh/2Y/Cp07If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/w0Yg/507If9nPwqdOyH//4gp//+IKf/saB3/7Ggd/8NGIP/DRiD/nTsh/8NGIP+dOyH/aD4LTzMu/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/TzMu/507If9pPQxPMy7/uq27/507If//iCn//4gp/+xoHf/saB3/w0Yg/8NGIP+dOyH/uq27/08zLv9qPA5PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/nTsh/2pFO/+6rbv/TzMu/2s7D08zLv+6rbv/uq27/7qtu/+6rbv/+e7n//nu5//57uf/+e7n/2pFO/+6rbv/TzMu/2pFO/9qRTv/TzMu/2w6EE8zLv+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/+6rbv/uq27/7qtu/9qRTv/akU7/7qtu/9PMy7/akU7/08zLv9tOhBPMy7/uq27//nu5//57uf/+e7n//nu5/+6rbv/uq27/7qtu/+6rbv/akU7/2pFO/9qRTv/TzMu/2pFO/9PMy7/bjoQTzMu/7qtu//57uf/+e7n//nu5//57uf/+e7n//nu5//57uf/+e7n//nu5//57uf/akU7/08zLv9qRTv/TzMu/286EE8zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv9PMy7/TzMu/08zLv8=",
          "clothMask": "XT8I//////////////////////////////////////////9ePwr/////////////////////////////////////////////////////Xz8K/////////////////////////////////////////////////////2A/Cv////////////////////////////////////////////////////9hPwr/////////////////////////////////////////////////////Yj8K/////////////////////////////////////////////////////2M/Cv////////////////////////////////////////////////////9kPwr/////////////////////////////////////////////////////ZT8K/////////////////////////////////////////////////////2Y/Cv////////////////////////////////////////////////////9nPwr/////////////////////////////////////////////////////aD8I//////////////////////////////////////////9oSAH/////aT8I//////////////////////////////////////////9qRgH/////",
          "skinMask": ""
        }
      ]
    },
    "TW": {
      "layers": [
        {
          "slot": "hair",
          "pixels": ""
        },
        {
          "slot": "skin",
          "pixels": "PjsMpGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv+ka07/PzsMpGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/3ZqF/92ahf+ka07/QDsMpGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/3ZqF/92ahf+ka07/QTsMpGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/3ZqF/92ahf+ka07/QjsMpGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/3ZqF/92ahf+ka07/QzsMpGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/3ZqF/92ahf+ka07/RDoOpGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/92ahf/dmoX/3ZqF/6RrTv9FOg6ka07//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/3ZqF/92ahf/dmoX/pGtO/0Y6DqRrTv/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/dmoX/3ZqF/92ahf+ka07/RzoOpGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/92ahf/dmoX/3ZqF/6RrTv9IOg6ka07//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/3ZqF/92ahf/dmoX/pGtO/0k6DqRrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv+ka07/"
        },
        {
          "slot": "cloth",
          "pixels": "Qz8GrVN+/61Tfv+tU37/rVN+/61Tfv+tU37/RDoNrVN+/61Tfv+tU37/rVN+/61Tfv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv+tU37/rVN+/0U5EK1Tfv/pmrr/6Zq6//e90f/3vdH/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/rVN+/61Tfv9GORGtU37/973R//e90f/3vdH/973R/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/rVN+/0c4Eq1Tfv/pmrr/973R//e90f/3vdH/973R/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/9aAov/pmrr/rVN+/0g3FK1Tfv/pmrr/973R//e90f/3vdH/973R//e90f/pmrr/6Zq6/+mauv/3vdH/6Zq6/+mauv/pmrr/6Zq6/+mauv/WgKL/1oCi/+mauv+tU37/STcUrVN+/+mauv/pmrr/973R//e90f/3vdH/973R/+mauv/pmrr/973R/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/9aAov/WgKL/1oCi/61Tfv9KNhWtU37/6Zq6/+mauv/pmrr/973R//e90f/3vdH/973R//e90f/3vdH/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/1oCi/9aAov/WgKL/1oCi/61Tfv9LNhatU37/6Zq6/+mauv/pmrr/973R//e90f/3vdH/973R/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/1oCi/9aAov/WgKL/1oCi/9aAov+tU37/TDYWrVN+/+mauv/pmrr/6Zq6//e90f/3vdH/973R//e90f/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/9aAov/WgKL/1oCi/9aAov/WgKL/rVN+/002Fq1Tfv/pmrr/6Zq6/+mauv/3vdH/973R//e90f/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/WgKL/1oCi/9aAov/WgKL/1oCi/61Tfv9ONhetU37/6Zq6/+mauv/pmrr/973R//e90f/3vdH/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/1oCi/9aAov/WgKL/1oCi/9aAov/pmrr/rVN+/082F61Tfv/pmrr/6Zq6//e90f/3vdH/973R//e90f/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/WgKL/1oCi/9aAov/WgKL/1oCi/+mauv+tU37/UDYXrVN+/+mauv/pmrr/973R//e90f/3vdH/973R/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/9aAov/WgKL/1oCi/9aAov/WgKL/6Zq6/61Tfv9RNhetU37/6Zq6/+mauv/3vdH/973R//e90f/3vdH/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/1oCi/9aAov/WgKL/1oCi/9aAov/pmrr/rVN+/1I2F61Tfv/pmrr/6Zq6//e90f/3vdH/973R//e90f/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/WgKL/1oCi/9aAov/WgKL/1oCi/+mauv+tU37/UzYXrVN+/+mauv/pmrr/973R//e90f/3vdH/973R/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/1oCi/9aAov/WgKL/1oCi/9aAov/WgKL/6Zq6/61Tfv9UNhetU37/6Zq6/+mauv/3vdH/973R//e90f/3vdH/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/WgKL/1oCi/9aAov/WgKL/1oCi/9aAov/pmrr/rVN+/1U2Fq1Tfv/pmrr/6Zq6//e90f/3vdH/973R//e90f/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/9aAov/WgKL/1oCi/9aAov/WgKL/1oCi/61Tfv9WNhatU37/6Zq6/+mauv/3vdH/973R//e90f/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/pmrr/6Zq6/+mauv/WgKL/1oCi/9aAov/WgKL/1oCi/9aAov+tU37/VzYWrVN+/2lDM/9pQzP/aUMz/2lDM/9pQzP/3J1I/9ydSP/cnUj/aUMz/2lDM/9pQzP/aUMz/2lDM/9pQzP/aUMz/2lDM/9pQzP/aUMz/2lDM//WgKL/rVN+/1g3FWlDM/9pQzP/aUMz/2lDM/9pQzP/3J1I/9ydSP/cnUj/aUMz/2lDM/9pQzP/aUMz/2lDM/9pQzP/aUMz/2lDM/9pQzP/aUMz/2lDM//WgKL/rVN+/1k3FWlDM/9pQzP/aUMz/2lDM/9pQzP/3J1I/9ydSP/cnUj/aUMz/2lDM/9pQzP/aUMz/2lDM/9pQzP/aUMz/2lDM/9pQzP/aUMz/2lDM//WgKL/rVN+/1o2FoIdSP/DM2b/wzNm/+JZh//iWYf/4lmH/+JZh//DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/6knWP+pJ1j/qSdY/6knWP/DM2b/gh1I/61Tfv9bNhWCHUj/wzNm/+JZh//iWYf/4lmH/+JZh//DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/qSdY/6knWP+pJ1j/qSdY/4IdSP9cNhaCHUj/wzNm/+JZh//iWYf/4lmH/+JZh//DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/qSdY/6knWP+pJ1j/qSdY/8MzZv+CHUj/XTUXgh1I/8MzZv/DM2b/4lmH/+JZh//iWYf/4lmH/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv+pJ1j/qSdY/6knWP+pJ1j/wzNm/4IdSP9eNReCHUj/wzNm/+JZh//iWYf/4lmH/+JZh//iWYf/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/6knWP+pJ1j/qSdY/6knWP+pJ1j/gh1I/180GYIdSP/DM2b/wzNm/+JZh//iWYf/4lmH/+JZh//DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/6knWP+pJ1j/qSdY/6knWP+pJ1j/wzNm/4IdSP9gNBmCHUj/wzNm/8MzZv/iWYf/4lmH/+JZh//iWYf/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/qSdY/6knWP+pJ1j/qSdY/6knWP+CHUj/YTMbgh1I/8MzZv/DM2b/4lmH/+JZh//iWYf/4lmH/+JZh//DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv+pJ1j/qSdY/6knWP+pJ1j/qSdY/8MzZv+CHUj/YjMbgh1I/8MzZv/DM2b/4lmH/+JZh//iWYf/4lmH/+JZh//DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv+pJ1j/qSdY/6knWP+pJ1j/qSdY/6knWP+CHUj/YzMcgh1I/8MzZv/DM2b/4lmH/+JZh//iWYf/4lmH/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv+pJ1j/qSdY/6knWP+pJ1j/qSdY/6knWP/DM2b/gh1I/2QyHYIdSP/DM2b/wzNm/+JZh//iWYf/4lmH/+JZh//iWYf/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv+pJ1j/qSdY/6knWP+pJ1j/qSdY/8MzZv+CHUj/ZTIegh1I/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/6knWP+pJ1j/qSdY/6knWP+pJ1j/qSdY/8MzZv+CHUj/ZjMcgh1I/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv/DM2b/wzNm/8MzZv+CHUj/gh1I/2c0GYIdSP+CHUj/gh1I/4IdSP+CHUj/gh1I/4IdSP+CHUj/gh1I/4IdSP+CHUj/gh1I/4IdSP+CHUj/gh1I/4IdSP+CHUj/gh1I/4IdSP+CHUj/gh1I/4IdSP+CHUj/gh1I/4IdSP8="
        },
        {
          "slot": "skin",
          "pixels": "U0YGpGtO/6RrTv+ka07/pGtO/6RrTv+ka07/VEYGpGtO//zMtP/8zLT//My0//zMtP+ka07/VUUHpGtO//zMtP/+2MP//tjD//zMtP/dmoX/pGtO/1ZFCKRrTv/8zLT//tjD//7Yw//8zLT/3ZqF/92ahf+ka07/V0UIpGtO//zMtP/+2MP//tjD//zMtP/dmoX/3ZqF/6RrTv9YRQika07//My0//zMtP/8zLT//My0/92ahf/dmoX/pGtO/1lGB6RrTv/8zLT//My0//zMtP/dmoX//My0/6RrTv9aRwWka07/pGtO//zMtP/8zLT/pGtO/1tJAqRrTv+ka07/"
        },
        {
          "slot": "cloth",
          "pixels": "R0UCrVN+/61Tfv9IRQStU37/6Zq6/61Tfv+tU37/SUUFrVN+/+mauv/pmrr/6Zq6/61Tfv9KRQWtU37/973R/+mauv/pmrr/rVN+/0tEB61Tfv/pmrr/973R//e90f/pmrr/6Zq6/61Tfv9MRAetU37/6Zq6//e90f/3vdH/6Zq6/9aAov+tU37/TUQIrVN+/+mauv/3vdH/973R/+mauv/WgKL/6Zq6/61Tfv9ORAitU37/6Zq6/+mauv/3vdH/973R/9aAov/WgKL/rVN+/09ECa1Tfv/pmrr/6Zq6//e90f/3vdH/1oCi/9aAov/WgKL/rVN+/1BECa1Tfv/pmrr/6Zq6//e90f/3vdH/1oCi/9aAov/WgKL/rVN+/1FFCK1Tfv/pmrr/6Zq6/+mauv/WgKL/1oCi/9aAov+tU37/UkUHrVN+/+mauv/pmrr/6Zq6/9aAov/WgKL/rVN+/1NFB61Tfv/pmrr/6Zq6/+mauv/WgKL/1oCi/61Tfv9URgatU37/rVN+/61Tfv+tU37/rVN+/61Tfv9bPQGpJ1j/W0UBqSdY/1w9AaknWP9cRQGpJ1j/XTwBqSdY/11GAaknWP9ePAGpJ1j/XkYBqSdY/188AaknWP9fRwGpJ1j/YDwBqSdY/2BHAaknWP9hOwGpJ1j/YUgBqSdY/2I7AaknWP9iSAGpJ1j/YzsBqSdY/2NJAaknWP9kOgGpJ1j/ZEkBqSdY/2U6AaknWP9lSgGpJ1j/ZkoBqSdY/w=="
        },
        {
          "slot": "skin",
          "pixels": "HUEDpGtO/6RrTv+ka07/Hj0JpGtO/6RrTv+ka07/pGtO//zMtP/8zLT//My0/6RrTv+ka07/HzkQpGtO/6RrTv+ka07/pGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/6RrTv+ka07/pGtO/yA2FaRrTv+ka07/pGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+ka07/pGtO/yE1F6RrTv/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+ka07/IjQZpGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/pGtO/yMzGqRrTv/8zLT//My0//zMtP/8zLT//tjD//7Yw//+2MP//tjD//7Yw//+2MP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+ka07/JDMbpGtO//zMtP/8zLT//My0//7Yw//+2MP//tjD//7Yw//+2MP//tjD//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+ka07/JTIcpGtO//zMtP/8zLT//My0//7Yw//+2MP//tjD//7Yw//+2MP//tjD//7Yw//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/pGtO/yYxHqRrTv/8zLT//My0//zMtP/+2MP//tjD//7Yw//+2MP//tjD//7Yw//+2MP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/pGtO/ycxHqRrTv/8zLT//My0//7Yw//+2MP//tjD//7Yw//+2MP//tjD//7Yw//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/92ahf/8zLT/pGtO/ygwIKRrTv/8zLT//My0//zMtP/+2MP//tjD//7Yw//+2MP//tjD//7Yw//+2MP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/dmoX/3ZqF//zMtP+ka07/KTAgpGtO//zMtP/8zLT//My0//7Yw//+2MP//tjD//7Yw//+2MP//tjD//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/92ahf/dmoX/3ZqF/6RrTv8qMCCka07//My0//zMtP/8zLT//tjD//7Yw//+2MP//tjD//7Yw//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/3ZqF/92ahf/dmoX/pGtO/yswIKRrTv/8zLT//My0//zMtP/+2MP//tjD//7Yw//+2MP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/dmoX/3ZqF/92ahf+ka07/LDAgpGtO//zMtP/8zLT//My0//7Yw//+2MP//tjD//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/92ahf/dmoX/3ZqF/6RrTv8tMCCka07//My0//zMtP/8zLT//tjD//7Yw//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/3ZqF/92ahf/dmoX/pGtO/y4wIKRrTv/8zLT//My0//zMtP/+2MP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/92ahf/dmoX/3ZqF/92ahf+ka07/LzAgpGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/3ZqF/92ahf+ka07/pGtO/6RrTv8wMCCka07//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+ka07/pGtO//zMtP/8zLT/pGtO/zEwIaRrTv/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/6RrTv/8zLT//My0//zMtP/8zLT/pGtO/zIwIaRrTv/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/6RrTv/8zLT//My0/92ahf/8zLT/pGtO/zMvIqRrTv/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+ka07//My0//zMtP/dmoX/3ZqF/6RrTv80LyKka07//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/pGtO//zMtP/8zLT/3ZqF/92ahf+ka07/NTAgpGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/pGtO//zMtP/dmoX/3ZqF/6RrTv82MCCka07//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+ka07//My0/92ahf/dmoX/pGtO/zcwIKRrTv/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/3ZqF/6RrTv/8zLT/3ZqF//zMtP+ka07/ODAfpGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/92ahf/dmoX/3ZqF/6RrTv/8zLT/pGtO/zkwH6RrTv/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/92ahf/dmoX/3ZqF/92ahf/dmoX/pGtO/6RrTv86MB6ka07//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/92ahf/dmoX/3ZqF/92ahf/dmoX/3ZqF/6RrTv87MB6ka07//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/3ZqF/92ahf/dmoX/3ZqF/92ahf/dmoX//My0/6RrTv88MRyka07//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/dmoX/3ZqF/92ahf/dmoX/3ZqF//zMtP+ka07/PTIapGtO/6RrTv/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/dmoX/3ZqF/92ahf/dmoX//My0/6RrTv8+NBeka07/pGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/dmoX/3ZqF//zMtP+ka07/pGtO/z82E6RrTv/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/dmoX//My0/6RrTv9ANxGka07/pGtO//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/pGtO/0E5DqRrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv+ka07/"
        },
        {
          "slot": "fixed",
          "pixels": "LTgFvEp2/7xKdv+8Snb/vEp2/7xKdv8uNgK8Snb/vEp2/y49ArxKdv+8Snb/MDgFSSQ6/0kkOv9JJDr/SSQ6/0kkOv8xNghJJDr/SSQ6/0kkOv9JJDr/nSde/0kkOv9JJDr/SSQ6/zI1CkkkOv9JJDr/SSQ6/0kkOv+dJ17///v6///7+v+dJ17/SSQ6/0kkOv8zNAtJJDr/SSQ6/0kkOv9JJDr/nSde/50nXv//+/r///v6/50nXv9JJDr/SSQ6/zQ1C0kkOv//9O7/SSQ6/50nXv+dJ17/nSde/50nXv+dJ17/nSde/0kkOv9JJDr/NS8B3ZqF/zU1Cv/07v//9O7/SSQ6/50nXv//+/r/nSde/50nXv+dJ17/nSde///07v82Ngn/9O7/SSQ6/50nXv+dJ17/nSde/+FMkf+dJ17/nSde///07v83Ngn/9O7/SSQ6/50nXv/hTJH/4UyR/+FMkf/hTJH/nSde///07v84Ngj/9O7/SSQ6/50nXv/hTJH/4UyR/+FMkf/hTJH/SSQ6/zkzC/+puv//qbr//6m6//+puv//9O7/SSQ6//+DtP//g7T//4O0/+FMkf//9O7/OjME/6m6//+puv//qbr//6m6/z0xBKRrTv+ka07/pGtO/6RrTv8="
        },
        {
          "slot": "hair",
          "pixels": "Fj0FtEBu/7RAbv+0QG7/tEBu/7RAbv8XOg20QG7/tEBu/7RAbv/tdp3/7Xad/+12nf/tdp3/7Xad/7RAbv+0QG7/tEBu/7RAbv+0QG7/GDcStEBu/7RAbv+0QG7/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/7RAbv+0QG7/GTUVtEBu/7RAbv/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf//wNP//8DT///A0//tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf+0QG7/GjQYtEBu/+12nf/tdp3/7Xad/+12nf/tdp3//8DT///A0///wNP//8DT///A0///wNP//8DT///A0///wNP/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/7RAbv+0QG7/GzMatEBu/+12nf/tdp3/7Xad///A0///wNP//8DT///A0///wNP//8DT///A0///wNP//8DT///A0///wNP/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/7RAbv8cMhy0QG7/7Xad/+12nf/tdp3//8DT///A0///wNP//8DT///A0///wNP//8DT///A0///wNP/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/8ZKdv/tdp3/7Xad/+12nf+0QG7/HTEetEBu/+12nf/tdp3/7Xad///A0///wNP//8DT///A0///wNP//8DT///A0//tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/xkp2/8ZKdv/tdp3/7Xad/+12nf+0QG7/HjAftEBu/+12nf/tdp3/7Xad///A0///wNP//8DT///A0///wNP//8DT///A0//GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/8ZKdv/GSnb/xkp2/+12nf/tdp3/tEBu/x8wILRAbv/tdp3/7Xad///A0///wNP//8DT///A0///wNP//8DT/8ZKdv/GSnb/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/GSnb/xkp2/8ZKdv/GSnb/7Xad/+12nf+0QG7/IC8itEBu/+12nf/tdp3//8DT///A0///wNP//8DT///A0//GSnb/xkp2/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/GSnb/xkp2/8ZKdv/GSnb/xkp2/+12nf/tdp3/tEBu/yEvIrRAbv/tdp3/7Xad///A0///wNP//8DT///A0//GSnb//8DT/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/7RAbv+0QG7/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/7Xad/7RAbv8iLxK0QG7/7Xad/+12nf//wNP//8DT///A0///wNP//8DT/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/7RAbv8iQw60QG7/7Xad/+12nf/tdp3/7Xad/+12nf/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/tdp3/tEBu/yMuErRAbv/tdp3/7Xad///A0///wNP//8DT///A0///wNP/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf/tdp3/tEBu/yNEDbRAbv/tdp3/7Xad/+12nf/tdp3/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/7Xad/7RAbv8kLhG0QG7/7Xad/+12nf//wNP//8DT///A0//tdp3/7Xad/+12nf/tdp3/tEBu/7RAbv/tdp3/7Xad/+12nf/tdp3/tEBu/yRFDLRAbv/tdp3/7Xad/+12nf/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/tdp3/tEBu/yUuCrRAbv/tdp3/7Xad///A0///wNP/7Xad/+12nf/tdp3/7Xad/7RAbv8lOgS0QG7/7Xad/+12nf+0QG7/JUYLtEBu/+12nf/tdp3/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/7Xad/7RAbv8mLgm0QG7/7Xad/+12nf//wNP/7Xad/+12nf/tdp3/7Xad/7RAbv8mOgO0QG7/7Xad/7RAbv8mRwu0QG7/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/tdp3/tEBu/ycuCLRAbv/tdp3/7Xad/+12nf/tdp3/7Xad/+12nf+0QG7/JzoCtEBu/7RAbv8nSAq0QG7/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/+12nf+0QG7/KC0ItEBu/+12nf/tdp3/7Xad/+12nf/tdp3/7Xad/7RAbv8oSAq0QG7/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/xkp2/+12nf+0QG7/KS0HtEBu/+12nf/tdp3/7Xad/+12nf/tdp3/tEBu/ylICrRAbv/tdp3/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/7Xad/7RAbv8qLQa0QG7/7Xad/+12nf/tdp3/7Xad/7RAbv8qSQm0QG7/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/GSnb/7Xad/7RAbv8rLQW0QG7/7Xad/+12nf/tdp3/tEBu/ytJCbRAbv/GSnb/xkp2/8ZKdv/GSnb/xkp2/8ZKdv/tdp3/tEBu/ywuA7RAbv+0QG7/tEBu/yxKCLRAbv/GSnb/xkp2/8ZKdv/GSnb/xkp2/+12nf+0QG7/LUoItEBu/8ZKdv/GSnb/xkp2/8ZKdv/tdp3/7Xad/7RAbv8uSgi0QG7/xkp2/8ZKdv/GSnb/xkp2/+12nf/tdp3/tEBu/y9JCLRAbv/tdp3/xkp2/8ZKdv/GSnb/xkp2/+12nf+0QG7/MEkItEBu/+12nf/GSnb/xkp2/8ZKdv/GSnb/7Xad/7RAbv8xSQi0QG7/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/tdp3/tEBu/zJJCLRAbv/tdp3/xkp2/8ZKdv/GSnb/7Xad/+12nf+0QG7/M0kItEBu/+12nf/GSnb/xkp2/8ZKdv/tdp3/7Xad/7RAbv80SAm0QG7/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/tdp3/7Xad/7RAbv81SAi0QG7/7Xad/8ZKdv/GSnb/xkp2/8ZKdv/tdp3/tEBu/zZICLRAbv/tdp3/xkp2/8ZKdv/GSnb/7Xad/+12nf+0QG7/N0gHtEBu/+12nf/GSnb/xkp2/+12nf/tdp3/tEBu/zhIB7RAbv/tdp3/xkp2/+12nf/tdp3/7Xad/7RAbv85SAa0QG7/7Xad/+12nf/tdp3/7Xad/7RAbv86SAa0QG7/7Xad/+12nf/tdp3/7Xad/7RAbv87SQS0QG7/7Xad/+12nf+0QG7/PEkDtEBu/7RAbv+0QG7/PUkBtEBu/w=="
        },
        {
          "slot": "fixed",
          "pixels": ""
        },
        {
          "slot": "hair",
          "pixels": "OEwDtEBu/7RAbv+0QG7/OUkHtEBu/7RAbv+0QG7//8DT/+12nf/tdp3/tEBu/zpICbRAbv/tdp3//8DT///A0///wNP//8DT/8ZKdv/tdp3/tEBu/ztICrRAbv/tdp3/7Xad///A0//tdp3/xkp2/8ZKdv/GSnb/7Xad/7RAbv88SQi0QG7/7Xad/+12nf/GSnb/tEBu/7RAbv+0QG7/tEBu/z1KB7RAbv+0QG7/tEBu///A0//tdp3/7Xad/7RAbv8+SQm0QG7/7Xad///A0///wNP//8DT///A0//GSnb/7Xad/7RAbv8/SQq0QG7/7Xad/+12nf//wNP/7Xad/8ZKdv/GSnb/xkp2/+12nf+0QG7/QEoItEBu/7RAbv+0QG7/tEBu/8ZKdv/GSnb/xkp2/7RAbv9BSAm0QG7/tEBu/7RAbv//wNP/7Xad/+12nf+0QG7/xkp2/7RAbv9CRwm0QG7/7Xad///A0///wNP//8DT///A0//GSnb/7Xad/7RAbv9DRwq0QG7/7Xad/+12nf//wNP/7Xad/8ZKdv/GSnb/xkp2/+12nf+0QG7/REgItEBu/+12nf/tdp3/tEBu/7RAbv+0QG7/xkp2/7RAbv9FSAe0QG7/tEBu/7RAbv//wNP/7Xad/+12nf+0QG7/RkcJtEBu/+12nf//wNP//8DT///A0///wNP/xkp2/+12nf+0QG7/R0cKtEBu/+12nf/tdp3//8DT/+12nf/GSnb/xkp2/8ZKdv/tdp3/tEBu/0hICLRAbv+0QG7/tEBu/7RAbv/GSnb/xkp2/8ZKdv+0QG7/SUYJtEBu/7RAbv+0QG7//8DT/+12nf/tdp3/tEBu/8ZKdv+0QG7/SkUJtEBu/+12nf//wNP//8DT///A0///wNP/xkp2/+12nf+0QG7/S0UKtEBu/+12nf/tdp3//8DT/+12nf/GSnb/xkp2/8ZKdv/tdp3/tEBu/0xGCLRAbv/tdp3/7Xad/7RAbv+0QG7/tEBu/8ZKdv+0QG7/TUYHtEBu/7RAbv+0QG7//8DT/+12nf/tdp3/tEBu/05FCbRAbv/tdp3//8DT///A0///wNP//8DT/8ZKdv/tdp3/tEBu/09FCrRAbv/tdp3/7Xad///A0//tdp3/xkp2/8ZKdv/GSnb/7Xad/7RAbv9QRgi0QG7/tEBu/7RAbv+0QG7/xkp2/8ZKdv/GSnb/tEBu/1FECbRAbv+0QG7/tEBu///A0//tdp3/7Xad/7RAbv/GSnb/tEBu/1JDCbRAbv/tdp3//8DT///A0///wNP//8DT/8ZKdv/tdp3/tEBu/1NDCrRAbv/tdp3/7Xad///A0//tdp3/xkp2/8ZKdv/GSnb/7Xad/7RAbv9URAi0QG7/7Xad/+12nf/GSnb/xkp2/8ZKdv/GSnb/tEBu/1VFBrRAbv/tdp3/xkp2/8ZKdv/GSnb/tEBu/1ZGBLRAbv+0QG7/xkp2/7RAbv9XSAG0QG7/"
        },
        {
          "slot": "fixed",
          "pixels": "VUgFqSdY/6knWP+pJ1j/qSdY/6knWP9WSAWpJ1j/qSdY/6knWP+pJ1j/qSdY/w=="
        }
      ],
      "legs": [
        {
          "pixels": "XT0OpGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv9ePQ6ka07//tjD//7Yw//8zLT//My0/92ahf+ka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/189DqRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/YD0OpGtO//7Yw//+2MP//My0//zMtP/dmoX/pGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9hPQ6ka07//tjD//7Yw//8zLT//My0/92ahf+ka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2I9DqRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/Yz0OpGtO//7Yw//+2MP//My0//zMtP/dmoX/pGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9kPQ6ka07//tjD//7Yw//8zLT//My0/92ahf+ka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2U9DqRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/Zj0OpGtO//7Yw//+2MP//My0//zMtP/dmoX/pGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9nPQ6ka07//tjD//7Yw//8zLT//My0/92ahf+ka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2g9DqRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/aT0OpGtO//7Yw//+2MP//My0//zMtP/dmoX/pGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9qOhFUKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/+ka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2s5ElQpN/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/pGtO/2w4E1QpN/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf9UKTf/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf95LkP/nz5V/1QpN/9tOBRUKTf/nz5V/9lyhf/ZcoX/2XKF/9lyhf9UKTf/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/eS5D/3kuQ/+fPlX/VCk3/244FFQpN/+fPlX/nz5V/58+Vf+fPlX/nz5V/1QpN/+fPlX/2XKF/9lyhf/ZcoX/2XKF/58+Vf+fPlX/nz5V/58+Vf95LkP/eS5D/3kuQ/9UKTf/bzgUVCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/8=",
          "clothMask": "",
          "skinMask": "XT0O//////////////////////////////////////////////////////////////////////////9ePQ7//////////////////////////////////////////////////////////////////////////189Dv//////////////////////////////////////////////////////////////////////////YD0O//////////////////////////////////////////////////////////////////////////9hPQ7//////////////////////////////////////////////////////////////////////////2I9Dv//////////////////////////////////////////////////////////////////////////Yz0O//////////////////////////////////////////////////////////////////////////9kPQ7//////////////////////////////////////////////////////////////////////////2U9Dv//////////////////////////////////////////////////////////////////////////Zj0O//////////////////////////////////////////////////////////////////////////9nPQ7//////////////////////////////////////////////////////////////////////////2g9Dv//////////////////////////////////////////////////////////////////////////aT0O//////////////////////////////////////////////////////////////////////////9qQwj//////////////////////////////////////////2tKAf////8="
        },
        {
          "pixels": "XUIIpGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv9eOhCka07/pGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/XzoQpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv+ka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2A6EKRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/pGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9hOhCka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/YjoQpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv+ka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2M6EKRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/pGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9kOhCka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/ZToQpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv+ka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2Y6EKRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/pGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9nOhCka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/aDoQpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv+ka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2k3E1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/+ka07/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/6RrTv9qNhRUKTf/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf95LkP/nz5V/1QpN/+fPlX/nz5V/58+Vf+fPlX/nz5V/3kuQ/+fPlX/VCk3/2s1FlQpN/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf95LkP/eS5D/58+Vf9UKTf/nz5V/58+Vf+fPlX/nz5V/3kuQ/95LkP/nz5V/1QpN/9sNRZUKTf/nz5V/9lyhf/ZcoX/2XKF/9lyhf+fPlX/nz5V/58+Vf+fPlX/eS5D/3kuQ/95LkP/VCk3/58+Vf+fPlX/nz5V/58+Vf95LkP/eS5D/3kuQ/9UKTf/bTUWVCk3/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/3kuQ/95LkP/eS5D/1QpN/+fPlX/nz5V/58+Vf+fPlX/eS5D/3kuQ/95LkP/VCk3/241FlQpN/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf95LkP/eS5D/3kuQ/9UKTf/nz5V/58+Vf+fPlX/nz5V/3kuQ/95LkP/eS5D/1QpN/9vNRZUKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/",
          "clothMask": "",
          "skinMask": "XUII//////////////////////////////////////////9eOhD/////////////////////////////////////////////////////////////////////////////////////XzoQ/////////////////////////////////////////////////////////////////////////////////////2A6EP////////////////////////////////////////////////////////////////////////////////////9hOhD/////////////////////////////////////////////////////////////////////////////////////YjoQ/////////////////////////////////////////////////////////////////////////////////////2M6EP////////////////////////////////////////////////////////////////////////////////////9kOhD/////////////////////////////////////////////////////////////////////////////////////ZToQ/////////////////////////////////////////////////////////////////////////////////////2Y6EP////////////////////////////////////////////////////////////////////////////////////9nOhD/////////////////////////////////////////////////////////////////////////////////////aDoQ/////////////////////////////////////////////////////////////////////////////////////2lBAf////9pSQH/////"
        },
        {
          "pixels": "XUAIpGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv9eQAika07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/19ACKRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/YEAJpGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv+ka07/YUAJpGtO/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/YkAJpGtO/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/Y0AJpGtO/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/ZEAJpGtO/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/ZUAJpGtO/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/ZkAJpGtO/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/Z0AJpGtO/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/aD4LVCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/6RrTv9pPQxUKTf/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf95LkP/nz5V/1QpN/9qPA5UKTf/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/eS5D/3kuQ/+fPlX/VCk3/2s8DlQpN/+fPlX/2XKF/9lyhf/ZcoX/2XKF/58+Vf+fPlX/nz5V/58+Vf95LkP/eS5D/3kuQ/9UKTf/bDsPVCk3/1QpN/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf95LkP/eS5D/3kuQ/9UKTf/bTsPVCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/bjsOVCk3/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/3kuQ/95LkP/eS5D/1QpN/9vOw5UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/w==",
          "clothMask": "",
          "skinMask": "XUAI//////////////////////////////////////////9eQAj//////////////////////////////////////////19ACP//////////////////////////////////////////YEAJ////////////////////////////////////////////////YUAJ////////////////////////////////////////////////YkAJ////////////////////////////////////////////////Y0AJ////////////////////////////////////////////////ZEAJ////////////////////////////////////////////////ZUAJ////////////////////////////////////////////////ZkAJ////////////////////////////////////////////////Z0AJ////////////////////////////////////////////////aEgB/////w=="
        },
        {
          "pixels": "XTsIpGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv9eOwika07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/15ECKRrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv+ka07/XzsIpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9fRAika07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2A7CKRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/YEQIpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9hOwika07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2FECKRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/YjsIpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9iRAika07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2M7CKRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/Y0QIpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9kOwika07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2RECKRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/ZTsIpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9lRAika07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2Y7CKRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/ZkQIpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9nOwika07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2dECKRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/aDsIpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv9oRAika07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/2k7EaRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/+ka07/ajgUVCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf95LkP/nz5V/1QpN/9rNxZUKTf/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/1QpN/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf95LkP/eS5D/58+Vf9UKTf/bDYXVCk3/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/VCk3/58+Vf/ZcoX/2XKF/9lyhf/ZcoX/nz5V/58+Vf+fPlX/nz5V/3kuQ/95LkP/eS5D/1QpN/9tNhdUKTf/nz5V/9lyhf/ZcoX/2XKF/9lyhf+fPlX/nz5V/58+Vf9UKTf/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/eS5D/3kuQ/95LkP/VCk3/242F1QpN/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/1QpN/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf95LkP/eS5D/3kuQ/9UKTf/bzYXVCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/8=",
          "clothMask": "",
          "skinMask": "XTsI//////////////////////////////////////////9eOwj//////////////////////////////////////////15ECP//////////////////////////////////////////XzsI//////////////////////////////////////////9fRAj//////////////////////////////////////////2A7CP//////////////////////////////////////////YEQI//////////////////////////////////////////9hOwj//////////////////////////////////////////2FECP//////////////////////////////////////////YjsI//////////////////////////////////////////9iRAj//////////////////////////////////////////2M7CP//////////////////////////////////////////Y0QI//////////////////////////////////////////9kOwj//////////////////////////////////////////2RECP//////////////////////////////////////////ZTsI//////////////////////////////////////////9lRAj//////////////////////////////////////////2Y7CP//////////////////////////////////////////ZkQI//////////////////////////////////////////9nOwj//////////////////////////////////////////2dECP//////////////////////////////////////////aDsI//////////////////////////////////////////9oRAj//////////////////////////////////////////2k7Bv///////////////////////////////2lLAf////8="
        },
        {
          "pixels": "XT8IpGtO/6RrTv+ka07/pGtO/6RrTv+ka07/pGtO/6RrTv9ePwqka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/6RrTv+ka07/Xz8KpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv/dmoX/pGtO/2A/CqRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/3ZqF/6RrTv9hPwqka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/92ahf+ka07/Yj8KpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv/dmoX/pGtO/2M/CqRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/3ZqF/6RrTv9kPwqka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/92ahf+ka07/ZT8KpGtO//7Yw//+2MP//My0//zMtP/dmoX/3ZqF/6RrTv/dmoX/pGtO/2Y/CqRrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/3ZqF/6RrTv9nPwqka07//tjD//7Yw//8zLT//My0/92ahf/dmoX/pGtO/92ahf+ka07/aD4LVCk3/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/VCk3/6RrTv9pPQxUKTf/nz5V/6RrTv/+2MP//tjD//zMtP/8zLT/3ZqF/92ahf+ka07/nz5V/1QpN/9qPA5UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/pGtO/3kuQ/+fPlX/VCk3/2s7D1QpN/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/3kuQ/+fPlX/VCk3/3kuQ/95LkP/VCk3/2w6EFQpN/+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf95LkP/eS5D/58+Vf9UKTf/eS5D/1QpN/9tOhBUKTf/nz5V/9lyhf/ZcoX/2XKF/9lyhf+fPlX/nz5V/58+Vf+fPlX/eS5D/3kuQ/95LkP/VCk3/3kuQ/9UKTf/bjoQVCk3/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/58+Vf+fPlX/nz5V/3kuQ/95LkP/eS5D/1QpN/95LkP/VCk3/286EFQpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/9UKTf/VCk3/1QpN/8=",
          "clothMask": "",
          "skinMask": "XT8I//////////////////////////////////////////9ePwr/////////////////////////////////////////////////////Xz8K/////////////////////////////////////////////////////2A/Cv////////////////////////////////////////////////////9hPwr/////////////////////////////////////////////////////Yj8K/////////////////////////////////////////////////////2M/Cv////////////////////////////////////////////////////9kPwr/////////////////////////////////////////////////////ZT8K/////////////////////////////////////////////////////2Y/Cv////////////////////////////////////////////////////9nPwr/////////////////////////////////////////////////////aD8I//////////////////////////////////////////9oSAH/////aT8I//////////////////////////////////////////9qRgH/////"
        }
      ]
    },
    "RI": {
      "layers": [
        {
          "slot": "hair",
          "pixels": ""
        },
        {
          "slot": "skin",
          "pixels": "PjsMp3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/PzsMp3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+nfFP/QDsMp3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+nfFP/QTsMp3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+nfFP/QjsMp3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+nfFP/QzsMp3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+nfFP/RDoOp3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/6d8U/9FOg6nfFP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/p3xT/0Y6Dqd8U//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf+nfFP/RzoOp3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/6d8U/9IOg6nfFP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/p3xT/0k6Dqd8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/"
        },
        {
          "slot": "cloth",
          "pixels": "Qz8GinRN/4p0Tf+KdE3/inRN/4p0Tf+KdE3/RDoNinRN/4p0Tf+KdE3/inRN/4p0Tf/37c7/9+3O//ftzv/37c7/9+3O//ftzv+KdE3/inRN/0U5EIp0Tf/37c7/9+3O//ftzv/37c7/9+3O//ftzv/37c7/9+3O//ftzv/37c7/9+3O//ftzv/37c7/inRN/4p0Tf9GORGKdE3/2Mef//ftzv/37c7/9+3O//ftzv/37c7/9+3O/4p0Tf+KdE3/inRN//ftzv/37c7/9+3O//ftzv/37c7/inRN/0c4Eop0Tf/37c7/2Mef/4p0Tf+KdE3/9+3O//ftzv+KdE3/inRN//ftzv/37c7/9+3O/4p0Tf+KdE3/inRN/9jHn//37c7/inRN/0g3FIp0Tf+KdE3/9+3O//ftzv/Yx5//9+3O/4p0Tf+KdE3/9+3O//ftzv/37c7/9+3O//ftzv/Yx5//9+3O//ftzv+KdE3/inRN//ftzv+KdE3/STcUinRN/4p0Tf/37c7/9+3O/9jHn//37c7/9+3O//ftzv/37c7/9+3O//ftzv/37c7/9+3O/9jHn//37c7/9+3O//ftzv+KdE3/2Mef/4p0Tf9KNhWKdE3/9+3O/4p0Tf/37c7/9+3O//ftzv/Yx5//9+3O//ftzv/37c7/9+3O//ftzv/37c7/2Mef//ftzv/37c7/9+3O/9jHn/+KdE3/2Mef/4p0Tf9LNhaKdE3/inRN//ftzv/37c7/9+3O//ftzv/Yx5//9+3O//ftzv/37c7/9+3O//ftzv/37c7/2Mef//ftzv/37c7/2Mef/9jHn//37c7/inRN/9jHn/+KdE3/TDYWinRN/4p0Tf/37c7/9+3O//ftzv/37c7/9+3O/9jHn//37c7/9+3O//ftzv/37c7/2Mef//ftzv/37c7/9+3O/9jHn//Yx5//2Mef/4p0Tf/Yx5//inRN/002Fop0Tf+KdE3//888///PPP//zzz/9+3O//ftzv/Yx5//9+3O//ftzv/37c7/9+3O/9jHn//37c7/9+3O//ftzv/Yx5//2Mef///PPP//zzz//888/4p0Tf9ONheKdE3//888///PPP//zzz//888///PPP/Yx5//9+3O//ftzv/37c7/9+3O/9jHn//37c7/9+3O//ftzv/Yx5//2Mef///PPP//zzz//888///PPP//zzz/inRN/082F4p0Tf//zzz//888/+mbFP//zzz//888//ftzv/37c7/9+3O//ftzv/37c7/9+3O/9jHn//37c7/9+3O/9jHn//Yx5///888///PPP/pmxT//888///PPP+KdE3/UDYXinRN///PPP//zzz//888///PPP//zzz/9+3O//ftzv/37c7/9+3O//ftzv/37c7/9+3O/9jHn//Yx5//2Mef/9jHn///zzz//888///PPP//zzz//888/4p0Tf9RNheKdE3/9+3O///PPP//zzz//888/2SDQv9kg0L/9+3O//ftzv/37c7/9+3O/4p0Tf+KdE3/9+3O/9jHn//Yx5//2Mef/9jHn///zzz//888///PPP9kg0L/ZINC/1I2F4p0Tf/37c7/9+3O//ftzv/37c7/ZINC/2SDQv/37c7/9+3O//ftzv+KdE3/9+3O//ftzv+KdE3/2Mef/9jHn//Yx5//2Mef/9jHn//Yx5//inRN/2SDQv9kg0L/UzUYinRN//ftzv/37c7/9+3O//ftzv/37c7/9+3O/9jHn//37c7/9+3O//ftzv+KdE3/9+3O//ftzv+KdE3/2Mef/9jHn//Yx5//2Mef/9jHn//Yx5//inRN//ftzv+KdE3/VDUYinRN//ftzv/37c7/9+3O//ftzv/37c7/9+3O//ftzv/Yx5//9+3O//ftzv+KdE3/9+3O//ftzv+KdE3/2Mef/9jHn//Yx5//2Mef/9jHn//Yx5//inRN//ftzv+KdE3/VTUXinRN//ftzv/37c7/9+3O//ftzv/37c7/9+3O//ftzv/Yx5//9+3O/4p0Tf/37c7/9+3O//ftzv/Yx5//9+3O/9jHn//Yx5//2Mef/9jHn//Yx5//2Mef/4p0Tf9WNReKdE3/9+3O//ftzv/37c7/9+3O//ftzv/37c7/9+3O//ftzv/37c7/inRN//ftzv/37c7/9+3O/9jHn/+KdE3/2Mef/9jHn//Yx5//2Mef/9jHn//Yx5//inRN/1c2Fop0Tf/37c7/9+3O///PPP//zzz//888//ftzv/37c7/9+3O/4p0Tf/37c7/9+3O//ftzv/37c7/inRN/9jHn//Yx5//2Mef///PPP//zzz//888/4p0Tf9YNhaKdE3/9+3O///PPP//zzz//888///PPP//zzz/9+3O//ftzv+KdE3/9+3O//ftzv/37c7/9+3O/4p0Tf/37c7/2Mef///PPP//zzz//888///PPP//zzz/WTYWinRN//ftzv//zzz//888/+mbFP//zzz//888//ftzv+KdE3/9+3O//ftzv/37c7/9+3O//ftzv/37c7/inRN/9jHn///zzz//888/+mbFP//zzz//888/1o2F4p0Tf/37c7//888///PPP//zzz//888///PPP/37c7/inRN//ftzv/37c7/9+3O//ftzv/37c7/9+3O/4p0Tf/Yx5///888///PPP//zzz//888///PPP+KdE3/WzYXinRN//ftzv/37c7//888///PPP//zzz/ZINC/2SDQv+KdE3/9+3O//ftzv/37c7/9+3O//ftzv/37c7/inRN//ftzv/Yx5///888///PPP//zzz/ZINC/2SDQv9cNxaKdE3/9+3O//ftzv/37c7/9+3O/2SDQv9kg0L/9+3O//ftzv/37c7/9+3O//ftzv/37c7/9+3O/4p0Tf/37c7/2Mef//ftzv+KdE3/inRN/2SDQv9kg0L/XTcSinRN/4p0Tf+KdE3/inRN/4p0Tf+KdE3/inRN/4p0Tf+KdE3/9+3O//ftzv/37c7/9+3O//ftzv/37c7/inRN/4p0Tf+KdE3/XjkPkWEg/5FhIP+RYSD/kWEg/5FhIP+RYSD/kWEg/5FhIP+RYSD/kWEg/5FhIP+RYSD/kWEg/5FhIP+RYSD/XzkPkWEg//O8Sf/zvEn/87xJ/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN/+RYSD/YDkPkWEg//O8Sf/zvEn/87xJ/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN/+RYSD/YTgQkWEg/+asN//zvEn/87xJ//O8Sf/mrDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/kWEg/2I4EZFhIP/mrDf/87xJ//O8Sf/zvEn/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN/+RYSD/YzgRkWEg/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/+asN//mrDf/5qw3/5FhIP9kOBGRYSD/kWEg/5FhIP+RYSD/kWEg/5FhIP+RYSD/kWEg/5FhIP+RYSD/kWEg/5FhIP+RYSD/kWEg/5FhIP+RYSD/kWEg/w=="
        },
        {
          "slot": "skin",
          "pixels": "U0YGp3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/VEYGp3xT//zMtP/8zLT//My0//zMtP+nfFP/VUUHp3xT//zMtP//2sf//9rH//zMtP/foY3/p3xT/1ZFCKd8U//8zLT//9rH///ax//8zLT/36GN/9+hjf+nfFP/V0UIp3xT//zMtP//2sf//9rH//zMtP/foY3/36GN/6d8U/9YRQinfFP//My0//zMtP/8zLT//My0/9+hjf/foY3/p3xT/1lGB6d8U//8zLT//My0//zMtP/foY3//My0/6d8U/9aRwWnfFP/p3xT//zMtP/8zLT/p3xT/1tJAqd8U/+nfFP/"
        },
        {
          "slot": "cloth",
          "pixels": "R0UCinRN/4p0Tf9IRQSKdE3/9+3O/4p0Tf+KdE3/SUUFinRN//ftzv/37c7/9+3O/4p0Tf9KRQWKdE3/9+3O//ftzv/37c7/inRN/0tEB4p0Tf/37c7/9+3O/2SDQv9kg0L/9+3O/4p0Tf9MRAeKdE3/9+3O//ftzv9kg0L/ZINC/9jHn/+KdE3/TUQIinRN//ftzv/37c7/ZINC/2SDQv9kg0L/9+3O/4p0Tf9ORAiKdE3/9+3O//ftzv/37c7/9+3O/9jHn//Yx5//inRN/09ECYp0Tf/37c7/9+3O//ftzv/37c7/2Mef/9jHn//Yx5//inRN/1BECYp0Tf/37c7/9+3O//ftzv/37c7/2Mef/9jHn//Yx5//inRN/1FFCIp0Tf/37c7/9+3O//ftzv/Yx5//2Mef/9jHn/+KdE3/UkUHinRN//ftzv/37c7/9+3O/9jHn//Yx5//inRN/1NFB4p0Tf/37c7/9+3O//ftzv9kg0L/ZINC/4p0Tf9UOAJkg0L/ZINC/1RGBop0Tf+KdE3/inRN/2SDQv9kg0L/inRN/1U4AmSDQv9kg0L/VUkDZINC/2SDQv9kg0L/VjgDZINC/2SDQv9kg0L/"
        },
        {
          "slot": "skin",
          "pixels": "HUEDp3xT/6d8U/+nfFP/Hj0Jp3xT/6d8U/+nfFP/p3xT//zMtP/8zLT//My0/6d8U/+nfFP/HzkQp3xT/6d8U/+nfFP/p3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/6d8U/+nfFP/p3xT/yA2Fad8U/+nfFP/p3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+nfFP/p3xT/yE1F6d8U//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+nfFP/IjQZp3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/p3xT/yMzGqd8U//8zLT//My0//zMtP/8zLT//9rH///ax///2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+nfFP/JDMbp3xT//zMtP/8zLT//My0///ax///2sf//9rH///ax///2sf//9rH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+nfFP/JTIcp3xT//zMtP/8zLT//My0///ax///2sf//9rH///ax///2sf//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/p3xT/yYxHqd8U//8zLT//My0//zMtP//2sf//9rH///ax///2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/p3xT/ycxHqd8U//8zLT//My0///ax///2sf//9rH///ax///2sf//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/8zLT/p3xT/ygwIKd8U//8zLT//My0//zMtP//2sf//9rH///ax///2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN//zMtP+nfFP/KTAgp3xT//zMtP/8zLT//My0///ax///2sf//9rH///ax///2sf//9rH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/6d8U/8qMCCnfFP//My0//zMtP/8zLT//9rH///ax///2sf//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/p3xT/yswIKd8U//8zLT//My0//zMtP//2sf//9rH///ax///2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf+nfFP/LDAgp3xT//zMtP/8zLT//My0///ax///2sf//9rH//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/6d8U/8tMCCnfFP//My0//zMtP/8zLT//9rH///ax//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/p3xT/y4wIKd8U//8zLT//My0//zMtP//2sf//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf+nfFP/LzAgp3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf+nfFP/p3xT/6d8U/8wMCCnfFP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+nfFP/p3xT//zMtP/8zLT/p3xT/zEwIad8U//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/6d8U//8zLT//My0//zMtP/8zLT/p3xT/zIwIad8U//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/6d8U//8zLT//My0/9+hjf/8zLT/p3xT/zMvIqd8U//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+nfFP//My0//zMtP/foY3/36GN/6d8U/80LyKnfFP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/p3xT//zMtP/8zLT/36GN/9+hjf+nfFP/NTAgp3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/p3xT//zMtP/foY3/36GN/6d8U/82MCCnfFP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP+nfFP//My0/9+hjf/foY3/p3xT/zcwIKd8U//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/6d8U//8zLT/36GN//zMtP+nfFP/ODAfp3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/6d8U//8zLT/p3xT/zkwH6d8U//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf/foY3/p3xT/6d8U/86MB6nfFP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0/9+hjf/foY3/36GN/9+hjf/foY3/36GN/6d8U/87MB6nfFP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/36GN/9+hjf/foY3/36GN/9+hjf/foY3//My0/6d8U/88MRynfFP//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf/foY3/36GN//zMtP+nfFP/PTIap3xT/6d8U//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN/9+hjf/foY3//My0/6d8U/8+NBenfFP/p3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3/36GN//zMtP+nfFP/p3xT/z82E6d8U//8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/foY3//My0/6d8U/9ANxGnfFP/p3xT//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT//My0//zMtP/8zLT/p3xT/0E5Dqd8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/"
        },
        {
          "slot": "fixed",
          "pixels": "LTUIn2cf/59nH/+fZx//n2cf/59nH/+fZx//n2cf/59nH/8uNgbRjDD/0Yww/9GMMP/RjDD/0Yww/9GMMP8wNgVHKyX/Rysl/0crJf9HKyX/Rysl/zE0CUcrJf9HKyX/Rysl/0crJf+layP/Rysl/0crJf9HKyX/Rysl/zIyC0crJf9HKyX/Rysl/0crJf9HKyX/pWsj///9+v///fr/pWsj/6VrI/9HKyX/MzMLRysl/0crJf9HKyX/pWsj/6VrI////fr///36/6VrI/+layP/Rysl/0crJf80MwtHKyX///bt/0crJf+layP/pWsj/6VrI//opyj/pWsj/6VrI/+layP/Rysl/zUvAd+hjf81Mwv/9u3///bt/0crJf+layP/pWsj/+inKP/opyj/6Kco/+inKP+layP/Rysl/zY0Cv/27f9HKyX/pWsj/+inKP/opyj/6Kco/+inKP/opyj/pWsj/0crJf83NAr/9u3/Rysl/6VrI//opyj/6Kco/+inKP//5Wz/6Kco/+inKP9HKyX/ODQJ//bt/0crJf+layP/6Kco///lbP//5Wz//+Vs///lbP9HKyX/OTMK/6m6//+puv//qbr//6m6/+inKP//86b//+Vs///zpv/opyj/Rysl/zozBP+puv//qbr//6m6//+puv89MQStYkr/rWJK/61iSv+tYkr/"
        },
        {
          "slot": "hair",
          "pixels": "ET0FdUAZ/3VAGf91QBn/dUAZ/3VAGf8SPAd1QBn///DD///ww///8MP///DD///ww/91QBn/EzsJdUAZ///ww///8MP///DD///ww///8MP///DD///ww/91QBn/FDoLdUAZ///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/3VAGf8VNxR1QBn/dUAZ/3VAGf//8MP///DD///ww///8MP///ja///42v//8MP///DD///ww///8MP///DD/3VAGf91QBn/dUAZ/3VAGf91QBn/dUAZ/xY2FnVAGf//8MP///DD///ww///8MP///DD///ww///+Nr///ja///42v//+Nr///ja///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/3VAGf8XNhh1QBn///DD///ww///8MP///DD///42v/irmL/4q5i/+KuYv/irmL///ja///ww///8MP///DD///ww///8MP///DD///ww//irmL///DD///ww///8MP/dUAZ/3VAGf8YNhl1QBn///DD///ww///8MP///ja///42v/irmL///ja///42v//+Nr///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/4q5i/+KuYv//8MP///DD///ww/91QBn/GTEfdUAZ/3VAGf91QBn/dUAZ/3VAGf//8MP///DD///ww//irmL/4q5i/+KuYv//+Nr///ja///42v//8MP/4q5i///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww//irmL///DD///ww///8MP/dUAZ/xowIXVAGf//8MP///DD///ww///8MP///DD///ww//irmL/4q5i///42v//+Nr///ja/+KuYv/irmL///DD///ww//irmL///DD///ww///8MP///DD///ww///8MP///DD/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i///ww///8MP/dUAZ/xsvI3VAGf//8MP///DD///ww///8MP///ja/+KuYv/irmL///ja///42v//+Nr///ja///42v/irmL/4q5i/+KuYv/irmL///DD///ww///8MP///DD///ww///8MP///DD///ww//irmL///DD///ww//irmL/4q5i/+KuYv/irmL///DD///ww/91QBn/HC8jdUAZ///ww///8MP///DD///42v//+Nr///ja///42v//+Nr///ja///42v//+Nr///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/4q5i///ww///8MP///DD/+KuYv/irmL/4q5i/+KuYv/irmL///DD/3VAGf8dLyN1QBn///DD///ww///+Nr///ja/+KuYv/irmL/4q5i/+KuYv//+Nr///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/4q5i///ww//irmL/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL/dUAZ/x4vI3VAGf//8MP///ja///42v//+Nr/4q5i///42v//+Nr///ja///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww//irmL/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/+KuYv91QBn/Hy4kdUAZ///ww///8MP///ja///42v/irmL///ja///42v//+Nr///DD/+KuYv//8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/+KuYv91QBn/IC0mdUAZ///ww///8MP///DD///42v//+Nr///ja/+KuYv//+Nr///DD///ww//irmL///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/dUAZ///ww///8MP///DD///ww///8MP///DD///ww//irmL/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/3VAGf8hLBZ1QBn///DD///ww///8MP///DD///42v//+Nr///ja/+KuYv/irmL/4q5i/+KuYv//8MP///DD///ww///8MP///DD///ww///8MP///DD///ww/91QBn/IUMRdUAZ/3VAGf//8MP///DD///ww///8MP///DD///ww//irmL/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL///DD/3VAGf8iLRR1QBn///DD///ww///8MP///ja///42v//+Nr///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/dUAZ/yJFEHVAGf91QBn///DD///ww///8MP///DD/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/+KuYv//8MP///DD/3VAGf8jLhJ1QBn///DD///ww///+Nr///DD///ww//irmL/4q5i///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/3VAGf8jRw91QBn///DD///ww///8MP///DD/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i///ww///8MP///DD/3VAGf8kLhF1QBn///DD///ww//irmL/4q5i/+KuYv//8MP///DD/+KuYv//8MP///DD///ww///8MP///DD///ww///8MP/dUAZ/yRIDnVAGf//8MP///DD///ww///8MP/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL///DD///ww/91QBn/JS0RdUAZ///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/+KuYv//8MP///DD///ww///8MP/dUAZ/3VAGf8lSQ51QBn///DD///ww///8MP///DD/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i///ww///8MP/dUAZ/yYtD3VAGf//8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/dUAZ/yZKDXVAGf//8MP///DD///ww//irmL/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL///DD/3VAGf8nLQ51QBn///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/dUAZ/ydLDHVAGf//8MP///DD/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL/dUAZ/yguDHVAGf//8MP///DD///ww///8MP///DD///ww///8MP///DD///ww///8MP/dUAZ/yhLC3VAGf//8MP///DD/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/+KuYv91QBn/KS8LdUAZ///ww///8MP///DD///ww///8MP///DD///ww///8MP///DD/3VAGf8pSwp1QBn///DD///ww//irmL/4q5i/+KuYv/irmL/4q5i/+KuYv91QBn/Ki8KdUAZ///ww///8MP///DD///ww///8MP///DD///ww///8MP/dUAZ/ypLCnVAGf//8MP/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/3VAGf8rLwl1QBn///DD///ww///8MP///DD///ww///8MP/dUAZ/3VAGf8rSwp1QBn///DD/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/+KuYv91QBn/LC4IdUAZ///ww///8MP///DD///ww///8MP/dUAZ/3VAGf8sSwp1QBn///DD/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/+KuYv91QBn/LS4GdUAZ///ww///8MP///DD///ww/91QBn/LUsKdUAZ///ww//irmL/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL/dUAZ/y4vBHVAGf91QBn///DD/3VAGf8uTAp1QBn/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/+KuYv91QBn/LzEBdUAZ/y9MC3VAGf/irmL/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i/+KuYv91QBn/MEwLdUAZ///ww//irmL/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL///DD/3VAGf8xTAp1QBn///DD/+KuYv/irmL/4q5i/+KuYv/irmL/4q5i///ww//irmL/MkwKdUAZ///ww//irmL/4q5i/+KuYv/irmL/4q5i///ww///8MP/4q5i/zNNCHVAGf//8MP/4q5i/+KuYv/irmL/4q5i/+KuYv/irmL/NE0HdUAZ///ww//irmL/4q5i///ww///8MP/dUAZ/zVNBnVAGf//8MP/4q5i/+KuYv//8MP/dUAZ/zZMBnVAGf//8MP/4q5i/+KuYv/irmL/dUAZ/zdLB3VAGf//8MP///DD/+KuYv/irmL/4q5i/3VAGf84Sgh1QBn///DD///ww///8MP/4q5i/+KuYv/irmL/dUAZ/zlKCHVAGf//8MP///DD/+KuYv/irmL/4q5i/+KuYv91QBn/OkoHdUAZ///ww///8MP/4q5i///ww///8MP/dUAZ/ztLBXVAGf91QBn///DD///ww/91QBn/PE0CdUAZ/3VAGf8="
        },
        {
          "slot": "fixed",
          "pixels": "O00BQioi/zxMBEIqIv//86//Qioi/0IqIv89SwZCKiL//9Fq///zr///86///9Fq/0IqIv8+SwdCKiL//9Fq///Rav//0Wr//9Fq///Rav9CKiL/P0wGQioi/0IqIv//0Wr//9Fq///Rav9CKiL/QE4DQioi///Rav9CKiL/QU8BQioi/w=="
        }
      ],
      "legs": [
        {
          "pixels": "XT0Op3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/9ePQ6nfFP//9rH///ax//8zLT//My0/9+hjf+nfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/189Dqd8U///2sf//9rH//zMtP/8zLT/36GN/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/YD0Op3xT///ax///2sf//My0//zMtP/foY3/p3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9hPQ6nfFP//9rH///ax//8zLT//My0/9+hjf+nfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2I9Dqd8U///2sf//9rH//zMtP/8zLT/36GN/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/Yz0Op3xT///ax///2sf//My0//zMtP/foY3/p3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9kPQ6nfFP//9rH///ax//8zLT//My0/9+hjf+nfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2U9Dqd8U///2sf//9rH//zMtP/8zLT/36GN/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/Zj0Op3xT///ax///2sf//My0//zMtP/foY3/p3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9nPQ6nfFP//9rH///ax//8zLT//My0/9+hjf+nfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2g9Dqd8U///2sf//9rH//zMtP/8zLT/36GN/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/aT0Op3xT///ax///2sf//My0//zMtP/foY3/p3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9qOhGLWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+nfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2s5EotaJ//gpDr/4KQ6/+CkOv/gpDr///Xb///12/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/p3xT/2w4E4taJ//gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv+LWif/4KQ6/+CkOv/gpDr/4KQ6///12///9dv///Xb///12/+zeCf/4KQ6/4taJ/9tOBSLWif/4KQ6///12///9dv///Xb///12/+LWif/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/s3gn/7N4J//gpDr/i1on/244FItaJ//gpDr///Xb///12///9dv///Xb/4taJ//gpDr///Xb///12///9dv///Xb///12///9dv///Xb///12///9dv///Xb/7N4J/+LWif/bzgUi1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/8=",
          "clothMask": "",
          "skinMask": "XT0O//////////////////////////////////////////////////////////////////////////9ePQ7//////////////////////////////////////////////////////////////////////////189Dv//////////////////////////////////////////////////////////////////////////YD0O//////////////////////////////////////////////////////////////////////////9hPQ7//////////////////////////////////////////////////////////////////////////2I9Dv//////////////////////////////////////////////////////////////////////////Yz0O//////////////////////////////////////////////////////////////////////////9kPQ7//////////////////////////////////////////////////////////////////////////2U9Dv//////////////////////////////////////////////////////////////////////////Zj0O//////////////////////////////////////////////////////////////////////////9nPQ7//////////////////////////////////////////////////////////////////////////2g9Dv//////////////////////////////////////////////////////////////////////////aT0O//////////////////////////////////////////////////////////////////////////9qQwj//////////////////////////////////////////2tKAf////8="
        },
        {
          "pixels": "XUIIp3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/9eOhCnfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/XzoQp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/+nfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2A6EKd8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/p3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9hOhCnfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/YjoQp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/+nfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2M6EKd8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/p3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9kOhCnfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/ZToQp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/+nfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2Y6EKd8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/p3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9nOhCnfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/aDoQp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/+nfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2k3E4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+nfFP/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/6d8U/9qNhSLWif/4KQ6/+CkOv/gpDr/4KQ6///12///9dv///Xb///12/+zeCf/4KQ6/4taJ//gpDr///Xb///12///9dv///Xb/7N4J//gpDr/i1on/2s1FotaJ//gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv+zeCf/s3gn/+CkOv+LWif/4KQ6/+CkOv/gpDr/4KQ6/7N4J/+zeCf/4KQ6/4taJ/9sNRaLWif/4KQ6///12///9dv///Xb///12//gpDr/4KQ6/+CkOv/gpDr/s3gn/7N4J/+zeCf/i1on/+CkOv/gpDr/4KQ6/+CkOv+zeCf/s3gn/7N4J/+LWif/bTUWi1on/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/7N4J/+zeCf/s3gn/4taJ//gpDr/4KQ6/+CkOv/gpDr/s3gn/7N4J/+zeCf/i1on/241FotaJ//gpDr///Xb///12///9dv///Xb///12///9dv///Xb///12///9dv///Xb/7N4J/+LWif///Xb///12///9dv///Xb///12///9dv/s3gn/4taJ/9vNRaLWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/",
          "clothMask": "",
          "skinMask": "XUII//////////////////////////////////////////9eOhD/////////////////////////////////////////////////////////////////////////////////////XzoQ/////////////////////////////////////////////////////////////////////////////////////2A6EP////////////////////////////////////////////////////////////////////////////////////9hOhD/////////////////////////////////////////////////////////////////////////////////////YjoQ/////////////////////////////////////////////////////////////////////////////////////2M6EP////////////////////////////////////////////////////////////////////////////////////9kOhD/////////////////////////////////////////////////////////////////////////////////////ZToQ/////////////////////////////////////////////////////////////////////////////////////2Y6EP////////////////////////////////////////////////////////////////////////////////////9nOhD/////////////////////////////////////////////////////////////////////////////////////aDoQ/////////////////////////////////////////////////////////////////////////////////////2lBAf////9pSQH/////"
        },
        {
          "pixels": "XUAIp3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/9eQAinfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/19ACKd8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/YEAJp3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/YUAJp3xT/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/YkAJp3xT/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/Y0AJp3xT/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/ZEAJp3xT/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/ZUAJp3xT/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/ZkAJp3xT/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/Z0AJp3xT/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/aD4Li1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/6d8U/9pPQyLWif/4KQ6/+CkOv/gpDr/4KQ6///12///9dv///Xb///12/+zeCf/4KQ6/4taJ/9qPA6LWif/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/s3gn/7N4J//gpDr/i1on/2s8DotaJ//gpDr///Xb///12///9dv///Xb/+CkOv/gpDr/4KQ6/+CkOv+zeCf/s3gn/7N4J/+LWif/bDsPi1on/4taJ//gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv+zeCf/s3gn/7N4J/+LWif/bTsPi1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/bjsOi1on/+CkOv//9dv///Xb///12///9dv///Xb///12///9dv///Xb///12///9dv///Xb/4taJ/9vOw6LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/w==",
          "clothMask": "",
          "skinMask": "XUAI//////////////////////////////////////////9eQAj//////////////////////////////////////////19ACP//////////////////////////////////////////YEAJ////////////////////////////////////////////////YUAJ////////////////////////////////////////////////YkAJ////////////////////////////////////////////////Y0AJ////////////////////////////////////////////////ZEAJ////////////////////////////////////////////////ZUAJ////////////////////////////////////////////////ZkAJ////////////////////////////////////////////////Z0AJ////////////////////////////////////////////////aEgB/////w=="
        },
        {
          "pixels": "XTsIp3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/9eOwinfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/15ECKd8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/XzsIp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9fRAinfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2A7CKd8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/YEQIp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9hOwinfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2FECKd8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/YjsIp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9iRAinfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2M7CKd8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/Y0QIp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9kOwinfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2RECKd8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/ZTsIp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9lRAinfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2Y7CKd8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/ZkQIp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9nOwinfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2dECKd8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/aDsIp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U/9oRAinfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/2k7Ead8U///2sf//9rH//zMtP/8zLT/36GN/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+nfFP/ajgUi1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/4KQ6/+CkOv/gpDr/4KQ6///12///9dv///Xb///12/+zeCf/4KQ6/4taJ/9rNxaLWif/4KQ6/+CkOv/gpDr/4KQ6///12///9dv///Xb/4taJ//gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv+zeCf/s3gn/+CkOv+LWif/bDYXi1on/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/i1on/+CkOv//9dv///Xb///12///9dv/4KQ6/+CkOv/gpDr/4KQ6/7N4J/+zeCf/s3gn/4taJ/9tNheLWif/4KQ6///12///9dv///Xb///12//gpDr/4KQ6/+CkOv+LWif/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/s3gn/7N4J/+zeCf/i1on/242F4taJ//gpDr///Xb///12///9dv///Xb///12///9dv///Xb/4taJ//gpDr///Xb///12///9dv///Xb///12///9dv///Xb///12///9dv///Xb/7N4J/+LWif/bzYXi1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/8=",
          "clothMask": "",
          "skinMask": "XTsI//////////////////////////////////////////9eOwj//////////////////////////////////////////15ECP//////////////////////////////////////////XzsI//////////////////////////////////////////9fRAj//////////////////////////////////////////2A7CP//////////////////////////////////////////YEQI//////////////////////////////////////////9hOwj//////////////////////////////////////////2FECP//////////////////////////////////////////YjsI//////////////////////////////////////////9iRAj//////////////////////////////////////////2M7CP//////////////////////////////////////////Y0QI//////////////////////////////////////////9kOwj//////////////////////////////////////////2RECP//////////////////////////////////////////ZTsI//////////////////////////////////////////9lRAj//////////////////////////////////////////2Y7CP//////////////////////////////////////////ZkQI//////////////////////////////////////////9nOwj//////////////////////////////////////////2dECP//////////////////////////////////////////aDsI//////////////////////////////////////////9oRAj//////////////////////////////////////////2k7Bv///////////////////////////////2lLAf////8="
        },
        {
          "pixels": "XT8Ip3xT/6d8U/+nfFP/p3xT/6d8U/+nfFP/p3xT/6d8U/9ePwqnfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/6d8U/+nfFP/Xz8Kp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U//foY3/p3xT/2A/Cqd8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/36GN/6d8U/9hPwqnfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/9+hjf+nfFP/Yj8Kp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U//foY3/p3xT/2M/Cqd8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/36GN/6d8U/9kPwqnfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/9+hjf+nfFP/ZT8Kp3xT///ax///2sf//My0//zMtP/foY3/36GN/6d8U//foY3/p3xT/2Y/Cqd8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/36GN/6d8U/9nPwqnfFP//9rH///ax//8zLT//My0/9+hjf/foY3/p3xT/9+hjf+nfFP/aD4Li1on/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/i1on/6d8U/9pPQyLWif/4KQ6/6d8U///2sf//9rH//zMtP/8zLT/36GN/9+hjf+nfFP/4KQ6/4taJ/9qPA6LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/p3xT/7N4J//gpDr/i1on/2s7D4taJ//gpDr/4KQ6/+CkOv/gpDr///Xb///12///9dv///Xb/7N4J//gpDr/i1on/7N4J/+zeCf/i1on/2w6EItaJ//gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv/gpDr/4KQ6/+CkOv+zeCf/s3gn/+CkOv+LWif/s3gn/4taJ/9tOhCLWif/4KQ6///12///9dv///Xb///12//gpDr/4KQ6/+CkOv/gpDr/s3gn/7N4J/+zeCf/i1on/7N4J/+LWif/bjoQi1on/+CkOv//9dv///Xb///12///9dv///Xb///12///9dv///Xb///12///9dv/s3gn/4taJ/+zeCf/i1on/286EItaJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/+LWif/i1on/4taJ/8=",
          "clothMask": "",
          "skinMask": "XT8I//////////////////////////////////////////9ePwr/////////////////////////////////////////////////////Xz8K/////////////////////////////////////////////////////2A/Cv////////////////////////////////////////////////////9hPwr/////////////////////////////////////////////////////Yj8K/////////////////////////////////////////////////////2M/Cv////////////////////////////////////////////////////9kPwr/////////////////////////////////////////////////////ZT8K/////////////////////////////////////////////////////2Y/Cv////////////////////////////////////////////////////9nPwr/////////////////////////////////////////////////////aD8I//////////////////////////////////////////9oSAH/////aT8I//////////////////////////////////////////9qRgH/////"
        }
      ]
    }
  };
  // ===== 獨立側面像素資料結束 =====
  const sideSprites = new Map(), worldPoses = new WeakMap();

  // 買過的帽子與配件仍使用 main 的商品 ID，不寫入任何新穿搭欄位。
  function sideAccessories(ctx,avatar,role) {
    const detail=(x,y,w,h,color=ink)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
    const color=itemById.get(avatar.hat)?.color;
    if(avatar.hat==='hat-cap'){
      detail(44,22,38,12);detail(46,24,34,8,color);detail(37,31,23,4,color);
    }else if(avatar.hat==='hat-crown'){
      detail(44,25,36,7,color);for(const x of [46,60,74])detail(x,20,4,8,gold);
    }else if(avatar.hat==='hat-grad'){
      detail(40,23,44,5,color);detail(52,28,23,5,color);detail(81,28,2,12,gold);
    }
    const accessory=itemById.get(avatar.acc)?.color;
    if(avatar.acc==='acc-glasses'){detail(44,47,21,2,accessory);detail(44,48,10,7,accessory);detail(46,49,6,4,light);}
    if(avatar.acc==='acc-laptop'){detail(47,78,21,14);detail(49,80,17,10,accessory);}
    if(avatar.acc==='acc-coffee'){detail(45,78,9,12,accessory);detail(44,77,11,3,light);}
    if(role==='SH')drawSignature({...avatar,role},detail,true);
  }

  // 自訂換色保留四級明度；未換色時逐像素沿用各角色原稿色票。
  function tintSideArt(source, palette, mask) {
    if(!palette)return source;
    const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
    const ctx=canvas.getContext('2d');ctx.drawImage(source,0,0);
    const image=ctx.getImageData(0,0,128,128),data=image.data;
    const tones=[];
    for(let i=0;i<data.length;i+=4)if(data[i+3]&&(!mask||mask[i+3]))tones.push((data[i]*3+data[i+1]*6+data[i+2])/10);
    tones.sort((a,b)=>a-b);
    const low=tones[Math.floor(tones.length*.16)],middle=tones[Math.floor(tones.length*.5)],high=tones[Math.floor(tones.length*.85)];
    const main=hexRgb(palette.main),dark=hexRgb(palette.dark);
    for(let i=0;i<data.length;i+=4)if(data[i+3]&&(!mask||mask[i+3])){
      const tone=(data[i]*3+data[i+1]*6+data[i+2])/10;
      const color=tone<=low?dark.map(c=>Math.round(c*.72)):tone<middle?dark:tone<high?main:main.map(c=>Math.round(c+(255-c)*.23));
      data.set(color,i);
    }
    ctx.putImageData(image,0,0);return canvas;
  }

  // 八角色各自的圖層與五個腿姿；站姿和四格動畫共用完全相同的上半身。
  function independentSide(avatar,role,parts) {
    const art=roleSideArt[role],hairRole=parts.hair?.split('-')[0],clothRole=(parts.outer||parts.dress||parts.top)?.split('-')[0];
    const hairArt=roleSideArt[hairRole]||art;
    const hairColor=hairColors[parts.colors?.hair],clothColor=outfitColors[avatar.outfitColor||parts.colors?.top||parts.colors?.dress];
    const skinColor=parts.skin==='skin-3'?rgb('skin-3'):parts.skin==='SH-skin'?rgb('skin-2'):null;
    const hex=channels=>'#'+channels.map(c=>Math.round(c).toString(16).padStart(2,'0')).join('');
    const skinPalette=skinColor?{main:hex(skinColor),dark:hex(skinColor.map(c=>c*.76))}:null;
    let prepared=art.layers.map(layer=>({slot:layer.slot,canvas:tintSideArt(decodeLayer(layer.pixels),layer.slot==='hair'?hairColor:layer.slot==='cloth'?clothColor:layer.slot==='skin'?skinPalette:null)}));
    // 換成其他款式時直接使用該款式的獨立側面圖層，角色招牌仍留在原角色。
    if(clothRole!==role&&roleSideArt[clothRole]){
      const clothes=roleSideArt[clothRole].layers.filter(layer=>layer.slot==='cloth').map(layer=>({slot:'cloth',canvas:tintSideArt(decodeLayer(layer.pixels),clothColor)}));
      let inserted=false;
      prepared=prepared.flatMap(layer=>{if(layer.slot!=='cloth')return [layer];if(inserted)return [];inserted=true;return clothes;});
    }else if(clothRole==='SH'){
      const hoodie=tintSideArt(decodeLayer(shaperSidePixels[3]),clothColor);
      let inserted=false;
      prepared=prepared.flatMap(layer=>{if(layer.slot!=='cloth')return [layer];if(inserted)return [];inserted=true;return [{slot:'cloth',canvas:hoodie}];});
    }
    if(hairRole==='SH'){
      const hair=tintSideArt(decodeLayer(shaperSidePixels[5],{warmHair:true}),hairColor);
      let inserted=false;
      prepared=prepared.flatMap(layer=>{if(layer.slot!=='hair')return [layer];if(inserted)return [];inserted=true;return [{slot:'hair',canvas:hair}];});
    }else if(hairArt!==art){
      const replacement=hairArt.layers.filter(layer=>layer.slot==='hair').map(layer=>({slot:'hair',canvas:tintSideArt(decodeLayer(layer.pixels),hairColor)}));
      let index=0;for(const layer of prepared)if(layer.slot==='hair')layer.canvas=replacement[Math.min(index++,replacement.length-1)].canvas;
    }
    const legArt=roleSideArt[clothRole]||art;
    return legArt.legs.map(encoded=>{
      const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
      const ctx=canvas.getContext('2d');
      let legs=decodeLayer(encoded.pixels);
      legs=tintSideArt(legs,clothColor,decodeLayer(encoded.clothMask).getContext('2d').getImageData(0,0,128,128).data);
      legs=tintSideArt(legs,skinPalette,decodeLayer(encoded.skinMask).getContext('2d').getImageData(0,0,128,128).data);
      ctx.drawImage(legs,0,0);
      for(const layer of prepared)ctx.drawImage(layer.canvas,0,0);
      return canvas;
    });
  }

  // 分層組合並快取；形塑者的原始側面與走路素材保持不變。
  function generatedSide(avatar) {
    const role=wardrobeRole(avatar.wardrobe,avatar.role),parts=selectedAvatarParts(avatar);
    const key=JSON.stringify([role,parts,avatar.hat,avatar.acc]);
    if(sideSprites.has(key))return sideSprites.get(key);
    let poses;
    if(role==='SH'){
      const original=[getShaperSide(),...getShaperWalk()];
      poses=original.map(source=>{
        if(!parts.colors?.hair&&!avatar.outfitColor)return source;
        const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
        const ctx=canvas.getContext('2d');ctx.drawImage(source,0,0);
        const image=ctx.getImageData(0,0,128,128),data=image.data;
        for(let i=0;i<data.length;i+=4){
          const y=Math.floor(i/512),r=data[i],g=data[i+1],b=data[i+2];
          const palette=y<65?hairColors[parts.colors?.hair]:y<94?outfitColors[avatar.outfitColor]:null;
          if(data[i+3]&&palette&&r>g*1.3&&r>b*1.1)data.set(hexRgb(r+g+b>240?palette.main:palette.dark),i);
        }
        ctx.putImageData(image,0,0);return canvas;
      });
    }else poses=independentSide(avatar,role,parts);
    const bake=source=>{
      const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
      const ctx=canvas.getContext('2d');ctx.drawImage(source,0,0);sideAccessories(ctx,avatar,role);return canvas;
    };
    const mirror=source=>{
      const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
      const ctx=canvas.getContext('2d');ctx.translate(128,0);ctx.scale(-1,1);ctx.drawImage(source,0,0);return canvas;
    };
    const left=poses.map(bake),result={left,right:left.map(mirror)};
    if(sideSprites.size>=128)sideSprites.delete(sideSprites.keys().next().value);
    sideSprites.set(key,result);return result;
  }

  // 街道仍傳原本的兩格參數；以位移和時鐘補足四格，不修改街道或組員資料。
  function streetWalkFrame(ctx,avatar,x,y,frame) {
    let tracks=worldPoses.get(ctx);if(!tracks){tracks=[];worldPoses.set(ctx,tracks);}
    const time=performance.now(),key=JSON.stringify([avatar.role,avatar.skin,avatar.hair,avatar.hairColor,avatar.outfit,avatar.outfitColor,avatar.hat,avatar.acc]);
    let track=tracks.filter(item=>item.key===key&&time-item.time<300).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
    const moved=Boolean(frame)||(track&&Math.hypot(track.x-x,track.y-y)>.01);
    if(!track||Math.hypot(track.x-x,track.y-y)>32){track={key};tracks.push(track);}
    if(moved)track.movingUntil=time+190;
    const moving=moved||time<(track.movingUntil||0);
    Object.assign(track,{x,y,time});
    if(tracks.length>64)tracks.splice(0,tracks.length-64);
    return moving?Math.floor(time/150)%4:-1;
  }

  // 公開七個參數不變；原尺寸測試另可傳 walking，精確指定四格影格。
  function drawAvatar(ctx,avatar,x,y,scale=1,frame=0,facing='down') {
    const nativePreview=arguments[7]||false,walking=arguments[8]||false;
    ctx.imageSmoothingEnabled=false;
    let sprite;
    if(facing==='left'||facing==='right'){
      const pose=nativePreview?(walking?((frame%4)+4)%4:-1):streetWalkFrame(ctx,avatar,x,y,frame);
      sprite=generatedSide(avatar)[facing][pose+1];
    }else if(avatar.wardrobe)sprite=wardrobeComposite(avatar.wardrobe,avatar.role);
    else if(avatar.preset || hasShaperLook(avatar)){
      const role=wardrobeRole(null,avatar.role);
      if(!portraitCanvases.has(role)){
        const canvas=decodeLayer(rolePortraits[role].pixels);
        if(role==='IMP')canvas.getContext('2d').drawImage(wardrobeLayer('IMP-watch'),0,0);
        portraitCanvases.set(role,canvas);
      }
      sprite=portraitCanvases.get(role);
    }else sprite=savedSprite(avatar);
    if(nativePreview)ctx.drawImage(sprite,x-64*scale,y-112*scale,128*scale,128*scale);
    else ctx.drawImage(sprite,16,16,96,96,x-8*scale,y-(16+((facing==='up'||facing==='down')&&frame?1:0))*scale,16*scale,16*scale);
  }

  // 顯示部件、價格與即時試穿。
  // 建立換裝屋內的試走區，直接繪製目前試穿的造型。
  function makeFittingMap(view, currentAvatar) {
    const map = view.querySelector('[data-fitting-map]');
    const canvas = map.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const floor = document.createElement('canvas');
    floor.width = canvas.width;
    floor.height = canvas.height;
    const ground = floor.getContext('2d');
    ground.fillStyle = '#859762';
    ground.fillRect(0, 0, 320, 176);
    ground.fillStyle = '#d0ba8c';
    ground.fillRect(16, 94, 288, 48);
    ground.fillRect(128, 34, 64, 126);
    ground.fillStyle = '#b49c75';
    for (let y = 34; y < 160; y += 8) {
      for (let x = 18 + (y % 3) * 2; x < 304; x += 13) {
        if ((y >= 94 && y < 142) || (x >= 128 && x < 192)) ground.fillRect(x, y, 3, 1);
      }
    }
    for (const [x, y] of [[28, 28], [61, 51], [252, 34], [285, 54], [69, 146], [255, 147]]) {
      ground.fillStyle = '#5d473c';
      ground.fillRect(x, y + 8, 5, 13);
      ground.fillStyle = '#465f45';
      ground.fillRect(x - 8, y - 6, 21, 17);
      ground.fillStyle = '#6b8851';
      ground.fillRect(x - 5, y - 9, 14, 13);
    }
    const directions = {left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1]};
    const keys = {arrowleft:'left', a:'left', arrowright:'right', d:'right',
      arrowup:'up', w:'up', arrowdown:'down', s:'down'};
    const cycle = [0, 1, 2, 3];
    let x = 160, y = 117, facing = 'down', lastTime = 0, walkTime = 0, tapUntil = 0;
    let keyHeld = '', pointerHeld = '', tap = '';
    const controls = map.querySelector('[role="group"]');
    controls.addEventListener('pointerdown', event => {
      const dir = event.target.closest('button')?.dataset.move;
      if (!dir || !event.isPrimary || event.button !== 0) return;
      pointerHeld = dir;
      event.target.setPointerCapture(event.pointerId);
    });
    const release = () => { pointerHeld = ''; };
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) controls.addEventListener(type, release);
    controls.addEventListener('click', event => {
      const dir = event.target.closest('button')?.dataset.move;
      if (!dir) return;
      tap = dir;
      tapUntil = performance.now() + 130;
    });
    map.addEventListener('keydown', event => {
      const dir = keys[event.key.toLowerCase()];
      if (!dir || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      keyHeld = dir;
    });
    map.addEventListener('keyup', event => {
      if (keys[event.key.toLowerCase()] === keyHeld) keyHeld = '';
    });
    map.addEventListener('focusout', event => {
      if (!map.contains(event.relatedTarget)) keyHeld = '';
    });
    return time => {
      const dt = lastTime ? Math.min(40, time - lastTime) : 0;
      lastTime = time;
      const dir = pointerHeld || keyHeld || (time < tapUntil && tap);
      if (dir) {
        const [dx, dy] = directions[dir];
        facing = dir;
        x = Math.max(25, Math.min(295, x + dx * dt * 0.09));
        y = Math.max(96, Math.min(168, y + dy * dt * 0.073));
        walkTime += dt;
      } else walkTime = 0;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(floor, 0, 0);
      ctx.fillStyle = '#726647';
      ctx.fillRect(Math.round(x) - 9, Math.round(y) - 2, 18, 3);
      const frame = dir ? cycle[Math.floor(walkTime / 145) % cycle.length] : 0;
      drawAvatar(ctx, currentAvatar(), x, y, 1, frame, facing, true, Boolean(dir));
    };
  }

  function mountAvatarEditor(el, onFinish, role) {
    const game = window.Game;
    const draft = {...game.get().avatar};
    if(roleLooks[role])draft.role=role;
    let active = slots[0].id, preview = draft, animation, busy=false, mounted=true, dirty=false;
    el.innerHTML = '<div class="card"><h2>換裝屋</h2><div class="avatar-editor-layout"><canvas width="320" height="180" role="img" aria-label="小人大預覽"></canvas><div class="avatar-choices"></div></div><div class="stack"><button class="btn-secondary" type="button" data-shuffle>隨機搭配</button><button class="btn-primary" type="button" data-finish>完成，進入街道</button></div></div>';
    const fitting=document.createElement('section');fitting.dataset.fittingMap='';fitting.setAttribute('aria-label','試走小地圖');
    fitting.innerHTML='<h3>試走小地圖</h3><canvas width="320" height="176" tabindex="0" aria-label="試走地圖，使用方向鍵或 WASD 移動" style="display:block;width:100%;image-rendering:pixelated"></canvas><div role="group" aria-label="移動方向">'+['left','up','down','right'].map((dir,i)=>'<button type="button" class="btn-secondary" data-move="'+dir+'" aria-label="'+['向左走','向上走','向下走','向右走'][i]+'">'+['←','↑','↓','→'][i]+'</button>').join('')+'</div>';
    el.firstElementChild.append(fitting);
    const canvas = el.querySelector('canvas'), ctx = canvas.getContext('2d');
    const choices = el.querySelector('.avatar-choices');
    const portraitLabel=document.createElement('label');portraitLabel.textContent='角色造型預覽';
    const portraitSelect=document.createElement('select');portraitSelect.dataset.rolePortrait='';
    portraitSelect.add(new Option('目前造型',''));
    for(const [id,item] of Object.entries(rolePortraits))portraitSelect.add(new Option(item.name,id));
    portraitLabel.append(portraitSelect);choices.before(portraitLabel);
    const signature=document.createElement('p');signature.className='muted';choices.before(signature);
    const colors=document.createElement('div');colors.className='avatar-color-options';choices.before(colors);
    const balance=document.createElement('p');balance.setAttribute('aria-live','polite');
    choices.before(balance);

    // 重畫分類和部件縮圖。
    function showChoices() {
      balance.textContent='金幣：'+game.get().coins;
      signature.textContent='你的招牌：'+(roleLooks[preview.role]?.markName || '角色尚未決定');
      colors.replaceChildren();
      const palette=active==='hair'?hairColors:active==='outfit'?outfitColors:null;
      if(palette)for(const [id,color] of Object.entries(palette)){
        const button=document.createElement('button');button.type='button';button.className='btn-secondary';
        button.dataset.color=id;button.textContent=color.name;button.setAttribute('aria-label',(active==='hair'?'髮色：':'衣服顏色：')+color.name);
        button.setAttribute('aria-pressed',String(draft[active==='hair'?'hairColor':'outfitColor']===id));
        colors.append(button);
      }
      choices.innerHTML = '<div class="avatar-tabs" aria-label="部件分類">' + slots.map(slot =>
        '<button class="btn-secondary ' + (slot.id===active?'selected':'') + '" data-slot="' + slot.id + '" aria-pressed="' + (slot.id===active) + '">' + slot.name + '</button>'
      ).join('') + '</div><div class="avatar-items">' + items.filter(item => item.slot===active).map(item => {
        const owns = game.get().owned.includes(item.id);
        return '<button class="btn-secondary ' + (draft[active]===item.id?'selected':'') + '" data-item="' + item.id + '" aria-pressed="' + (draft[active]===item.id) + '"><canvas width="24" height="24" aria-hidden="true"></canvas><span>' + item.name + '</span>' + (owns?'':'<small><i class="pixel-lock" aria-hidden="true"></i> ' + item.price + ' 金幣</small>') + '</button>';
      }).join('') + '</div><p class="muted avatar-hint" aria-live="polite"></p>';
      choices.querySelectorAll('[data-item]').forEach(button => {
        const item = items.find(i => i.id === button.dataset.item);
        drawAvatar(button.querySelector('canvas').getContext('2d'),{...draft,[active]:item.id},12,20);
      });
    }

    // 依時間交替步伐。
    const drawFittingMap=makeFittingMap(el,()=>preview);
    function animate(time) {
      ctx.fillStyle='#4B3F72';ctx.fillRect(0,0,320,180);
      ctx.fillStyle='#E3CC97';ctx.fillRect(100,160,120,8);
      const zoom=1.5625,hop=Math.round(Math.sin((time%1000)/1000*Math.PI)*6*zoom);
      drawAvatar(ctx,preview,160,162-hop,zoom,0,'down',true);
      drawFittingMap(time);
      animation = requestAnimationFrame(animate);
    }

    // 操作部件分類、部件或完成按鈕。
    async function choose(event) {
      const button = event.target.closest('button');
      if (!button || busy || button.dataset.move) return;
      if(button.dataset.color){
        dirty=true;portraitSelect.value='';draft[active==='hair'?'hairColor':'outfitColor']=button.dataset.color;
        preview=draft;showChoices();return;
      }
      if (button.dataset.slot) {
        active = button.dataset.slot;
        preview = draft;
        showChoices();
      } else if (button.dataset.item) {
        portraitSelect.value='';
        const id = button.dataset.item;
        if (game.get().owned.includes(id)) {
          dirty=true;
          draft[active] = id;
          preview = draft;
          showChoices();
        } else {
          preview = {...draft,[active]:id};
          const hint=choices.querySelector('.avatar-hint');
          hint.textContent = '此部件尚未擁有，目前只預覽。';
          const buy=document.createElement('button');buy.type='button';buy.className='btn-secondary';
          buy.dataset.buy=id;buy.textContent='購買（'+items.find(item=>item.id===id).price+' 金幣）';hint.append(buy);
        }
      } else if (button.dataset.buy) {
        busy=true;
        try {
          const bought=await game.buy(button.dataset.buy);
          if(!mounted)return;
          if(bought){showChoices();choices.querySelector('.avatar-hint').textContent='已購買，可選取穿戴。';}
          else choices.querySelector('.avatar-hint').textContent=game.get().owned.includes(button.dataset.buy)?'已經擁有這個部件。':'還差 '+Math.max(0,items.find(item=>item.id===button.dataset.buy).price-game.get().coins)+' 金幣';
        } catch(error) {
          if(mounted)choices.querySelector('.avatar-hint').textContent=error.message;
          window.dispatchEvent(new CustomEvent('ga:game-error',{detail:error}));
        }
        finally {busy=false;}
      } else if (button.hasAttribute('data-shuffle')) {
        dirty=true;
        const seed = Math.floor(performance.now());
        for (const [index,slot] of slots.entries()) {
          const available = items.filter(i => i.slot===slot.id && game.get().owned.includes(i.id));
          draft[slot.id] = available[(seed+index)%available.length].id;
        }
        preview = draft;
        showChoices();
      } else if (button.hasAttribute('data-finish')) {
        busy=true;
        try {
          await game.setAvatar(draft);
          await game.reward('finishAvatar',null,true).catch(error=>window.dispatchEvent(new CustomEvent('ga:game-error',{detail:error})));
          if(mounted)onFinish?.();
        } catch(error) {
          if(mounted)choices.querySelector('.avatar-hint').textContent=error.message;
          window.dispatchEvent(new CustomEvent('ga:game-error',{detail:error}));
        }
        finally {busy=false;}
      }
    }

    // 同帳號另一個分頁更新時重畫所有權；未修改的草稿跟隨已儲存穿搭。
    function sync() {
      if(!mounted)return;
      if(!dirty){Object.assign(draft,game.get().avatar);preview=draft;}
      showChoices();
    }
    // 預覽九種角色不更改本人測驗角色或已儲存穿搭。
    function choosePortrait(){preview=portraitSelect.value?rolePreset(portraitSelect.value):draft;showChoices();}
    portraitSelect.addEventListener('change',choosePortrait);
    showChoices();
    animation = requestAnimationFrame(animate);
    el.addEventListener('click',choose);
    window.addEventListener('ga:game',sync);
    return () => {
      mounted=false;
      cancelAnimationFrame(animation);
      el.removeEventListener('click',choose);
      window.removeEventListener('ga:game',sync);
      portraitSelect.removeEventListener('change',choosePortrait);
    };
  }

  window.drawAvatar = drawAvatar;
  window.memberAvatar = memberAvatar;
  window.mountAvatarEditor = mountAvatarEditor;
})();
