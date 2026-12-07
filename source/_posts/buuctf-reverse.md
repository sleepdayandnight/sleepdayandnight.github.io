---
title: "BUUCTF-Reverse方向复现"
date: 2026-01-20 21:00:00
categories:
  - CTF
tags:
  - Reverse
  - 密码学
  - CTF
  - 工具
---
前言：由于对于reverse方向非常新手，所以就从最简单的开始，尽可能不看伪代码。同时这段时间也会关注一下最近有进行的比赛，并试着进行解题吧。希望今年寒假可以有所收获。

<!-- more -->

# easyre

先确定有没有壳<br>![查壳](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/easyre-1.png)

放到IDA看看，直接看到flag<br>![findflag](https://raw.githubusercontent.com/sleepdayandnight/images/main/image/NUUCTF-REVERSE/easyre-2.png)

# reverse1

同理先查壳，无壳<br>放IDA,由这个关键部分可知，这是将o换成0，所以flag就是替换后的结果<br>![reverse1](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/reverse1.png)

# reverse2

这个与reverse1一样，由这个关键部分可知，不过是将i和r都替换成1，flag就是替换结果<br>![reverse2](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/reverse2.png)

# 内涵的软件

第一步查壳<br>![查壳](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E5%86%85%E6%B6%B5-2.png)<br>没有设置变量，所以无法显示，那就放IDA看看<br>![exe](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E5%86%85%E6%B6%B5-1.png)<br>DBAPP出现了，在CTF中一般标识正确答案，因此得到<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E5%86%85%E6%B6%B5-3.png)

# 新年快乐

有壳！<br>![查壳](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/newyear-1.png)<br>用UPX脱壳<br>![脱壳](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/newyear-2.png)<br>推测flag在上面出现了<br>![推测](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/newyear-3.png)<br>其实上面就有出现“HappyNewYear！”，但对于字符串这块我有点不熟悉，所以用IDA功能的伪代码证实一下。<br>![新年快乐](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/newyear-4.png)

# xor

查壳<br>![查壳](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/xor-1.png)<br>找到一个全局变量<br>且通过左侧的汇编代码可以看出，这是一个后一个字符被前一个字符异或的过程。根据前面所学的关于异或的知识，只需要再异或一遍就好了。感谢不是从第一个开始，省了很多麻烦😓<br>![xor](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/xor-2.png)<br>全局变量查找<br>![xor](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/xor-3.png)<br>get<br>![xor](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/xor-4.png)<br>转16进制，并写个简单的脚本解一下<br>![脚本](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/xor-5.png)<br>结果<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/xor-6.png)

# reverse3

无壳<br>由此看出，这是将每个字符的ASCII码加上所在字符串位置数即类似D[j]+=j<br>![reverse3](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/reverse3-1.png)<br>需要和str2对比，即str2是flag<br>![reverse3](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/reverse3-2.png)<br>脚本撰写，得出结果，有点奇怪，可能还由隐藏一些其他的加密<br>![reverse3](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/reverse3-3.png)<br>shift+F12 查看有的string，也能发现这是一个由base64编码的，表是：<br>![reverse3](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/reverse3-4.png)<br>通过脚本撰写，输入密文和自定义base64表，得到结果<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/reverse3-5.png)

# helloworld

无壳，且语言为java<br>![查壳](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/hello-1.png)<br>将此放入jadx反汇编，直接通过查找功能找到flag<br>![反汇编](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/hello-2.png)

# 不一样的flag（后续整理为了方便直观，就直接贴伪代码了）

无壳<br>![查壳](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E4%B8%8D%E4%B8%80%E6%A0%B7%E7%9A%84flag-1.png)<br>看到*11110100001010000101111# 原本第一反应是加密，和1~4联系还考虑是不是两个一组的二进制编码，但是会多一个<br>！[string]【([https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/不一样的flag-2.png](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E4%B8%8D%E4%B8%80%E6%A0%B7%E7%9A%84flag-2.png))<br>所以看到这个图的时候思考了很久这个*11110100001010000101111#和上下左右有什么关系，尤其最后说是“the order you enter is the flag”，因为是用的1和0尝试，所以一直被闪退，还纳闷什么the order所以后续看了一下别人的wp才知道是个迷宫。真是恍然大悟。<br>![伪代码](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E4%B8%8D%E4%B8%80%E6%A0%B7%E7%9A%84flag-3.png)<br>所以结果就是22244114222<br>![结果](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E4%B8%8D%E4%B8%80%E6%A0%B7%E7%9A%84flag-4.png)

# SimpleRe

前两步就很固定了<br>![查壳](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/SimpleRE-1.png)<br>感觉是解密<br>![string](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/SimpleRE-2.png)<br>decry函数实锤了<br>![decry](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/SimpleRE-3.png)<br>转换一下ASCII码

```bash
st="77 6F 64 61 68".split(' ')
result = chr(0x7F)

for i in range (len(st)):
    result += chr(int(st[i],16))
print (result)
```

![decry](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/SimpleRE6.png)<br>一开始没有注意到x86是小端序存放，所以解出来很奇怪<br>![小端序](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/SimpleRE-4.png)

![decry](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/SimpleRE-5.png)<br>其实程序都挺好懂的，就是对此解密的脚本撰写过程会比较容易思维卡壳，所以这个是参考别人的。没想过枚举字母一个一个试😓。

```bash
key='ADSFKNDCLS'.lower()
text='killshadow'
flag=[]
for str2,str1 in zip (text,key):
    for str in range(65,91):
        if ord(str2)==(str-39-ord(str1)+97)%26+97:
            flag.append(chr(str))
```

print(flag)

![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/SimpleRE-7.png)

# [GXYCTF2015]

![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/lucky_guy-1.png)<br>这是GXY的比赛，所以GXY开头的字符还挺让人注意的，以及整个”OK,it’s flag”，然后直接定位就好<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/lucky_guy-2.png)<br>定位到一个get_flag 函数<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/lucky_guy-3.png)<br>又是一串待转换的十六进制。<br>其实一开始被随机数种子吓到了（没有先整体看一下），然后就去了解相关知识点了，最后实操的时候发现其实没什么关系。。。就是拼接。<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/lucky_guy-5.png)<br>转换，这次就知道小端序的问题了。<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/lucky_guy-4.png)<br>写脚本，得flag<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/lucky_guy-6.png)

# Java 逆向解密

![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/java%E9%80%86%E5%90%91%E8%A7%A3%E5%AF%86-1.png)<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/java%E9%80%86%E5%90%91%E8%A7%A3%E5%AF%86-2(1).png)<br>这就比较索然无味，用Java反编译然后就出来，没有什么曲折的地方。

```bash
key=[180, 136, 137, 147, 191, 137, 147, 191, 148, 136, 
			133, 191, 134, 140, 129, 135, 191, 65]
result=""
for i in range (len(key)):
    result+=chr((key[i]^0x20)-64)
print(result)
```

![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/java%E9%80%86%E5%90%91%E8%A7%A3%E5%AF%86-2.png)

# [BJDCTF2020]

无壳，寻找有关BJD开头的flag<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/BJD-1.png)<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/BJD-2.png)<br>运气不错，已知这是c++语言编写的，所以%d%d是两个需要填补的int<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/BJD-3.png)<br>查找有关函数，后定位<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/BJD-4.png)<br>很明显是一个sprinf的，非常刚好昨天恶补到这块地方了。<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/BJD-5.png)<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/BJD-6.png)

# [ACTF新生赛2020]

有壳(UPX)，去壳。c语言,32位<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/ACTF-1.png)<br>看string，有一串可疑字符，怀疑加密，定位到_data_start_(之前做迷宫也有相关的_data_start_，但是没有相关的移动符号)。之后定位“you’re correct！”的函数<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/ACTF-2.png)<br>是一组关于字符比对的环节，可以直接解ASCII码，然后是关于v4字符串的比对，主要是根据在_data_start_的位置，这个位置对应v5的ASCII码<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/ACTF-3.png)<br>v6和v10的对应ASCII码<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/ACTF-4.png)<br>一开始没有注意到“~”，而且也不知道怎么处理[ESC],于是老师报错。之后看了别人的复现，才恍然意识到可以看二进制。<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/ACTF-5.png)<br>之后用这样的逻辑写一个代码就好了。结果套上flag<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/ACTF-6.png)

# [刮开有奖]

无壳。c++,32位，GUI，bialogbox可能有信息<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E5%88%AE%E5%BC%80%E6%9C%89%E5%A5%96-1.png)<br>看string，有好几串可疑字符，怀疑加密和base64.之后定位U g3t 1T！所在函数<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E5%88%AE%E5%BC%80%E6%9C%89%E5%A5%96-2.png)<br>sub_4010F0是对从v7开始的11个字符串进行一系列的变化<br>变换后的v7[0],v10,v8分别对应string[0],string[1],string[2]<br>sub_401000是对string的2~6做了一系列的变化<br>string是我们需要的flag<br>之后依次对两个函数进行功能上的解析<br>复盘时的批注：<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E5%88%AE%E5%BC%80%E6%9C%89%E5%A5%96-3.png)<br>从若a1[i]>a1[result] 之后让指针下移，赋值位置，就可以看出这是一个升序排序（对ASCII）<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E5%88%AE%E5%BC%80%E6%9C%89%E5%A5%96-4.png)<br>对于移位的一些我其实太熟悉的，所以当时先看到这个数组，总之是从这个数组中取数的<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E5%88%AE%E5%BC%80%E6%9C%89%E5%A5%96-5.png)<br>对应的这个特像自编base64，这个从B到=的字符串64个字，于是我直接就拿去解密了，密文V1A解不出来。然后我求助了一下ai为我解释分析了一下这个代码，就是原味的base64，把“41h”又给落下了。。<br>（后续需要熟悉base64编码的反汇编）<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E5%88%AE%E5%BC%80%E6%9C%89%E5%A5%96-6.png)<br>解出v4和v5的原码之后，将他们拼接就是flag<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E5%88%AE%E5%BC%80%E6%9C%89%E5%A5%96-7.png)<br>![flag](https://raw.githubusercontent.com/sleepdayandnight/images/main/NUUCTF-REVERSE/%E5%88%AE%E5%BC%80%E6%9C%89%E5%A5%96-8.png)
