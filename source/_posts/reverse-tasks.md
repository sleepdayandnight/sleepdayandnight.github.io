---
title: "reverse方向任务"
date: 2025-11-02 20:00:00
categories:
  - CTF
tags:
  - Reverse
  - 密码学
  - CTF
  - 工具
---
看起来会是入门时间比较长的一条路，但c语言和汇编语言大一已经学过了，所以是否会相对好一点。<br>在学习的过程中，我发现的我的学习来源很大部分都是来源于ai。那么后续对于ai信息的可靠性真的需要有一个很好的辨别的，以及对于信息的获取能力，需要有自己的提升。

<!-- more -->

# 任务1——基础

## c语言

c语言的主要学习过程就是大一上，这里就不过多讲述对于知识的回忆了。直接贴相关代码的撰写

## 汇编

80x86的学习过程在大一下，这里就写一下86_64的学习

# 任务2——工具

# 任务3——密码

### ·初等数论——模运算&逆元

```
性质（a、b、c 为整数，m 为正整数（模数））
·减法：
    (a - b) mod m = [(a mod m) - (b mod m) + m] mod m
·乘法：
    (a × b) mod m = [(a mod m) × (b mod m)] mod m
·幂运算：
    a^b mod m = [(a mod m)^b] mod m
```

·逆元
    ·If  (a × b) mod m = 1 则b是a在模m下的逆元，（m*k+1=a*b
        记： a⁻¹ mod m

`当我们回顾乘法性质
    (a × b) mod m = [(a mod m) × (b mod m)] mod m
    即说明(a mod m) × (b mod m)=1
    再将逆元与倒数联系就好理解了

·a在模m下存在逆元的充要条件：a和m互质

·求解方法：
    1.扩展欧几里得算法：——辗转相除法
            ax + my = 1
    Eg：求 3 mod 7 的逆元
    解方程 3x + 7y = 1：7 = 2×3 + 13 = 3×1 + 0
    回代：1 = 7 - 2×3 → 对应 x=-2，y=1
    调整 x 为正：-2 mod7=5，故逆元为 5。
    （其中用到减法性质）
    2.费马小定理（仅适用于 m 为质数的场景）
    a与m互质，且m为质数：
    逆元：a^(m-2) mod m`

### Base系列编码——learning from deepseek

```
基操：
    4bit一组 
    16进制

应用：
    颜色标识
    哈希值/散列值
    字符转义-url
```

```
基操：
    5bit一组 
    32字符映射关系：
    A-Z, 2-7
    （A 代表 0，B 代表 1，...，Z 代表 25，2 代表 26，3 代表 27，...，7 代表 31

·使用填充：由于数据流的比特数不总是 5 的倍数，Base32 使用 = 作为填充字符
          以确保编码后的字符串长度是 8 的倍数。
        Eg ：hi被编码成JBUQ====
```

```
基操：
6bit一组 
    64字符映射关系：
        26 个大写字母：A-Z
        26 个小写字母：a-z
        10 个数字：0-9
        2 个额外符号：+ 和 /
·使用填充：
    Base64 使用 = 作为填充字符，以确保编码后的字符串长度是 4 的倍数。
    eg：hi 被编码成aGk=  
```

## 异或加密：

规则：同取“0” 异取“1”<br>特性：<br>a ^ b = c<br>c ^ b = a # 加密和解密使用相同的密钥<br>=>(a ^ b)^ b=a

```bash
#举一个deepseek的简单例子
def simple_xor_encrypt(text, key):
    """简单的异或加密函数"""
    result = ""
    for char in text:
        # 对每个字符进行异或加密
        encrypted_char = ord(char) ^ key
        result += chr(encrypted_char)
    return result
def simple_xor_decrypt(encrypted_text, key):
    """解密函数（其实和加密一模一样！）"""
    return simp
```

使用示例

```bash
message = "HELLO"
secret_key = 42
print("=== 异或加密演示 ===")
print(f"原始消息: {message}")
# 加密
encrypted = simple_xor_encrypt(message, secret_key)
print(f"加密后: {encrypted}")
# 解密
decrypted = simple_xor_decrypt(encrypted, secret_key)
print(f"解密后: {decrypted}")
le_xor_encrypt(encrypted_text, key)
```

```
如果就是逐个字符加密 或者 多次加密 或许就会更麻烦一点
那要怎么知道密钥呢 要怎么知道它用了异或呢 如果它还叠加了其他密钥呢
多次加密其实也只是多调用几次函数罢了
但这具体放在工作中要怎么解密，也许是我需要掌握好IDA 
放在汇编里就是xor
```

## Rc4算法：

（本质是异或<br>·流密码算法<br>密钥生成“随机密钥流”再异或

```bash
def rc4_init(key):
    """初始化阶段：准备加密用的"密钥流""""
    # 创建一个0-255的数组
    S = list(range(256))
    j = 0            # j就是随机指定的会被交换的位置 

    # 根据密钥打乱数组
    for i in range(256):
        j = (j + S[i] + key[i % len(key)]) % 256
        S[i], S[j] = S[j], S[i]  # 交换位置
    return S
```

```
 那这样的话 其实第一个交换的数一直在交换
 交换的依据主要就是i和密钥字长的关系
 那交换到什么时候不变呢 应该是没有可能的
 i和j一直在变 除非i==j 或者 因为一些原因交换回来吧
 只有说i和j到一定程度是有呈现规律的变
 如果把范围再扩大一点，那确实，人脑似乎是比较难计算了
```

附上dp为我举得例子

```bash
class SimpleRC4:
    def __init__(self, key):
        """初始化RC4，传入密钥"""
        self.key = key.encode() if isinstance(key, str) else key
        self.S = self._init_state()
    
    def _init_state(self):
        """初始化状态数组"""
        S = list(range(256))
        j = 0
        
        # 用密钥打乱数组
        for i in range(256):
            j = (j + S[i] + self.key[i % len(self.key)]) % 256
            S[i], S[j] = S[j], S[i]
        
        return S
    
    def _generate_keystream(self, length):
        """生成密钥流"""
        S = self.S.copy()  # 复制状态，避免修改原状态
        i = j = 0
        keystream = []
        
        for _ in range(length):
            i = (i + 1) % 256
            j = (j + S[i]) % 256
            S[i], S[j] = S[j], S[i]
            k = S[(S[i] + S[j]) % 256]
            keystream.append(k)
        
        return keystream
    
    def encrypt(self, data):
        """加密数据"""
        if isinstance(data, str):
            data = data.encode()
        
        # 生成与数据同样长度的密钥流
        keystream = self._generate_keystream(len(data))
        
        # 用密钥流进行异或加密
        encrypted = bytearray()
        for i in range(len(data)):
            encrypted.append(data[i] ^ keystream[i])
        
        return bytes(encrypted)
    
    def decrypt(self, encrypted_data):
        """解密数据（RC4加密和解密是同一个过程！）"""
        return self.encrypt(encrypted_data)

# 使用示例
print("=== RC4加密演示 ===")
message = "Hello, World!"
key = "my_secret_key"

print(f"原始消息: {message}")
print(f"密钥: {key}")

# 创建RC4实例
cipher = SimpleRC4(key)

# 加密
encrypted = cipher.encrypt(message)
print(f"加密后 (十六进制): {encrypted.hex()}")

# 解密
decrypted = cipher.decrypt(encrypted)
print(f"解密后: {decrypted.decode()}")
```

大致的过程就是：<br>1.密钥 及 长度<br>2.通过密钥对数组打乱<br>3.生成密钥流：这个过程和打乱数组挺像的<br>4.随后对密钥流进行逐个异或<br>麻烦的主要就是加密过程

# 任务4——题目
